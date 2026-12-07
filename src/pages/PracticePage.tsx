import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAllQuestions } from "../data/questions";
import { TOPICS } from "../data/topics";
import {
  buildFilteredQuestions,
  shuffleArray,
  startNewExamSession,
} from "../lib/examStarter";
import { generateDynamicTiuPack } from "../lib/questionGenerator";
import {
  loadAttempts,
  loadCustomQuestions,
  loadMistakeIds,
  resolveMistakeIds,
} from "../lib/storage";
import { Subtest } from "../types/cat";

type PracticeTab = "topics" | "sprint" | "mistakes";

export function PracticePage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<PracticeTab>("topics");
  const [instantFeedback, setInstantFeedback] = useState(true);
  const [topicLimit, setTopicLimit] = useState<15 | 30 | 0>(15);

  // Sprint state
  const [sprintFocus, setSprintFocus] = useState<"ALL" | "TWK" | "TIU_DYNAMIC" | "TKP">("ALL");
  const [sprintCount, setSprintCount] = useState<10 | 15 | 20>(15);

  const [mistakeIds, setMistakeIds] = useState(() => loadMistakeIds());
  const customQuestions = useMemo(() => loadCustomQuestions(), []);
  const allQuestions = useMemo(() => getAllQuestions(customQuestions), [customQuestions]);
  const attempts = useMemo(() => loadAttempts(), []);

  // Akurasi kumulatif per topik dari seluruh percobaan
  const topicAccuracyMap = useMemo(() => {
    const map = new Map<string, { earned: number; max: number }>();
    for (const att of attempts) {
      for (const st of att.allTopicStats) {
        const cur = map.get(st.topicId) ?? { earned: 0, max: 0 };
        cur.earned += st.earnedPoints;
        cur.max += st.maxPoints;
        map.set(st.topicId, cur);
      }
    }
    return map;
  }, [attempts]);

  const handleStartTopic = (topicId: string, topicName: string) => {
    const pool = allQuestions.filter((q) => q.topicId === topicId);
    if (pool.length === 0) return;
    const qs =
      topicLimit > 0 && pool.length > topicLimit
        ? shuffleArray(pool).slice(0, topicLimit)
        : pool;
    const ses = startNewExamSession({
      title: `Latihan Topik: ${topicName} (${qs.length} soal)`,
      mode: "topic",
      packId: "pack-topic",
      formation: "umum",
      questions: qs,
      durationMinutes: Math.max(8, Math.ceil(qs.length * 1.1)),
      instantFeedback,
      isFullStandard: false,
    });
    navigate(`/exam/${ses.id}`);
  };

  const handleStartSprint = () => {
    const minutes = sprintCount === 10 ? 8 : sprintCount === 15 ? 12 : 16;
    if (sprintFocus === "TIU_DYNAMIC") {
      const qs = generateDynamicTiuPack(sprintCount, Date.now());
      const ses = startNewExamSession({
        title: `Sprint TIU Dinamis (${sprintCount} soal)`,
        mode: "sprint",
        packId: "pack-tiu-dynamic",
        formation: "umum",
        questions: qs,
        durationMinutes: minutes,
        instantFeedback,
        isFullStandard: false,
      });
      navigate(`/exam/${ses.id}`);
      return;
    }

    const subtests: Subtest[] =
      sprintFocus === "ALL" ? ["TWK", "TIU", "TKP"] : [sprintFocus];
    const qs = buildFilteredQuestions({
      subtests,
      difficulties: ["reguler", "sulit", "sangat_sulit"],
      includeCustom: true,
      limit: sprintCount,
      shuffleOrder: true,
    });
    const ses = startNewExamSession({
      title: `Sprint Soal ${sprintFocus} (${qs.length} soal)`,
      mode: "sprint",
      packId: "pack-sprint",
      formation: "umum",
      questions: qs,
      durationMinutes: minutes,
      instantFeedback,
      isFullStandard: false,
    });
    navigate(`/exam/${ses.id}`);
  };

  const mistakeQuestions = useMemo(() => {
    const set = new Set(mistakeIds);
    return allQuestions.filter((q) => set.has(q.id));
  }, [allQuestions, mistakeIds]);

  const handleDrillMistakes = () => {
    if (mistakeQuestions.length === 0) return;
    const ses = startNewExamSession({
      title: `Ulangi Bank Soal Salah (${mistakeQuestions.length} soal)`,
      mode: "mistake_drill",
      packId: "pack-mistakes",
      formation: "umum",
      questions: mistakeQuestions,
      durationMinutes: Math.max(5, Math.ceil(mistakeQuestions.length * 1.1)),
      instantFeedback: true,
      isFullStandard: false,
    });
    navigate(`/exam/${ses.id}`);
  };

  return (
    <>
      <section className="page-head">
        <div className="shell">
          <h1 className="page-head__title">Latihan Per Topik, Sprint Soal &amp; Ulangi Salah</h1>
          <p className="page-head__sub">
            Fokus mengasah bagian yang masih lemah dengan opsi pembahasan langsung di setiap butir
            soal.
          </p>
        </div>
      </section>

      <section className="section section--compact">
        <div className="shell">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "var(--space-md)",
              marginBottom: "var(--space-md)",
            }}
          >
            <div className="tabs" role="tablist" aria-label="Mode latihan" style={{ marginBottom: 0 }}>
              <button
                type="button"
                role="tab"
                className="tab-btn"
                aria-selected={tab === "topics"}
                onClick={() => setTab("topics")}
              >
                Per 21 Topik Resmi
              </button>
              <button
                type="button"
                role="tab"
                className="tab-btn"
                aria-selected={tab === "sprint"}
                onClick={() => setTab("sprint")}
              >
                Sprint Soal Cepat
              </button>
              <button
                type="button"
                role="tab"
                className="tab-btn"
                aria-selected={tab === "mistakes"}
                onClick={() => setTab("mistakes")}
              >
                Bank Soal Salah ({mistakeQuestions.length})
              </button>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "var(--space-md)",
              }}
            >
              {tab === "topics" && (
                <label
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "var(--space-xs)",
                    fontWeight: 600,
                    fontSize: "var(--text-sm)",
                  }}
                >
                  <span>Soal per sesi:</span>
                  <select
                    id="topic-limit"
                    className="select"
                    style={{ width: "auto", minHeight: "2.35rem", fontSize: "var(--text-xs)" }}
                    value={topicLimit}
                    onChange={(e) => setTopicLimit(Number(e.target.value) as 15 | 30 | 0)}
                  >
                    <option value={15}>15 soal acak</option>
                    <option value={30}>30 soal acak</option>
                    <option value={0}>Semua soal topik</option>
                  </select>
                </label>
              )}

              <label
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "var(--space-xs)",
                  minHeight: "2.75rem",
                  cursor: "pointer",
                  fontWeight: 600,
                  fontSize: "var(--text-sm)",
                }}
              >
                <input
                  type="checkbox"
                  checked={instantFeedback}
                  onChange={(e) => setInstantFeedback(e.target.checked)}
                />
                <span>Tampilkan pembahasan langsung setelah memilih jawaban</span>
              </label>
            </div>
          </div>

          {tab === "topics" && (
            <div style={{ display: "grid", gap: "var(--space-xl)" }}>
              {(["TWK", "TIU", "TKP"] as Subtest[]).map((st) => (
                <div key={st}>
                  <h2 style={{ fontSize: "var(--text-lg)", fontWeight: 800, marginBottom: "var(--space-md)" }}>
                    Topik {st}
                  </h2>
                  <div className="card-grid-3">
                    {TOPICS.filter((t) => t.subtest === st).map((topic) => {
                      const count = allQuestions.filter((q) => q.topicId === topic.id).length;
                      const acc = topicAccuracyMap.get(topic.id);
                      const pct = acc && acc.max > 0 ? Math.round((acc.earned / acc.max) * 100) : null;
                      return (
                        <article key={topic.id} className="card" style={{ display: "flex", flexDirection: "column", gap: "var(--space-sm)" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: "var(--space-xs)" }}>
                            <h3 style={{ fontSize: "var(--text-md)", fontWeight: 800 }}>{topic.name}</h3>
                            {topic.isNew2026 && <span className="badge badge--gold">Baru 2026</span>}
                          </div>
                          <p style={{ fontSize: "var(--text-sm)", color: "var(--color-muted)" }}>
                            {topic.description}
                          </p>
                          <div
                            style={{
                              marginTop: "auto",
                              paddingTop: "var(--space-sm)",
                              borderTop: "1px solid var(--color-rule)",
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              gap: "var(--space-sm)",
                            }}
                          >
                            <span style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)", fontWeight: 700 }}>
                              {count} soal · {pct === null ? "Belum diuji" : `Akurasi ${pct}%`}
                            </span>
                            <button
                              type="button"
                              className="btn btn--navy btn--small"
                              disabled={count === 0}
                              onClick={() => handleStartTopic(topic.id, topic.name)}
                            >
                              Latih Topik
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "sprint" && (
            <div className="card form-grid" style={{ maxWidth: "46rem" }}>
              <h2 className="info-card__title">Sprint Soal Cepat Berbatas Waktu</h2>
              <p style={{ color: "var(--color-muted)" }}>
                Sesi pendek untuk menjaga kecepatan membaca dan akurasi hitung di sela kesibukan.
              </p>

              <div className="card-grid-2">
                <div className="field">
                  <label htmlFor="sprint-focus">Fokus Materi</label>
                  <select
                    id="sprint-focus"
                    className="select"
                    value={sprintFocus}
                    onChange={(e) =>
                      setSprintFocus(e.target.value as "ALL" | "TWK" | "TIU_DYNAMIC" | "TKP")
                    }
                  >
                    <option value="ALL">Campuran TWK, TIU, TKP</option>
                    <option value="TIU_DYNAMIC">TIU Generator Dinamis (Soal Selalu Baru)</option>
                    <option value="TWK">Khusus TWK</option>
                    <option value="TKP">Khusus TKP</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="sprint-count">Jumlah Soal &amp; Waktu</label>
                  <select
                    id="sprint-count"
                    className="select"
                    value={sprintCount}
                    onChange={(e) => setSprintCount(Number(e.target.value) as 10 | 15 | 20)}
                  >
                    <option value={10}>10 soal (8 menit)</option>
                    <option value={15}>15 soal (12 menit)</option>
                    <option value={20}>20 soal (16 menit)</option>
                  </select>
                </div>
              </div>

              <div>
                <button type="button" className="btn btn--gold" onClick={handleStartSprint}>
                  Mulai Sprint Sekarang
                </button>
              </div>
            </div>
          )}

          {tab === "mistakes" && (
            <div className="card">
              <div className="info-card__head">
                <h2 className="info-card__title">Daftar Soal Salah &amp; Skor TKP &lt;= 3</h2>
                {mistakeQuestions.length > 0 && (
                  <div style={{ display: "flex", gap: "var(--space-xs)", flexWrap: "wrap" }}>
                    <button
                      type="button"
                      className="btn btn--gold btn--small"
                      onClick={handleDrillMistakes}
                    >
                      Latih Semua ({mistakeQuestions.length} Soal)
                    </button>
                    <button
                      type="button"
                      className="btn btn--outline btn--small"
                      onClick={() => {
                        resolveMistakeIds(mistakeIds);
                        setMistakeIds([]);
                      }}
                    >
                      Bersihkan Daftar
                    </button>
                  </div>
                )}
              </div>

              {mistakeQuestions.length === 0 ? (
                <div className="empty-state">
                  <h3>Antrean soal salah kosong</h3>
                  <p>
                    Soal yang dijawab keliru pada simulasi atau latihan akan terkumpul di sini
                    secara otomatis agar dapat diulang sampai tuntas.
                  </p>
                  <Link className="btn btn--navy btn--small" to="/tryout">
                    Kerjakan Tryout
                  </Link>
                </div>
              ) : (
                <div className="table-scroll">
                  <table className="table">
                    <thead>
                      <tr>
                        <th scope="col">Subtes</th>
                        <th scope="col">Topik</th>
                        <th scope="col">Cuplikan Pertanyaan</th>
                        <th scope="col">Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mistakeQuestions.map((q) => (
                        <tr key={q.id}>
                          <td>{q.subtest}</td>
                          <td>{q.topicName}</td>
                          <td>{q.prompt.slice(0, 110)}...</td>
                          <td>
                            <button
                              type="button"
                              className="btn btn--outline btn--small"
                              onClick={() => {
                                const next = resolveMistakeIds([q.id]);
                                setMistakeIds(next);
                              }}
                            >
                              Tandai Paham
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
