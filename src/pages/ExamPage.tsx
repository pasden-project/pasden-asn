import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { FiguralCellSvg, FiguralPromptView } from "../components/FiguralDiagram";
import {
  evaluateAttempt,
  formatSecondsClock,
  getBestOptionForQuestion,
} from "../lib/scoring";
import {
  clearActiveSession,
  loadActiveSession,
  mergeMistakesFromAttempt,
  resolveMistakeIds,
  saveActiveSession,
  saveAttempt,
} from "../lib/storage";
import { ExamSession, OptionKey } from "../types/cat";

export function ExamPage() {
  const { sessionId } = useParams();
  const navigate = useNavigate();

  const [session, setSession] = useState<ExamSession | null>(() => loadActiveSession());
  const [remainingSeconds, setRemainingSeconds] = useState<number>(() => {
    const cur = loadActiveSession();
    if (!cur) return 0;
    return Math.max(0, Math.ceil((cur.endsAt - Date.now()) / 1000));
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [confirmFinishOpen, setConfirmFinishOpen] = useState(false);

  const sessionRef = useRef(session);
  sessionRef.current = session;
  const submittedRef = useRef(false);

  const finishExam = useCallback(
    (finalSession?: ExamSession) => {
      if (submittedRef.current) return;
      const target = finalSession ?? sessionRef.current;
      if (!target) return;
      submittedRef.current = true;

      const totalSpent = Math.min(
        target.durationSeconds,
        Math.max(1, Math.round((Date.now() - target.startedAt) / 1000))
      );

      const attemptId = `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const result = evaluateAttempt({
        attemptId,
        title: target.title,
        mode: target.mode,
        packId: target.packId,
        formation: target.formation,
        isFullStandard: target.isFullStandard,
        totalDurationSeconds: totalSpent,
        questions: target.questions,
        answers: target.answers,
        timeSpentByQuestionId: target.timeSpentByQuestionId,
      });

      saveAttempt(result);
      mergeMistakesFromAttempt(result);

      if (target.mode === "mistake_drill") {
        const mastered = result.details
          .filter((d) => !d.isMistake)
          .map((d) => d.questionId);
        if (mastered.length > 0) {
          resolveMistakeIds(mastered);
        }
      }

      clearActiveSession();
      navigate(`/hasil/${result.id}`, { replace: true });
    },
    [navigate]
  );

  // Sinkronisasi timer berbasis timestamp (endsAt) & pencatat detik per soal aktif
  useEffect(() => {
    if (!session) return;
    if (sessionId && session.id !== sessionId) return;

    const timer = window.setInterval(() => {
      const cur = sessionRef.current;
      if (!cur || submittedRef.current) return;

      const secsLeft = Math.max(0, Math.ceil((cur.endsAt - Date.now()) / 1000));
      setRemainingSeconds(secsLeft);

      const activeQuestion = cur.questions[cur.currentIndex];
      if (activeQuestion) {
        const nextSpent = {
          ...cur.timeSpentByQuestionId,
          [activeQuestion.id]: (cur.timeSpentByQuestionId[activeQuestion.id] ?? 0) + 1,
        };
        const updated: ExamSession = {
          ...cur,
          timeSpentByQuestionId: nextSpent,
        };
        setSession(updated);
        saveActiveSession(updated);
      }

      if (secsLeft <= 0) {
        finishExam(cur);
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [session?.id, sessionId, finishExam]);

  const updateSession = useCallback((updater: (prev: ExamSession) => ExamSession) => {
    setSession((prev) => {
      if (!prev) return prev;
      const next = updater(prev);
      saveActiveSession(next);
      return next;
    });
  }, []);

  const currentQuestion = session?.questions[session.currentIndex];

  const handleSelectOption = useCallback(
    (optKey: OptionKey) => {
      if (!currentQuestion) return;
      updateSession((prev) => ({
        ...prev,
        answers: {
          ...prev.answers,
          [currentQuestion.id]: optKey,
        },
      }));
    },
    [currentQuestion, updateSession]
  );

  const handleClearOption = useCallback(() => {
    if (!currentQuestion) return;
    updateSession((prev) => {
      const copy = { ...prev.answers };
      delete copy[currentQuestion.id];
      return { ...prev, answers: copy };
    });
  }, [currentQuestion, updateSession]);

  const handleToggleFlag = useCallback(() => {
    if (!currentQuestion) return;
    updateSession((prev) => {
      const exists = prev.flaggedIds.includes(currentQuestion.id);
      return {
        ...prev,
        flaggedIds: exists
          ? prev.flaggedIds.filter((id) => id !== currentQuestion.id)
          : [...prev.flaggedIds, currentQuestion.id],
      };
    });
  }, [currentQuestion, updateSession]);

  const handleJump = useCallback(
    (index: number) => {
      updateSession((prev) => ({
        ...prev,
        currentIndex: Math.max(0, Math.min(prev.questions.length - 1, index)),
      }));
      setDrawerOpen(false);
    },
    [updateSession]
  );

  // Keyboard shortcuts ujian CAT: A-E pilih jawaban, Panah kiri/kanan pindah soal, R ragu, Esc tutup drawer
  useEffect(() => {
    if (!session || confirmFinishOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "Escape" && drawerOpen) {
        setDrawerOpen(false);
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        handleJump(session.currentIndex + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handleJump(session.currentIndex - 1);
      } else if (e.key.toLowerCase() === "r") {
        e.preventDefault();
        handleToggleFlag();
      } else {
        const upper = e.key.toUpperCase() as OptionKey;
        if (["A", "B", "C", "D", "E"].includes(upper)) {
          handleSelectOption(upper);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [session, drawerOpen, confirmFinishOpen, handleJump, handleToggleFlag, handleSelectOption]);

  if (!session || (sessionId && session.id !== sessionId) || !currentQuestion) {
    return (
      <section className="section">
        <div className="shell">
          <div className="empty-state">
            <h1>Sesi ujian tidak ditemukan atau sudah selesai</h1>
            <p>
              Anda dapat memulai simulasi baru di Ruang Tryout atau melihat riwayat nilai di
              halaman Analitik.
            </p>
            <div style={{ display: "flex", gap: "var(--space-sm)", flexWrap: "wrap" }}>
              <Link className="btn btn--navy" to="/tryout">
                Ke Ruang Tryout
              </Link>
              <Link className="btn btn--outline" to="/analitik">
                Lihat Riwayat Skor
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const answeredCount = Object.keys(session.answers).length;
  const unansweredCount = session.questions.length - answeredCount;
  const selectedOption = session.answers[currentQuestion.id];
  const isFlagged = session.flaggedIds.includes(currentQuestion.id);
  const isUrgent = remainingSeconds <= 300;
  const bestOption = getBestOptionForQuestion(currentQuestion);

  const renderQuestionGrid = () => (
    <>
      <p className="cat__nav-title">
        Nomor soal ({answeredCount}/{session.questions.length} terjawab)
      </p>
      <ol className="numbers" aria-label="Daftar nomor soal">
        {session.questions.map((q, idx) => {
          const isCurrent = idx === session.currentIndex;
          const isDoubt = session.flaggedIds.includes(q.id);
          const isDone = Boolean(session.answers[q.id]);

          let cls = "";
          if (isCurrent) cls = "is-current";
          else if (isDoubt) cls = "is-doubt";
          else if (isDone) cls = "is-answered";

          return (
            <li key={q.id}>
              <button
                type="button"
                className={cls}
                aria-current={isCurrent ? "step" : undefined}
                aria-label={`Soal nomor ${idx + 1}${isDone ? ", sudah dijawab" : ""}${
                  isDoubt ? ", ditandai ragu" : ""
                }`}
                onClick={() => handleJump(idx)}
              >
                {idx + 1}
              </button>
            </li>
          );
        })}
      </ol>

      <ul className="legend">
        <li>
          <span className="legend__dot legend__dot--answered" />
          Sudah dijawab
        </li>
        <li>
          <span className="legend__dot legend__dot--doubt" />
          Ragu-ragu
        </li>
        <li>
          <span className="legend__dot legend__dot--current" />
          Sedang dibuka
        </li>
        <li>
          <span className="legend__dot" />
          Belum dijawab
        </li>
      </ul>
    </>
  );

  return (
    <section className="section section--compact" aria-label="Ruang Ujian CAT">
      <div className="shell">
        <div className="cat">
          <div className="cat__bar">
            <div className="cat__bar-meta">
              <span>
                {currentQuestion.subtest} · Soal {session.currentIndex + 1} dari{" "}
                {session.questions.length}
              </span>
              <span className="badge badge--gold">{currentQuestion.topicName}</span>
            </div>

            <div className="cat__bar-actions">
              <span
                className={`cat__timer ${isUrgent ? "cat__timer--urgent" : ""}`}
                aria-live="polite"
              >
                Sisa waktu <strong>{formatSecondsClock(remainingSeconds)}</strong>
              </span>

              <button
                type="button"
                className="btn btn--ghost-light btn--small mobile-only"
                onClick={() => setDrawerOpen(true)}
              >
                Nomor Soal ({answeredCount}/{session.questions.length})
              </button>

              <button
                type="button"
                className="btn btn--gold btn--small"
                onClick={() => setConfirmFinishOpen(true)}
              >
                Selesai Ujian
              </button>
            </div>
          </div>

          <div className="cat__body">
            <div className="cat__question">
              <div className="cat__question-meta">
                <span className="badge badge--info">{session.title}</span>
                {isFlagged && <span className="badge badge--gold">Ditandai Ragu-Ragu</span>}
              </div>

              <p className="cat__prompt">{currentQuestion.prompt}</p>

              {currentQuestion.table && (
                <div className="table-scroll">
                  <table className="table table--compact">
                    <caption className="sr-only">{currentQuestion.table.caption}</caption>
                    <thead>
                      <tr>
                        {currentQuestion.table.headers.map((h, i) => (
                          <th key={h} scope="col" className={i > 0 ? "num" : undefined}>
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {currentQuestion.table.rows.map((row, ri) => (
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

              {currentQuestion.figural && <FiguralPromptView spec={currentQuestion.figural} />}

              <ol className="options" aria-label="Pilihan jawaban">
                {currentQuestion.options.map((opt) => {
                  const isSel = selectedOption === opt.key;
                  const showInstant = session.instantFeedback && Boolean(selectedOption);
                  const isCorrectOpt = showInstant && bestOption === opt.key;
                  const isWrongSel =
                    showInstant && isSel && currentQuestion.subtest !== "TKP" && !isCorrectOpt;

                  return (
                    <li key={opt.key}>
                      <button
                        type="button"
                        className={`option-btn ${isSel ? "is-selected" : ""} ${
                          isCorrectOpt ? "is-correct" : ""
                        } ${isWrongSel ? "is-wrong" : ""}`}
                        aria-pressed={isSel}
                        onClick={() => handleSelectOption(opt.key)}
                      >
                        <span className="options__letter">{opt.key}</span>
                        <span className="option-content">
                          {opt.figuralCell ? (
                            <FiguralCellSvg
                              cell={opt.figuralCell}
                              size={64}
                              label={`Opsi ${opt.key}`}
                            />
                          ) : null}
                          <span>{opt.text}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>

              {session.instantFeedback && selectedOption && (
                <details className="explain" style={{ marginTop: "var(--space-md)" }} open>
                  <summary>Pembahasan Langsung</summary>
                  <div className="explain__body">
                    <p>
                      <strong>
                        {currentQuestion.subtest === "TKP"
                          ? `Opsi skor tertinggi (5): ${bestOption}. Skor pilihan Anda (${selectedOption}): ${
                              currentQuestion.tkpScores?.[selectedOption] ?? 0
                            }`
                          : `Kunci jawaban: ${bestOption}`}
                      </strong>
                    </p>
                    <p>{currentQuestion.explanation}</p>
                    <div className="quick-tip">
                      <strong>Cara cepat:</strong> {currentQuestion.quickTip}
                    </div>
                  </div>
                </details>
              )}

              <div className="cat__controls">
                <div className="cat__controls-group">
                  <button
                    type="button"
                    className="btn btn--outline btn--small"
                    disabled={session.currentIndex === 0}
                    onClick={() => handleJump(session.currentIndex - 1)}
                  >
                    Sebelumnya
                  </button>
                  <button
                    type="button"
                    className="btn btn--navy btn--small"
                    disabled={session.currentIndex >= session.questions.length - 1}
                    onClick={() => handleJump(session.currentIndex + 1)}
                  >
                    Simpan &amp; Lanjut
                  </button>
                </div>

                <div className="cat__controls-group">
                  <button
                    type="button"
                    className="btn btn--outline btn--small"
                    aria-pressed={isFlagged}
                    onClick={handleToggleFlag}
                  >
                    {isFlagged ? "Hapus Ragu" : "Ragu-Ragu"}
                  </button>
                  {selectedOption && (
                    <button
                      type="button"
                      className="btn btn--outline btn--small"
                      onClick={handleClearOption}
                    >
                      Kosongkan
                    </button>
                  )}
                </div>
              </div>

              <p
                style={{
                  marginTop: "var(--space-sm)",
                  fontSize: "var(--text-xs)",
                  color: "var(--color-muted)",
                }}
              >
                Pintasan keyboard: tombol A sampai E memilih opsi, Panah Kiri/Kanan berpindah
                soal, dan tombol R menandai ragu-ragu.
              </p>
            </div>

            <aside className="cat__nav cat__nav--hidden-mobile" aria-label="Navigasi nomor soal">
              {renderQuestionGrid()}
            </aside>
          </div>
        </div>
      </div>

      {drawerOpen && (
        <div
          className="dialog-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div className="dialog-box" role="dialog" aria-modal="true" aria-label="Peta nomor soal">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ fontSize: "var(--text-md)", fontWeight: 800 }}>Peta Nomor Soal</h2>
              <button
                type="button"
                className="btn btn--outline btn--small"
                onClick={() => setDrawerOpen(false)}
              >
                Tutup
              </button>
            </div>
            {renderQuestionGrid()}
          </div>
        </div>
      )}

      <ConfirmDialog
        open={confirmFinishOpen}
        title="Akhiri dan nilai ujian sekarang?"
        description={
          unansweredCount > 0
            ? `Masih ada ${unansweredCount} soal yang belum terjawab (dan ${session.flaggedIds.length} ditandai ragu). Soal kosong bernilai 0.`
            : `Seluruh ${session.questions.length} soal sudah terjawab. Anda tetap bisa meninjau pembahasan penuh setelah selesai.`
        }
        confirmLabel="Selesai & Lihat Skor"
        onCancel={() => setConfirmFinishOpen(false)}
        onConfirm={() => {
          setConfirmFinishOpen(false);
          finishExam();
        }}
      />
    </section>
  );
}
