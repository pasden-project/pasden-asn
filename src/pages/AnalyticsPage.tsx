import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { ScoreTrendChart } from "../components/ScoreTrendChart";
import { TOPICS } from "../data/topics";
import { FORMATION_RULES, formatSecondsClock } from "../lib/scoring";
import {
  deleteAttempt,
  loadAttempts,
  loadMistakeIds,
  loadStudyPlan,
  saveStudyPlan,
  toggleStudyTask,
} from "../lib/storage";
import { StudyPlan, StudyTask } from "../types/cat";

export function AnalyticsPage() {
  const [attempts, setAttempts] = useState(() => loadAttempts());
  const mistakeCount = useMemo(() => loadMistakeIds().length, []);
  const [studyPlan, setStudyPlan] = useState<StudyPlan | null>(() => loadStudyPlan());
  const [examDate, setExamDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return d.toISOString().slice(0, 10);
  });
  const [dailyMinutes, setDailyMinutes] = useState(45);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const highestScore = useMemo(() => {
    if (attempts.length === 0) return null;
    return Math.max(...attempts.map((a) => a.projectedTotalScore));
  }, [attempts]);

  const passedCount = useMemo(
    () => attempts.filter((a) => a.passed).length,
    [attempts]
  );

  // Hitung penguasaan 21 topik
  const topicMastery = useMemo(() => {
    const map = new Map<string, { earned: number; max: number; count: number }>();
    for (const att of attempts) {
      for (const st of att.allTopicStats) {
        const cur = map.get(st.topicId) ?? { earned: 0, max: 0, count: 0 };
        cur.earned += st.earnedPoints;
        cur.max += st.maxPoints;
        cur.count += st.totalQuestions;
        map.set(st.topicId, cur);
      }
    }

    return TOPICS.map((t) => {
      const agg = map.get(t.id);
      const pct = agg && agg.max > 0 ? Math.round((agg.earned / agg.max) * 100) : null;
      return {
        ...t,
        answered: agg?.count ?? 0,
        accuracy: pct,
      };
    });
  }, [attempts]);

  const handleGenerateStudyPlan = (e: React.FormEvent) => {
    e.preventDefault();
    const sortedTopics = [...topicMastery].sort((a, b) => {
      const valA = a.accuracy ?? 50;
      const valB = b.accuracy ?? 50;
      return valA - valB;
    });

    const tasks: StudyTask[] = [];
    for (let day = 1; day <= 14; day++) {
      if (day === 7 || day === 14) {
        tasks.push({
          id: `plan-day-${day}`,
          day,
          topicId: "pack-1-skd-2026",
          topicName: "Tryout Evaluasi Penuh 110 Soal",
          subtest: "TIU",
          focusLabel:
            day === 7
              ? "Uji progres tengah pekan (100 menit penuh)"
              : "Simulasi akhir pekan dan audit waktu",
          targetMinutes: 100,
          completed: false,
        });
      } else {
        const topic = sortedTopics[(day - 1) % sortedTopics.length];
        tasks.push({
          id: `plan-day-${day}`,
          day,
          topicId: topic.id,
          topicName: topic.name,
          subtest: topic.subtest,
          focusLabel:
            topic.accuracy !== null && topic.accuracy < 65
              ? `Prioritas perbaikan (akurasi saat ini ${topic.accuracy}%)`
              : "Pemantapan konsep dan latihan soal bertimer",
          targetMinutes: dailyMinutes,
          completed: false,
        });
      }
    }

    const plan: StudyPlan = {
      createdAt: Date.now(),
      examDate,
      dailyMinutes,
      tasks,
    };
    setStudyPlan(saveStudyPlan(plan));
  };

  const handleToggleTask = (id: string) => {
    const next = toggleStudyTask(id);
    if (next) setStudyPlan(next);
  };

  return (
    <>
      <section className="page-head">
        <div className="shell">
          <h1 className="page-head__title">Analitik Progres &amp; Study Plan Personal</h1>
          <p className="page-head__sub">
            Ringkasan nilai, penguasaan seluruh 21 topik resmi SKD 2026, serta rencana belajar 14
            hari yang menempatkan topik terlemah di hari awal.
          </p>
        </div>
      </section>

      <section className="section section--compact">
        <div className="shell" style={{ display: "grid", gap: "var(--space-xl)" }}>
          <div className="stat-strip">
            <div className="stat-box">
              <div className="stat-box__label">Total Percobaan Tersimpan</div>
              <div className="stat-box__value">{attempts.length}</div>
            </div>
            <div className="stat-box">
              <div className="stat-box__label">Skor Proyeksi Tertinggi</div>
              <div className="stat-box__value">{highestScore ?? "-"}</div>
            </div>
            <div className="stat-box">
              <div className="stat-box__label">Memenuhi Ambang Batas</div>
              <div className="stat-box__value">{passedCount} kali</div>
            </div>
            <div className="stat-box">
              <div className="stat-box__label">Antrean Soal Salah</div>
              <div className="stat-box__value">{mistakeCount} soal</div>
            </div>
          </div>

          <ScoreTrendChart attempts={attempts} />

          <div className="card">
            <div className="info-card__head">
              <h2 className="info-card__title">Peta Penguasaan 21 Topik SKD 2026</h2>
              <Link className="btn btn--outline btn--small" to="/latihan">
                Latih Topik Lemah
              </Link>
            </div>
            <div className="table-scroll">
              <table className="table">
                <thead>
                  <tr>
                    <th scope="col">Subtes</th>
                    <th scope="col">Topik</th>
                    <th scope="col" className="num">
                      Soal Dikerjakan
                    </th>
                    <th scope="col" className="num">
                      Akurasi Poin
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {topicMastery.map((t) => (
                    <tr key={t.id}>
                      <td>{t.subtest}</td>
                      <td>
                        {t.name}{" "}
                        {t.isNew2026 && <span className="badge badge--gold">Baru 2026</span>}
                      </td>
                      <td className="num">{t.answered}</td>
                      <td className="num">
                        {t.accuracy === null ? (
                          <span style={{ color: "var(--color-muted)" }}>Belum ada data</span>
                        ) : (
                          <span
                            className={`badge ${
                              t.accuracy >= 70 ? "badge--pass" : "badge--fail"
                            }`}
                          >
                            {t.accuracy}%
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card">
            <div className="info-card__head">
              <h2 className="info-card__title">Study Plan Personal (14 Hari)</h2>
              <span className="badge badge--info">Urutan berbasis topik terlemah</span>
            </div>

            <form
              onSubmit={handleGenerateStudyPlan}
              className="card-grid-3"
              style={{ alignItems: "end", marginBottom: "var(--space-lg)" }}
            >
              <div className="field">
                <label htmlFor="plan-exam-date">Target tanggal tes</label>
                <input
                  id="plan-exam-date"
                  type="date"
                  className="input"
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="plan-daily-mins">Waktu belajar harian (menit)</label>
                <input
                  id="plan-daily-mins"
                  type="number"
                  min={20}
                  max={240}
                  className="input"
                  value={dailyMinutes}
                  onChange={(e) => setDailyMinutes(Number(e.target.value) || 45)}
                />
              </div>
              <div>
                <button type="submit" className="btn btn--navy">
                  {studyPlan ? "Susun Ulang Study Plan" : "Buat Study Plan"}
                </button>
              </div>
            </form>

            {!studyPlan ? (
              <div className="empty-state">
                <p>
                  Belum ada Study Plan aktif. Klik tombol Buat Study Plan di atas untuk menyusun
                  jadwal 14 hari dari topik Anda yang paling lemah.
                </p>
              </div>
            ) : (
              <div style={{ display: "grid", gap: "var(--space-sm)" }}>
                <p style={{ fontSize: "var(--text-sm)", color: "var(--color-muted)" }}>
                  Selesai: {studyPlan.tasks.filter((t) => t.completed).length} dari{" "}
                  {studyPlan.tasks.length} hari (Target ujian: {studyPlan.examDate}).
                </p>
                <div className="table-scroll">
                  <table className="table">
                    <thead>
                      <tr>
                        <th scope="col">Status</th>
                        <th scope="col">Hari</th>
                        <th scope="col">Subtes &amp; Topik</th>
                        <th scope="col">Fokus Sesi</th>
                        <th scope="col" className="num">
                          Durasi
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {studyPlan.tasks.map((task) => (
                        <tr key={task.id}>
                          <td>
                            <label style={{ display: "inline-flex", alignItems: "center", minHeight: "2.75rem", cursor: "pointer" }}>
                              <input
                                type="checkbox"
                                checked={task.completed}
                                onChange={() => handleToggleTask(task.id)}
                                aria-label={`Tandai hari ke-${task.day} selesai`}
                              />
                            </label>
                          </td>
                          <td>Hari {task.day}</td>
                          <td>
                            <strong>
                              {task.subtest} · {task.topicName}
                            </strong>
                          </td>
                          <td>{task.focusLabel}</td>
                          <td className="num">{task.targetMinutes} mnt</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          <div className="card">
            <div className="info-card__head">
              <h2 className="info-card__title">Riwayat Percobaan</h2>
              <Link className="btn btn--gold btn--small" to="/tryout">
                Tryout Baru
              </Link>
            </div>

            {attempts.length === 0 ? (
              <div className="empty-state">
                <h3>Belum ada riwayat percobaan</h3>
                <p>
                  Mulai simulasi 110 soal atau Sprint Soal pertama Anda untuk mencatat hasil di sini.
                </p>
                <Link className="btn btn--navy btn--small" to="/tryout">
                  Mulai Simulasi
                </Link>
              </div>
            ) : (
              <div className="table-scroll">
                <table className="table">
                  <thead>
                    <tr>
                      <th scope="col">Tanggal</th>
                      <th scope="col">Paket &amp; Formasi</th>
                      <th scope="col" className="num">
                        Total Skor
                      </th>
                      <th scope="col" className="num">
                        Durasi
                      </th>
                      <th scope="col">Status</th>
                      <th scope="col">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attempts.map((a) => (
                      <tr key={a.id}>
                        <td>{new Date(a.finishedAt).toLocaleString("id-ID")}</td>
                        <td>
                          <div>
                            <strong>{a.title}</strong>
                          </div>
                          <div style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)" }}>
                            {FORMATION_RULES[a.formation].label}
                          </div>
                        </td>
                        <td className="num">
                          {a.isFullStandard
                            ? a.rawTotalScore
                            : `${a.rawTotalScore}/${a.rawMaxScore} (Proyeksi ${a.projectedTotalScore})`}
                        </td>
                        <td className="num">{formatSecondsClock(a.totalDurationSeconds)}</td>
                        <td>
                          {a.passed ? (
                            <span className="badge badge--pass">Lolos</span>
                          ) : (
                            <span className="badge badge--fail">Belum lolos</span>
                          )}
                        </td>
                        <td>
                          <div style={{ display: "flex", gap: "var(--space-xs)", flexWrap: "wrap" }}>
                            <Link className="btn btn--navy btn--small" to={`/hasil/${a.id}`}>
                              Detail
                            </Link>
                            <button
                              type="button"
                              className="btn btn--outline btn--small"
                              onClick={() => setDeleteId(a.id)}
                            >
                              Hapus
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>

      <ConfirmDialog
        open={deleteId !== null}
        title="Hapus catatan percobaan ini?"
        description="Riwayat hasil dan rincian pembahasan untuk percobaan ini akan dihapus permanen dari penyimpanan peramban."
        confirmLabel="Hapus Riwayat"
        danger
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) {
            setAttempts(deleteAttempt(deleteId));
          }
          setDeleteId(null);
        }}
      />
    </>
  );
}
