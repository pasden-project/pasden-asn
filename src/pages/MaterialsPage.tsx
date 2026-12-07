import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CHEATSHEET_SECTIONS, STUDY_MATERIALS } from "../data/materials";
import { getAllQuestions } from "../data/questions";
import { startNewExamSession } from "../lib/examStarter";
import { loadCustomQuestions } from "../lib/storage";
import { Subtest } from "../types/cat";

export function MaterialsPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"modules" | "cheatsheet">("modules");
  const [subtestFilter, setSubtestFilter] = useState<"ALL" | Subtest>("ALL");
  const [query, setQuery] = useState("");

  const allQuestions = useMemo(() => getAllQuestions(loadCustomQuestions()), []);

  const filteredMaterials = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STUDY_MATERIALS.filter((m) => {
      if (subtestFilter !== "ALL" && m.subtest !== subtestFilter) return false;
      if (!q) return true;
      return (
        m.topicName.toLowerCase().includes(q) ||
        m.coreSummary.toLowerCase().includes(q) ||
        m.quickFormula.toLowerCase().includes(q)
      );
    });
  }, [subtestFilter, query]);

  const handlePracticeFromModule = (topicId: string, topicName: string) => {
    const qs = allQuestions.filter((item) => item.topicId === topicId);
    if (qs.length === 0) return;
    const ses = startNewExamSession({
      title: `Latihan Materi: ${topicName}`,
      mode: "topic",
      packId: "pack-material-drill",
      formation: "umum",
      questions: qs,
      durationMinutes: Math.max(8, Math.ceil(qs.length * 1.2)),
      instantFeedback: true,
      isFullStandard: false,
    });
    navigate(`/exam/${ses.id}`);
  };

  return (
    <>
      <section className="page-head no-print">
        <div className="shell">
          <h1 className="page-head__title">Modul Materi 21 Topik &amp; Cheat Sheet Siap Cetak</h1>
          <p className="page-head__sub">
            Ringkasan konsep inti, jebakan soal yang sering muncul, dan rumus cepat sesuai kisi-kisi
            KepmenPANRB 674/2026.
          </p>
        </div>
      </section>

      <section className="section section--compact">
        <div className="shell">
          <div className="tabs no-print" role="tablist" aria-label="Tampilan materi belajar">
            <button
              type="button"
              role="tab"
              className="tab-btn"
              aria-selected={activeTab === "modules"}
              onClick={() => setActiveTab("modules")}
            >
              Modul 21 Topik SKD 2026
            </button>
            <button
              type="button"
              role="tab"
              className="tab-btn"
              aria-selected={activeTab === "cheatsheet"}
              onClick={() => setActiveTab("cheatsheet")}
            >
              Cheat Sheet Siap Cetak (PDF)
            </button>
          </div>

          {activeTab === "modules" && (
            <div style={{ display: "grid", gap: "var(--space-lg)" }}>
              <div
                className="card no-print"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "var(--space-md)",
                  alignItems: "end",
                }}
              >
                <div className="field" style={{ flex: "1 1 16rem" }}>
                  <label htmlFor="mat-search">Cari topik atau kata kunci</label>
                  <input
                    id="mat-search"
                    type="search"
                    className="input"
                    placeholder="Contoh: UUD 1945, silogisme, matriks..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>

                <div className="field" style={{ flex: "0 1 12rem" }}>
                  <label htmlFor="mat-subtest">Filter subtes</label>
                  <select
                    id="mat-subtest"
                    className="select"
                    value={subtestFilter}
                    onChange={(e) => setSubtestFilter(e.target.value as "ALL" | Subtest)}
                  >
                    <option value="ALL">Semua Subtes</option>
                    <option value="TWK">TWK</option>
                    <option value="TIU">TIU</option>
                    <option value="TKP">TKP</option>
                  </select>
                </div>
              </div>

              {filteredMaterials.length === 0 ? (
                <div className="empty-state">
                  <p>Tidak ditemukan materi dengan kata kunci tersebut.</p>
                </div>
              ) : (
                <div className="card-grid-2">
                  {filteredMaterials.map((mat) => {
                    const availableCount = allQuestions.filter(
                      (q) => q.topicId === mat.topicId
                    ).length;
                    return (
                      <article
                        key={mat.topicId}
                        className="card"
                        style={{ display: "flex", flexDirection: "column", gap: "var(--space-sm)" }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "var(--space-xs)",
                          }}
                        >
                          <h2 style={{ fontSize: "var(--text-lg)", fontWeight: 800 }}>
                            {mat.topicName}
                          </h2>
                          <span className="badge badge--info">{mat.subtest}</span>
                        </div>

                        <p style={{ fontSize: "var(--text-sm)", color: "var(--color-ink-2)" }}>
                          {mat.coreSummary}
                        </p>

                        <div>
                          <h3 style={{ fontSize: "var(--text-sm)", fontWeight: 700, marginBottom: "var(--space-2xs)" }}>
                            Pola Soal Umum
                          </h3>
                          <ul style={{ listStyle: "disc", paddingLeft: "1.2rem", fontSize: "var(--text-sm)", color: "var(--color-muted)" }}>
                            {mat.questionPatterns.map((p, i) => (
                              <li key={i}>{p}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 style={{ fontSize: "var(--text-sm)", fontWeight: 700, marginBottom: "var(--space-2xs)" }}>
                            Jebakan yang Perlu Dihindari
                          </h3>
                          <ul style={{ listStyle: "disc", paddingLeft: "1.2rem", fontSize: "var(--text-sm)", color: "var(--color-muted)" }}>
                            {mat.commonTraps.map((t, i) => (
                              <li key={i}>{t}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="quick-tip" style={{ marginTop: "auto" }}>
                          <strong>Rumus / Kunci Cepat:</strong> {mat.quickFormula}
                        </div>

                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "var(--space-xs)" }}>
                          <span style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)" }}>
                            {availableCount} soal tersedia
                          </span>
                          <button
                            type="button"
                            className="btn btn--navy btn--small"
                            disabled={availableCount === 0}
                            onClick={() => handlePracticeFromModule(mat.topicId, mat.topicName)}
                          >
                            Latih Topik Ini
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === "cheatsheet" && (
            <div style={{ display: "grid", gap: "var(--space-lg)" }}>
              <div
                className="card no-print"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "var(--space-md)",
                }}
              >
                <div>
                  <h2 className="info-card__title">Cheat Sheet Ringkas SKD 2026</h2>
                  <p style={{ fontSize: "var(--text-sm)", color: "var(--color-muted)" }}>
                    Klik tombol cetak lalu pilih tujuan Simpan sebagai PDF untuk menyimpan rangkuman
                    satu lembar ini.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn--gold"
                  onClick={() => window.print()}
                >
                  Cetak / Simpan PDF
                </button>
              </div>

              <div className="print-grid card-grid-2">
                {CHEATSHEET_SECTIONS.map((sec) => (
                  <article key={sec.title} className="card">
                    <h2 style={{ fontSize: "var(--text-md)", fontWeight: 800, marginBottom: "var(--space-sm)" }}>
                      {sec.title}
                    </h2>
                    <ul style={{ listStyle: "disc", paddingLeft: "1.2rem", display: "grid", gap: "var(--space-xs)", fontSize: "var(--text-sm)" }}>
                      {sec.items.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
