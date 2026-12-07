import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FiguralCellSvg, FiguralPromptView } from "../components/FiguralDiagram";
import { startNewExamSession } from "../lib/examStarter";
import {
  FORMATION_RULES,
  formatSecondsClock,
  getBestOptionForQuestion,
} from "../lib/scoring";
import { getAttemptById } from "../lib/storage";
import { OPTION_KEYS } from "../types/cat";

type ReviewFilter = "ALL" | "MISTAKE" | "CORRECT" | "EMPTY" | "TWK" | "TIU" | "TKP";

export function ResultPage() {
  const { attemptId } = useParams();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<ReviewFilter>("ALL");

  const attempt = useMemo(
    () => (attemptId ? getAttemptById(attemptId) : undefined),
    [attemptId]
  );

  if (!attempt) {
    return (
      <section className="section">
        <div className="shell">
          <div className="empty-state">
            <h1>Riwayat hasil tryout tidak ditemukan</h1>
            <p>
              Data hasil mungkin sudah dihapus dari penyimpanan peramban. Silakan lihat daftar
              percobaan yang tersimpan di halaman Analitik.
            </p>
            <div style={{ display: "flex", gap: "var(--space-sm)" }}>
              <Link className="btn btn--navy" to="/analitik">
                Buka Analitik
              </Link>
              <Link className="btn btn--outline" to="/tryout">
                Mulai Tryout Baru
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const rule = FORMATION_RULES[attempt.formation];

  const handleRepeatMistakes = () => {
    const mistakeSet = new Set(attempt.mistakeQuestionIds);
    const qs = attempt.questions.filter((q) => mistakeSet.has(q.id));
    if (qs.length === 0) return;
    const ses = startNewExamSession({
      title: `Ulangi Soal Lemah (${qs.length} soal)`,
      mode: "mistake_drill",
      packId: attempt.packId,
      formation: attempt.formation,
      questions: qs,
      durationMinutes: Math.max(5, Math.ceil(qs.length * 1.1)),
      instantFeedback: true,
      isFullStandard: false,
    });
    navigate(`/exam/${ses.id}`);
  };

  const handleTrainTopic = (topicId: string, topicName: string) => {
    const qs = attempt.questions.filter((q) => q.topicId === topicId);
    if (qs.length === 0) return;
    const ses = startNewExamSession({
      title: `Latih Topik: ${topicName}`,
      mode: "topic",
      packId: attempt.packId,
      formation: attempt.formation,
      questions: qs,
      durationMinutes: Math.max(5, Math.ceil(qs.length * 1.2)),
      instantFeedback: true,
      isFullStandard: false,
    });
    navigate(`/exam/${ses.id}`);
  };

  const detailById = new Map(attempt.details.map((d) => [d.questionId, d]));

  const filteredQuestions = attempt.questions
    .map((q, idx) => ({ q, number: idx + 1, detail: detailById.get(q.id)! }))
    .filter(({ q, detail }) => {
      if (filter === "MISTAKE") return detail.isMistake;
      if (filter === "CORRECT") return !detail.isMistake;
      if (filter === "EMPTY") return detail.selectedOption === null;
      if (filter === "TWK" || filter === "TIU" || filter === "TKP") return q.subtest === filter;
      return true;
    });

  return (
    <>
      <section className="page-head">
        <div className="shell">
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
              <h1 className="page-head__title">{attempt.title}</h1>
              <p className="page-head__sub">
                {rule.label} · Waktu tempuh {formatSecondsClock(attempt.totalDurationSeconds)} ·{" "}
                {attempt.statusNote}
              </p>
            </div>
            <div className="no-print" style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-xs)" }}>
              {attempt.mistakeQuestionIds.length > 0 && (
                <button
                  type="button"
                  className="btn btn--gold btn--small"
                  onClick={handleRepeatMistakes}
                >
                  Ulangi {attempt.mistakeQuestionIds.length} Soal Salah
                </button>
              )}
              <button
                type="button"
                className="btn btn--outline btn--small"
                onClick={() => window.print()}
              >
                Cetak Laporan
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--compact">
        <div className="shell" style={{ display: "grid", gap: "var(--space-xl)" }}>
          <div className="split" style={{ alignItems: "start" }}>
            <div className="result">
              <div className="result__head">
                <span>
                  {attempt.isFullStandard ? "Skor Resmi SKD" : "Skor Mentah & Proyeksi 110 Soal"}
                </span>
                <span className="result__total">
                  Total{" "}
                  <strong>
                    {attempt.isFullStandard
                      ? attempt.rawTotalScore
                      : `${attempt.rawTotalScore}/${attempt.rawMaxScore} (Proyeksi ${attempt.projectedTotalScore})`}
                  </strong>
                </span>
              </div>

              <div className="table-scroll">
                <table className="table">
                  <caption className="sr-only">Nilai per subtes dan passing grade</caption>
                  <thead>
                    <tr>
                      <th scope="col">Subtes</th>
                      <th scope="col" className="num">
                        Benar / Soal
                      </th>
                      <th scope="col" className="num">
                        {attempt.isFullStandard ? "Nilai" : "Proyeksi"}
                      </th>
                      <th scope="col" className="num">
                        Passing
                      </th>
                      <th scope="col" className="num">
                        Rata Waktu
                      </th>
                      <th scope="col">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attempt.subtests
                      .filter((s) => s.questionCount > 0)
                      .map((st) => (
                        <tr key={st.subtest}>
                          <td>{st.subtest}</td>
                          <td className="num">
                            {st.correctCount}/{st.questionCount}
                          </td>
                          <td className="num">
                            <strong>
                              {attempt.isFullStandard ? st.rawScore : st.projectedScore}
                            </strong>
                          </td>
                          <td className="num">{st.passingGrade ?? "-"}</td>
                          <td className="num">{st.avgSecondsPerQuestion} dtk</td>
                          <td>
                            {st.passed === null ? (
                              <span className="badge badge--info">Kumulatif</span>
                            ) : st.passed ? (
                              <span className="badge badge--pass">Lolos</span>
                            ) : (
                              <span className="badge badge--fail">Belum lolos</span>
                            )}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>

              <p className="result__subtitle">3 Topik Terlemah untuk Diprioritaskan</p>
              <ol className="weak">
                {attempt.weakestTopics.map((topic) => (
                  <li key={topic.topicId}>
                    <span className="weak__label">
                      {topic.subtest} · {topic.topicName}{" "}
                      <button
                        type="button"
                        className="no-print"
                        onClick={() => handleTrainTopic(topic.topicId, topic.topicName)}
                        style={{
                          marginLeft: "0.35rem",
                          border: "none",
                          background: "none",
                          color: "var(--color-link)",
                          textDecoration: "underline",
                          cursor: "pointer",
                          padding: 0,
                          fontSize: "var(--text-xs)",
                        }}
                      >
                        Latih topik ini
                      </button>
                    </span>
                    <span className="weak__meter" aria-hidden="true">
                      <span style={{ width: `${topic.accuracyPercent}%` }} />
                    </span>
                    <span className="weak__pct">{topic.accuracyPercent}% poin</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="card">
              <div className="info-card__head">
                <h2 className="info-card__title">5 Soal Paling Boros Waktu</h2>
                <span className="badge badge--info">Audit Kecepatan</span>
              </div>
              <p style={{ fontSize: "var(--text-sm)", color: "var(--color-muted)", marginBottom: "var(--space-md)" }}>
                Klik nomor soal untuk melompat ke pembahasan dan mempelajari cara cepatnya.
              </p>
              <div className="table-scroll">
                <table className="table">
                  <thead>
                    <tr>
                      <th scope="col">No.</th>
                      <th scope="col">Subtes &amp; Topik</th>
                      <th scope="col" className="num">
                        Durasi
                      </th>
                      <th scope="col">Hasil</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attempt.slowestQuestions.map((sq) => (
                      <tr key={sq.questionId}>
                        <td>
                          <a href={`#review-${sq.questionId}`}>#{sq.numberInExam}</a>
                        </td>
                        <td>
                          {sq.subtest} · {sq.topicName}
                        </td>
                        <td className="num">{sq.secondsSpent} dtk</td>
                        <td>
                          {sq.isCorrectOrHigh ? (
                            <span className="badge badge--pass">Tepat</span>
                          ) : (
                            <span className="badge badge--fail">Perlu ulang</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="info-card__head">
              <h2 className="info-card__title">Pembahasan Lengkap Per Soal</h2>
              <span className="badge badge--info">
                Menampilkan {filteredQuestions.length} dari {attempt.questions.length} soal
              </span>
            </div>

            <div className="tabs no-print" role="tablist" aria-label="Filter pembahasan soal">
              {(
                [
                  ["ALL", "Semua"],
                  ["MISTAKE", "Salah / Skor <= 3"],
                  ["CORRECT", "Benar / Skor >= 4"],
                  ["EMPTY", "Kosong"],
                  ["TWK", "TWK"],
                  ["TIU", "TIU"],
                  ["TKP", "TKP"],
                ] as [ReviewFilter, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  className="tab-btn"
                  aria-selected={filter === key}
                  onClick={() => setFilter(key)}
                >
                  {label}
                </button>
              ))}
            </div>

            {filteredQuestions.length === 0 ? (
              <div className="empty-state">
                <p>Tidak ada soal yang cocok dengan filter ini.</p>
              </div>
            ) : (
              <div style={{ display: "grid", gap: "var(--space-lg)" }}>
                {filteredQuestions.map(({ q, number, detail }) => {
                  const bestOpt = getBestOptionForQuestion(q);
                  return (
                    <article
                      key={q.id}
                      id={`review-${q.id}`}
                      className="card"
                      style={{ boxShadow: "none" }}
                    >
                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "var(--space-xs)",
                          marginBottom: "var(--space-sm)",
                        }}
                      >
                        <strong>
                          Nomor {number} · {q.subtest} · {q.topicName}
                        </strong>
                        <div style={{ display: "flex", gap: "var(--space-xs)", flexWrap: "wrap" }}>
                          <span className="badge badge--info">{detail.secondsSpent} detik</span>
                          <span
                            className={`badge ${
                              detail.isMistake ? "badge--fail" : "badge--pass"
                            }`}
                          >
                            +{detail.earnedPoints}/{detail.maxPoints} poin
                          </span>
                        </div>
                      </div>

                      <p className="cat__prompt">{q.prompt}</p>

                      {q.table && (
                        <div className="table-scroll" style={{ marginBottom: "var(--space-md)" }}>
                          <table className="table table--compact">
                            <thead>
                              <tr>
                                {q.table.headers.map((h, i) => (
                                  <th key={h} scope="col" className={i > 0 ? "num" : undefined}>
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {q.table.rows.map((row, ri) => (
                                <tr key={ri}>
                                  {row.map((cell, ci) => (
                                    <td key={ci} className={ci > 0 ? "num" : undefined}>
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {q.figural && <FiguralPromptView spec={q.figural} />}

                      <ul className="options" style={{ marginBottom: "var(--space-md)" }}>
                        {q.options.map((opt) => {
                          const isUser = detail.selectedOption === opt.key;
                          const isBest = bestOpt === opt.key;
                          const tkpVal = q.tkpScores?.[opt.key];

                          let cls = "option-btn";
                          if (isBest) cls += " is-correct";
                          else if (isUser && q.subtest !== "TKP") cls += " is-wrong";
                          else if (isUser) cls += " is-selected";

                          return (
                            <li key={opt.key} className={cls} style={{ cursor: "default" }}>
                              <span className="options__letter">{opt.key}</span>
                              <span className="option-content">
                                {opt.figuralCell && (
                                  <FiguralCellSvg cell={opt.figuralCell} size={56} />
                                )}
                                <span>
                                  {opt.text}{" "}
                                  {q.subtest === "TKP" && tkpVal ? `(Skor ${tkpVal})` : ""}
                                  {isUser ? " [Pilihan Anda]" : ""}
                                  {isBest ? " [Terbaik]" : ""}
                                </span>
                              </span>
                            </li>
                          );
                        })}
                      </ul>

                      {q.subtest === "TKP" && q.tkpScores && (
                        <p style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)", marginBottom: "var(--space-xs)" }}>
                          Urutan bobot TKP:{" "}
                          {OPTION_KEYS.map((k) => `${k}=${q.tkpScores?.[k]}`).join(" | ")}
                        </p>
                      )}

                      <p style={{ marginBottom: "var(--space-xs)" }}>{q.explanation}</p>
                      <div className="quick-tip">
                        <strong>Cara cepat:</strong> {q.quickTip}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
