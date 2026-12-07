import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ConfirmDialog } from "../components/ConfirmDialog";
import {
  BONUS_HOTS_PACK,
  BUILT_IN_QUESTIONS,
  FULL_STANDARD_PACKS,
} from "../data/questions";
import {
  buildFilteredQuestions,
  startNewExamSession,
  startPackById,
} from "../lib/examStarter";
import { FORMATION_RULES } from "../lib/scoring";
import {
  clearActiveSession,
  loadActiveSession,
  loadAttempts,
  loadCustomQuestions,
} from "../lib/storage";
import { Difficulty, FormationType, Subtest } from "../types/cat";

type LevelFilter = "ALL" | Difficulty;

function parseLevelParam(val: string | null): LevelFilter {
  if (val === "reguler" || val === "sulit" || val === "sangat_sulit") {
    return val;
  }
  return "ALL";
}

function parseFormationParam(val: string | null): FormationType {
  if (val && Object.prototype.hasOwnProperty.call(FORMATION_RULES, val)) {
    return val as FormationType;
  }
  return "umum";
}

export function TryoutHubPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const paramLevel = searchParams.get("level");
  const paramFormation = searchParams.get("formation");

  const [formation, setFormation] = useState<FormationType>(() =>
    parseFormationParam(paramFormation)
  );
  const [levelFilter, setLevelFilter] = useState<LevelFilter>(() =>
    parseLevelParam(paramLevel)
  );
  const [activeSession, setActiveSession] = useState(() => loadActiveSession());
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);
  const [confirmCancelActive, setConfirmCancelActive] = useState(false);

  // State simulasi kustom
  const [customSubtests, setCustomSubtests] = useState<Subtest[]>(["TWK", "TIU", "TKP"]);
  const [customDiffs, setCustomDiffs] = useState<Difficulty[]>([
    "reguler",
    "sulit",
    "sangat_sulit",
  ]);
  const [customCount, setCustomCount] = useState(30);
  const [customMinutes, setCustomMinutes] = useState(28);
  const [includeCustomBank, setIncludeCustomBank] = useState(true);
  const [customError, setCustomError] = useState("");

  useEffect(() => {
    if (paramLevel !== null) {
      setLevelFilter(parseLevelParam(paramLevel));
    }
  }, [paramLevel]);

  useEffect(() => {
    if (paramFormation !== null) {
      setFormation(parseFormationParam(paramFormation));
    }
  }, [paramFormation]);

  const attempts = useMemo(() => loadAttempts(), []);
  const attemptSummaryByPack = useMemo(() => {
    const map = new Map<
      string,
      { attemptsCount: number; bestScore: number; passedAny: boolean }
    >();
    for (const att of attempts) {
      const prev = map.get(att.packId);
      if (!prev) {
        map.set(att.packId, {
          attemptsCount: 1,
          bestScore: att.projectedTotalScore,
          passedAny: att.passed,
        });
      } else {
        map.set(att.packId, {
          attemptsCount: prev.attemptsCount + 1,
          bestScore: Math.max(prev.bestScore, att.projectedTotalScore),
          passedAny: prev.passedAny || att.passed,
        });
      }
    }
    return map;
  }, [attempts]);

  const customCountSaved = loadCustomQuestions().length;
  const maxCustomLimit = BUILT_IN_QUESTIONS.length + customCountSaved;
  const activeRule = FORMATION_RULES[formation];

  const regulerCount = FULL_STANDARD_PACKS.filter((p) => p.level === "reguler").length;
  const sulitCount = FULL_STANDARD_PACKS.filter((p) => p.level === "sulit").length;
  const sangatSulitCount = FULL_STANDARD_PACKS.filter(
    (p) => p.level === "sangat_sulit"
  ).length;

  const visibleFullPacks = useMemo(() => {
    if (levelFilter === "ALL") return FULL_STANDARD_PACKS;
    return FULL_STANDARD_PACKS.filter((p) => p.level === levelFilter);
  }, [levelFilter]);

  const runWithSessionGuard = (starter: () => void) => {
    if (activeSession) {
      setPendingAction(() => starter);
    } else {
      starter();
    }
  };

  const handleStartPack = (packId: string) => {
    runWithSessionGuard(() => {
      const ses = startPackById(packId, formation);
      navigate(`/exam/${ses.id}`);
    });
  };

  const handleToggleSubtest = (st: Subtest) => {
    setCustomSubtests((prev) =>
      prev.includes(st) ? prev.filter((x) => x !== st) : [...prev, st]
    );
  };

  const handleToggleDiff = (d: Difficulty) => {
    setCustomDiffs((prev) =>
      prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]
    );
  };

  const handleStartCustom = (e: React.FormEvent) => {
    e.preventDefault();
    setCustomError("");
    if (customSubtests.length === 0 || customDiffs.length === 0) {
      setCustomError("Pilih minimal satu subtes dan satu tingkat kesulitan.");
      return;
    }
    const qs = buildFilteredQuestions({
      subtests: customSubtests,
      difficulties: customDiffs,
      includeCustom: includeCustomBank,
      limit: customCount,
      shuffleOrder: true,
    });
    if (qs.length === 0) {
      setCustomError("Tidak ada soal yang cocok dengan filter yang dipilih.");
      return;
    }
    runWithSessionGuard(() => {
      const ses = startNewExamSession({
        title: `Simulasi Kustom (${qs.length} soal)`,
        mode: "custom",
        packId: "pack-custom-mix",
        formation,
        questions: qs,
        durationMinutes: customMinutes,
        instantFeedback: false,
        isFullStandard: false,
      });
      navigate(`/exam/${ses.id}`);
    });
  };

  const bonusStats = attemptSummaryByPack.get(BONUS_HOTS_PACK.id);

  return (
    <>
      <section className="page-head">
        <div className="shell">
          <h1 className="page-head__title">Ruang Tryout &amp; 13 Paket Simulasi CAT</h1>
          <p className="page-head__sub">
            Tersedia 13 paket tryout standar penuh (1.430 soal orisinal) dari level Reguler,
            Sulit, hingga Sangat Sulit beserta 1 bonus mini tryout HOTS dan generator TIU dinamis.
          </p>
        </div>
      </section>

      <section className="section section--compact">
        <div className="shell" style={{ display: "grid", gap: "var(--space-xl)" }}>
          {activeSession && (
            <div className="alert alert--warn" role="region" aria-label="Sesi ujian aktif">
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "var(--space-md)",
                }}
              >
                <div>
                  <h2 style={{ fontSize: "var(--text-md)", fontWeight: 800 }}>
                    Ada sesi ujian yang belum diselesaikan
                  </h2>
                  <p style={{ fontSize: "var(--text-sm)" }}>
                    {activeSession.title} ({Object.keys(activeSession.answers).length} dari{" "}
                    {activeSession.questions.length} soal sudah dijawab).
                  </p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-xs)" }}>
                  <Link className="btn btn--navy btn--small" to={`/exam/${activeSession.id}`}>
                    Lanjutkan Ujian
                  </Link>
                  <button
                    type="button"
                    className="btn btn--outline btn--small"
                    onClick={() => setConfirmCancelActive(true)}
                  >
                    Batalkan Sesi
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="card">
            <div className="info-card__head">
              <h2 className="info-card__title">1. Pilih Kategori Formasi Target</h2>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "var(--space-xs)" }}>
                <span className="badge badge--info">{activeRule.regulation}</span>
                <Link className="btn btn--outline btn--small" to="/formasi">
                  Cek Formasi CASN
                </Link>
              </div>
            </div>
            <div className="card-grid-2" style={{ alignItems: "end" }}>
              <div className="field">
                <label htmlFor="formation-picker">Kategori Formasi</label>
                <select
                  id="formation-picker"
                  className="select"
                  value={formation}
                  onChange={(e) => setFormation(e.target.value as FormationType)}
                >
                  {Object.values(FORMATION_RULES).map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.label} ({r.durationMinutes} menit)
                    </option>
                  ))}
                </select>
              </div>
              <div className="alert" style={{ padding: "var(--space-sm) var(--space-md)" }}>
                <strong style={{ display: "block", fontSize: "var(--text-sm)" }}>
                  Aturan Kelulusan Aktif:
                </strong>
                <span style={{ fontSize: "var(--text-sm)", color: "var(--color-ink-2)" }}>
                  {activeRule.note}
                </span>
              </div>
            </div>
          </div>

          <div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "var(--space-sm)",
                marginBottom: "var(--space-md)",
              }}
            >
              <h2 className="section__title">
                2. Pilih Paket Tryout Penuh SKD 2026 (13 Paket · 1.430 Soal)
              </h2>
            </div>

            <div className="tabs" role="tablist" aria-label="Filter tingkat kesulitan paket tryout">
              <button
                type="button"
                role="tab"
                className="tab-btn"
                aria-selected={levelFilter === "ALL"}
                onClick={() => setLevelFilter("ALL")}
              >
                Semua Paket ({FULL_STANDARD_PACKS.length})
              </button>
              <button
                type="button"
                role="tab"
                className="tab-btn"
                aria-selected={levelFilter === "reguler"}
                onClick={() => setLevelFilter("reguler")}
              >
                Reguler ({regulerCount})
              </button>
              <button
                type="button"
                role="tab"
                className="tab-btn"
                aria-selected={levelFilter === "sulit"}
                onClick={() => setLevelFilter("sulit")}
              >
                Level Sulit ({sulitCount})
              </button>
              <button
                type="button"
                role="tab"
                className="tab-btn"
                aria-selected={levelFilter === "sangat_sulit"}
                onClick={() => setLevelFilter("sangat_sulit")}
              >
                Sangat Sulit ({sangatSulitCount})
              </button>
            </div>

            <div className="card-grid-3">
              {visibleFullPacks.map((pack) => {
                const headClass =
                  pack.level === "reguler"
                    ? "level-card__head--regular"
                    : pack.level === "sulit"
                    ? "level-card__head--hard"
                    : "level-card__head--very-hard";
                const stat = attemptSummaryByPack.get(pack.id);

                return (
                  <article key={pack.id} className="level-card">
                    <div className={`level-card__head ${headClass}`}>
                      <h3 className="level-card__title">{pack.title}</h3>
                    </div>
                    <div className="level-card__body">
                      <p style={{ fontSize: "var(--text-sm)", color: "var(--color-ink-2)" }}>
                        {pack.subtitle}
                      </p>
                      <ul className="level-card__points">
                        <li>
                          Jumlah: {pack.questionCount} soal ({pack.breakdown.TWK} TWK,{" "}
                          {pack.breakdown.TIU} TIU, {pack.breakdown.TKP} TKP)
                        </li>
                        <li>Durasi: {activeRule.durationMinutes} menit</li>
                        <li>
                          Riwayat:{" "}
                          {stat
                            ? `${stat.attemptsCount}x coba, terbaik ${stat.bestScore}/550`
                            : "Belum dikerjakan"}
                        </li>
                      </ul>
                      <div className="level-card__access">
                        {stat?.passedAny ? (
                          <span className="badge badge--pass">Pernah Lolos PG</span>
                        ) : (
                          <span>{pack.difficultyLabel}</span>
                        )}
                        <button
                          type="button"
                          className="btn btn--navy btn--small"
                          onClick={() => handleStartPack(pack.id)}
                        >
                          Mulai Paket
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="section__title" style={{ marginBottom: "var(--space-md)" }}>
              3. Paket Latihan Khusus &amp; Generator
            </h2>
            <div className="card-grid-2">
              <article className="level-card">
                <div className="level-card__head level-card__head--very-hard">
                  <h3 className="level-card__title">{BONUS_HOTS_PACK.title}</h3>
                </div>
                <div className="level-card__body">
                  <p style={{ fontSize: "var(--text-sm)", color: "var(--color-ink-2)" }}>
                    {BONUS_HOTS_PACK.subtitle}
                  </p>
                  <ul className="level-card__points">
                    <li>
                      Jumlah: {BONUS_HOTS_PACK.questionCount} soal ({BONUS_HOTS_PACK.breakdown.TWK}{" "}
                      TWK, {BONUS_HOTS_PACK.breakdown.TIU} TIU, {BONUS_HOTS_PACK.breakdown.TKP} TKP)
                    </li>
                    <li>Durasi: {BONUS_HOTS_PACK.durationMinutes} menit</li>
                    <li>
                      Riwayat:{" "}
                      {bonusStats
                        ? `${bonusStats.attemptsCount}x coba, terbaik ${bonusStats.bestScore}`
                        : "Belum dikerjakan"}
                    </li>
                  </ul>
                  <div className="level-card__access">
                    <span>{BONUS_HOTS_PACK.difficultyLabel}</span>
                    <button
                      type="button"
                      className="btn btn--navy btn--small"
                      onClick={() => handleStartPack(BONUS_HOTS_PACK.id)}
                    >
                      Mulai Bonus HOTS
                    </button>
                  </div>
                </div>
              </article>

              <article className="level-card">
                <div className="level-card__head level-card__head--hard">
                  <h3 className="level-card__title">TIU Dinamis (35 Soal Baru Terus)</h3>
                </div>
                <div className="level-card__body">
                  <p style={{ fontSize: "var(--text-sm)", color: "var(--color-ink-2)" }}>
                    Menghasilkan 35 soal TIU baru setiap dimulai (deret, berhitung cepat, tabel,
                    perbandingan kuantitatif, dan matriks figural 3x3).
                  </p>
                  <ul className="level-card__points">
                    <li>Jumlah: 35 soal TIU acak terverifikasi</li>
                    <li>Durasi: 32 menit (kecepatan CAT)</li>
                    <li>Cocok untuk mengasah reflek hitungan &amp; pola gambar</li>
                  </ul>
                  <div className="level-card__access">
                    <span>Generator Matematis</span>
                    <button
                      type="button"
                      className="btn btn--navy btn--small"
                      onClick={() => handleStartPack("pack-tiu-dynamic")}
                    >
                      Buat &amp; Mulai
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </div>

          <form className="card form-grid" onSubmit={handleStartCustom}>
            <div className="info-card__head">
              <h2 className="info-card__title">4. Rakit Simulasi Kustom Sendiri</h2>
              <span className="badge badge--info">
                Tersedia {BUILT_IN_QUESTIONS.length} bawaan + {customCountSaved} kustom
              </span>
            </div>

            {customError && (
              <div className="alert alert--error" role="alert">
                {customError}
              </div>
            )}

            <div className="card-grid-2">
              <fieldset style={{ border: "none", padding: 0, margin: 0 }}>
                <legend style={{ fontWeight: 700, fontSize: "var(--text-sm)", marginBottom: "var(--space-xs)" }}>
                  Subtes yang disertakan
                </legend>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-md)" }}>
                  {(["TWK", "TIU", "TKP"] as Subtest[]).map((st) => (
                    <label
                      key={st}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "var(--space-xs)",
                        minHeight: "2.75rem",
                        cursor: "pointer",
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={customSubtests.includes(st)}
                        onChange={() => handleToggleSubtest(st)}
                      />
                      <span>{st}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset style={{ border: "none", padding: 0, margin: 0 }}>
                <legend style={{ fontWeight: 700, fontSize: "var(--text-sm)", marginBottom: "var(--space-xs)" }}>
                  Tingkat kesulitan
                </legend>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-md)" }}>
                  {(
                    [
                      ["reguler", "Reguler"],
                      ["sulit", "Sulit"],
                      ["sangat_sulit", "Sangat Sulit"],
                    ] as [Difficulty, string][]
                  ).map(([val, label]) => (
                    <label
                      key={val}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "var(--space-xs)",
                        minHeight: "2.75rem",
                        cursor: "pointer",
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={customDiffs.includes(val)}
                        onChange={() => handleToggleDiff(val)}
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>

            <div className="card-grid-3" style={{ alignItems: "end" }}>
              <div className="field">
                <label htmlFor="custom-count">Jumlah maksimal soal</label>
                <input
                  id="custom-count"
                  type="number"
                  min={5}
                  max={maxCustomLimit}
                  className="input"
                  value={customCount}
                  onChange={(e) => setCustomCount(Number(e.target.value) || 10)}
                />
              </div>

              <div className="field">
                <label htmlFor="custom-minutes">Durasi waktu (menit)</label>
                <input
                  id="custom-minutes"
                  type="number"
                  min={5}
                  max={180}
                  className="input"
                  value={customMinutes}
                  onChange={(e) => setCustomMinutes(Number(e.target.value) || 15)}
                />
              </div>

              <label
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "var(--space-xs)",
                  minHeight: "2.75rem",
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={includeCustomBank}
                  onChange={(e) => setIncludeCustomBank(e.target.checked)}
                />
                <span>Sertakan bank soal buatan sendiri</span>
              </label>
            </div>

            <div>
              <button type="submit" className="btn btn--gold">
                Mulai Simulasi Kustom
              </button>
            </div>
          </form>
        </div>
      </section>

      <ConfirmDialog
        open={pendingAction !== null}
        title="Ganti sesi ujian yang sedang berjalan?"
        description="Anda masih memiliki sesi ujian aktif yang belum diselesaikan. Memulai paket baru akan menggantikan sesi aktif tersebut."
        confirmLabel="Ya, Mulai Sesi Baru"
        danger
        onCancel={() => setPendingAction(null)}
        onConfirm={() => {
          const fn = pendingAction;
          setPendingAction(null);
          fn?.();
        }}
      />

      <ConfirmDialog
        open={confirmCancelActive}
        title="Batalkan sesi ujian aktif?"
        description="Jawaban sementara pada sesi yang belum selesai akan dihapus dari peramban."
        confirmLabel="Hapus Sesi Aktif"
        danger
        onCancel={() => setConfirmCancelActive(false)}
        onConfirm={() => {
          clearActiveSession();
          setActiveSession(null);
          setConfirmCancelActive(false);
        }}
      />
    </>
  );
}
