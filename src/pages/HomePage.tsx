import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GENERAL_PASSING_GRADE_TABLE } from "../data/guidelines";
import { HOME_SAMPLE_QUESTION } from "../data/questions";
import { startNewExamSession, startPackById } from "../lib/examStarter";
import { FORMATION_RULES } from "../lib/scoring";
import { loadActiveSession, loadAttempts, loadMistakeIds } from "../lib/storage";
import { FormationType, OptionKey } from "../types/cat";

export function HomePage() {
  const navigate = useNavigate();
  const [selectedFormation, setSelectedFormation] = useState<FormationType>("umum");
  const [demoAnswer, setDemoAnswer] = useState<OptionKey | null>(null);
  const [demoFlagged, setDemoFlagged] = useState(false);

  const attempts = useMemo(() => loadAttempts(), []);
  const activeSession = useMemo(() => loadActiveSession(), []);
  const mistakeIds = useMemo(() => loadMistakeIds(), []);
  const latestAttempt = attempts[0] ?? null;

  const activeRule = FORMATION_RULES[selectedFormation];
  const sampleQ = HOME_SAMPLE_QUESTION;

  const handleQuickStartStandard = () => {
    const session = startPackById("pack-1-skd-2026", selectedFormation);
    navigate(`/exam/${session.id}`);
  };

  const handleRepeatSampleDemo = () => {
    const ses = startNewExamSession({
      title: "Latihan Cepat Contoh Soal Tabel",
      mode: "topic",
      packId: "pack-1-skd-2026",
      formation: "umum",
      questions: [sampleQ],
      durationMinutes: 5,
      instantFeedback: true,
      isFullStandard: false,
    });
    navigate(`/exam/${ses.id}`);
  };

  const demoNumbers = [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50];

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="shell hero__row">
          <div>
            <h1 id="hero-title" className="hero__title">
              Ukur kesiapan <span className="nowrap">SKD-mu</span> sebelum hari tes
            </h1>
            <p className="hero__lede">
              13 paket simulasi penuh (1.430 soal orisinal) dari level Reguler hingga Sangat
              Sulit, berformat 110 soal dalam 100 menit sesuai kisi-kisi KepmenPANRB 674/2026
              dengan autosave lokal.
            </p>
            <div className="hero__actions">
              <button
                type="button"
                className="btn btn--gold"
                onClick={handleQuickStartStandard}
              >
                Mulai Simulasi 110 Soal
              </button>
              <Link className="btn btn--ghost-light" to="/tryout">
                Lihat 13 Paket Tryout
              </Link>
              <Link className="btn btn--ghost-light" to="/latihan">
                Buka Ruang Latihan
              </Link>
              {activeSession && (
                <Link className="btn btn--outline" to={`/exam/${activeSession.id}`}>
                  Lanjutkan Sesi Aktif
                </Link>
              )}
            </div>
            <p className="hero__proof">
              <strong>Progres tersimpan di peramban ini:</strong>{" "}
              {attempts.length === 0
                ? "Belum ada percobaan tersimpan. Mulai simulasi pertama Anda."
                : `${attempts.length} percobaan selesai, ${mistakeIds.length} soal masuk antrean ulang.`}
            </p>
          </div>

          <aside className="info-card" aria-labelledby="info-title">
            <div className="info-card__head">
              <h2 id="info-title" className="info-card__title">
                Informasi Tes SKD 2026
              </h2>
              <label htmlFor="home-formation-select" className="sr-only">
                Pilih kategori formasi
              </label>
              <select
                id="home-formation-select"
                className="select"
                style={{ width: "auto", minHeight: "2.35rem", fontSize: "var(--text-xs)" }}
                value={selectedFormation}
                onChange={(e) => setSelectedFormation(e.target.value as FormationType)}
              >
                {Object.values(FORMATION_RULES).map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>

            <dl className="info-card__facts">
              <div>
                <dt>Jumlah soal</dt>
                <dd>110 butir</dd>
              </div>
              <div>
                <dt>Waktu</dt>
                <dd>{activeRule.durationMinutes} menit</dd>
              </div>
              <div>
                <dt>Nilai maksimal</dt>
                <dd>550</dd>
              </div>
            </dl>

            <div className="table-scroll">
              <table className="table">
                <caption className="sr-only">
                  Jumlah soal, nilai maksimal, dan passing grade formasi terpilih
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Subtes</th>
                    <th scope="col" className="num">
                      Soal
                    </th>
                    <th scope="col" className="num">
                      Maks
                    </th>
                    <th scope="col" className="num">
                      Ambang batas
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {GENERAL_PASSING_GRADE_TABLE.map((row) => {
                    const code = row.subtest.slice(0, 3) as "TWK" | "TIU" | "TKP";
                    let threshold = "-";
                    if (activeRule.ruleType === "per_subtest") {
                      threshold = String(
                        code === "TWK"
                          ? activeRule.twkMin
                          : code === "TIU"
                          ? activeRule.tiuMin
                          : activeRule.tkpMin
                      );
                    } else if (code === "TIU") {
                      threshold = `>= ${activeRule.tiuMin}`;
                    } else {
                      threshold = `Kumulatif >= ${activeRule.totalMin}`;
                    }
                    return (
                      <tr key={code}>
                        <td>{code}</td>
                        <td className="num">{row.questions}</td>
                        <td className="num">{row.maxScore}</td>
                        <td className="num">
                          <strong>{threshold}</strong>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="info-card__note">
              {activeRule.regulation}. {activeRule.note}
            </p>
          </aside>
        </div>
      </section>

      <section id="alur" className="section" aria-labelledby="alur-title">
        <div className="shell">
          <div className="section__head">
            <h2 id="alur-title" className="section__title">
              Alur belajar mandiri
            </h2>
            <p>
              Latihan terukur tanpa akun maupun biaya langganan, seluruh data tetap berada di
              perangkat Anda.
            </p>
          </div>

          <ol className="steps">
            <li className="step">
              <span className="step__no" aria-hidden="true">
                1
              </span>
              <h3 className="step__title">Pilih formasi</h3>
              <p>Sesuaikan target ambang batas Umum, Khusus, atau Sekolah Kedinasan.</p>
            </li>
            <li className="step">
              <span className="step__no" aria-hidden="true">
                2
              </span>
              <h3 className="step__title">Kerjakan tryout</h3>
              <p>110 soal TWK, TIU, dan TKP dengan timer tahan refresh serta tombol ragu.</p>
            </li>
            <li className="step">
              <span className="step__no" aria-hidden="true">
                3
              </span>
              <h3 className="step__title">Analisis skor &amp; waktu</h3>
              <p>Pantau status lolos per subtes, 3 topik terlemah, dan soal paling boros waktu.</p>
            </li>
            <li className="step">
              <span className="step__no" aria-hidden="true">
                4
              </span>
              <h3 className="step__title">Ulangi yang lemah</h3>
              <p>Kumpulkan soal salah otomatis untuk dilatih ulang per topik atau Sprint Soal.</p>
            </li>
          </ol>
        </div>
      </section>

      <section id="tingkat-soal" className="section section--ruled" aria-labelledby="tingkat-title">
        <div className="shell">
          <div className="section__head">
            <h2 id="tingkat-title" className="section__title">
              Tiga tingkat soal siap dikerjakan
            </h2>
          </div>

          <ul className="levels">
            <li className="level-card">
              <div className="level-card__head level-card__head--regular">
                <h3 className="level-card__title">Reguler</h3>
              </div>
              <div className="level-card__body">
                <ul className="level-card__points">
                  <li>TWK: kebangsaan, empat konsensus, EYD V</li>
                  <li>TIU: verbal, numerik, figural standar</li>
                  <li>TKP: pelayanan publik dan kerja tim</li>
                </ul>
                <div className="level-card__access">
                  <span>Paket 1 - 5 (550 soal)</span>
                  <Link className="btn btn--navy btn--small" to="/tryout?level=reguler">
                    Pilih Paket (5)
                  </Link>
                </div>
              </div>
            </li>

            <li className="level-card">
              <div className="level-card__head level-card__head--hard">
                <h3 className="level-card__title">Level sulit</h3>
              </div>
              <div className="level-card__body">
                <ul className="level-card__points">
                  <li>TWK: studi kasus pasal UUD dan integritas</li>
                  <li>TIU: tabel data, silogisme, analitis bertingkat</li>
                  <li>TKP: dilema pelayanan dan prioritas rentan</li>
                </ul>
                <div className="level-card__access">
                  <span>Paket 6 - 9 (440 soal)</span>
                  <Link className="btn btn--navy btn--small" to="/tryout?level=sulit">
                    Pilih Paket (4)
                  </Link>
                </div>
              </div>
            </li>

            <li className="level-card">
              <div className="level-card__head level-card__head--very-hard">
                <h3 className="level-card__title">Sangat sulit</h3>
              </div>
              <div className="level-card__body">
                <ul className="level-card__points">
                  <li>TWK: netralitas UU ASN 20/2023 dan Perppu</li>
                  <li>TIU: induktif 2026 dan matriks figural ganda</li>
                  <li>TKP: keamanan siber dan anti-radikalisme</li>
                </ul>
                <div className="level-card__access">
                  <span>Paket 10 - 13 (440 soal)</span>
                  <Link className="btn btn--navy btn--small" to="/tryout?level=sangat_sulit">
                    Pilih Paket (4)
                  </Link>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section id="contoh-soal" className="section section--tint" aria-labelledby="contoh-title">
        <div className="shell">
          <div className="section__head">
            <h2 id="contoh-title" className="section__title">
              Coba langsung antarmuka CAT
            </h2>
            <p>
              Klik salah satu pilihan di bawah untuk merasakan respons tombol jawaban dan penanda
              nomor soal.
            </p>
          </div>

          <div className="cat">
            <div className="cat__bar">
              <span>TIU · Contoh interaktif (Nomor 41)</span>
              <span className="cat__timer">
                Sisa waktu <strong>01:12:40</strong>
              </span>
            </div>

            <div className="cat__body">
              <div className="cat__question">
                <p className="cat__prompt">{sampleQ.prompt}</p>

                {sampleQ.table && (
                  <div className="table-scroll">
                    <table className="table table--compact">
                      <caption className="sr-only">{sampleQ.table.caption}</caption>
                      <thead>
                        <tr>
                          {sampleQ.table.headers.map((h, i) => (
                            <th key={h} scope="col" className={i > 0 ? "num" : undefined}>
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sampleQ.table.rows.map((row, ri) => (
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

                <ol className="options" aria-label="Pilihan jawaban contoh soal">
                  {sampleQ.options.map((opt) => {
                    const isSelected = demoAnswer === opt.key;
                    return (
                      <li key={opt.key}>
                        <button
                          type="button"
                          className={`option-btn ${isSelected ? "is-selected" : ""}`}
                          aria-pressed={isSelected}
                          onClick={() => setDemoAnswer(opt.key)}
                        >
                          <span className="options__letter">{opt.key}</span>
                          <span>{opt.text}</span>
                        </button>
                      </li>
                    );
                  })}
                </ol>

                <div className="cat__controls">
                  <div className="cat__controls-group">
                    <button
                      type="button"
                      className="btn btn--outline btn--small"
                      aria-pressed={demoFlagged}
                      onClick={() => setDemoFlagged((v) => !v)}
                    >
                      {demoFlagged ? "Hapus Ragu-Ragu" : "Tandai Ragu-Ragu"}
                    </button>
                    {demoAnswer && (
                      <button
                        type="button"
                        className="btn btn--outline btn--small"
                        onClick={() => {
                          setDemoAnswer(null);
                          setDemoFlagged(false);
                        }}
                      >
                        Reset Pilihan
                      </button>
                    )}
                  </div>
                  <button
                    type="button"
                    className="btn btn--navy btn--small"
                    onClick={handleRepeatSampleDemo}
                  >
                    Buka di Mode Ujian Penuh
                  </button>
                </div>
              </div>

              <div className="cat__nav">
                <p className="cat__nav-title">Nomor soal</p>
                <ol className="numbers" aria-label="Pratinjau kisi nomor soal">
                  {demoNumbers.map((num) => {
                    let cls = "";
                    if (num === 41) {
                      cls = demoFlagged
                        ? "is-doubt"
                        : demoAnswer
                        ? "is-answered"
                        : "is-current";
                    } else if ([36, 37, 38, 40, 42, 43, 45].includes(num)) {
                      cls = "is-answered";
                    } else if ([39, 44].includes(num)) {
                      cls = "is-doubt";
                    }
                    return (
                      <li key={num}>
                        <button type="button" className={cls} aria-label={`Nomor ${num}`}>
                          {num}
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
              </div>
            </div>

            <details className="explain">
              <summary>Lihat jawaban dan pembahasan</summary>
              <div className="explain__body">
                <p>
                  <strong>
                    Jawaban: {sampleQ.correctOption}.{" "}
                    {sampleQ.options.find((o) => o.key === sampleQ.correctOption)?.text}
                  </strong>
                </p>
                <p>{sampleQ.explanation}</p>
                <div className="quick-tip">
                  <strong>Cara cepat:</strong> {sampleQ.quickTip}
                </div>
              </div>
            </details>
          </div>
        </div>
      </section>

      <section id="hasil" className="section" aria-labelledby="hasil-title">
        <div className="shell split">
          <div>
            <h2 id="hasil-title" className="section__title">
              Hasil langsung keluar dan siap dilatih ulang
            </h2>
            <ul className="checks" style={{ marginTop: "var(--space-lg)" }}>
              <li>Skor dan status lolos passing grade per subtes sesuai 7 profil formasi</li>
              <li>Pembahasan langkah demi langkah beserta rumus cara cepat</li>
              <li>5 soal paling boros waktu dan 3 topik terlemah otomatis terdeteksi</li>
              <li>Bank soal salah terkumpul agar bisa langsung diulang hingga tuntas</li>
            </ul>
            <div style={{ marginTop: "var(--space-lg)", display: "flex", flexWrap: "wrap", gap: "var(--space-sm)" }}>
              <Link className="btn btn--navy" to="/analitik">
                Lihat Analitik Belajar
              </Link>
              <Link className="btn btn--outline" to="/materi">
                Baca Modul &amp; Cheat Sheet
              </Link>
            </div>
          </div>

          <figure className="result" aria-labelledby="result-caption">
            <figcaption id="result-caption" className="result__head">
              <span>
                {latestAttempt
                  ? `Hasil terakhir: ${latestAttempt.title}`
                  : "Contoh tampilan hasil (simulasi pratinjau)"}
              </span>
              <span className="result__total">
                Total{" "}
                <strong>
                  {latestAttempt ? latestAttempt.projectedTotalScore : 332}
                </strong>
              </span>
            </figcaption>
            <div className="table-scroll">
              <table className="table">
                <caption className="sr-only">Ringkasan nilai per subtes dan statusnya</caption>
                <thead>
                  <tr>
                    <th scope="col">Subtes</th>
                    <th scope="col" className="num">
                      Nilai
                    </th>
                    <th scope="col" className="num">
                      Passing
                    </th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {latestAttempt ? (
                    latestAttempt.subtests.map((st) => (
                      <tr key={st.subtest}>
                        <td>{st.subtest}</td>
                        <td className="num">{st.projectedScore}</td>
                        <td className="num">{st.passingGrade ?? "-"}</td>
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
                    ))
                  ) : (
                    <>
                      <tr>
                        <td>TWK</td>
                        <td className="num">85</td>
                        <td className="num">65</td>
                        <td>
                          <span className="badge badge--pass">Lolos</span>
                        </td>
                      </tr>
                      <tr>
                        <td>TIU</td>
                        <td className="num">75</td>
                        <td className="num">80</td>
                        <td>
                          <span className="badge badge--fail">Belum lolos</span>
                        </td>
                      </tr>
                      <tr>
                        <td>TKP</td>
                        <td className="num">172</td>
                        <td className="num">166</td>
                        <td>
                          <span className="badge badge--pass">Lolos</span>
                        </td>
                      </tr>
                    </>
                  )}
                </tbody>
              </table>
            </div>

            <p className="result__subtitle">Topik yang perlu diulang</p>
            <ol className="weak">
              {(latestAttempt?.weakestTopics.length
                ? latestAttempt.weakestTopics
                : [
                    { topicId: "tiu-berhitung", subtest: "TIU", topicName: "Numerik (Pratinjau)", accuracyPercent: 40 },
                    { topicId: "twk-konsensus", subtest: "TWK", topicName: "Empat Konsensus (Pratinjau)", accuracyPercent: 50 },
                    { topicId: "tkp-jejaring-kerja", subtest: "TKP", topicName: "Jejaring Kerja (Pratinjau)", accuracyPercent: 55 },
                  ]
              ).map((item) => (
                <li key={item.topicId}>
                  <span className="weak__label">
                    {item.subtest} · {item.topicName}
                  </span>
                  <span className="weak__meter" aria-hidden="true">
                    <span style={{ width: `${item.accuracyPercent}%` }} />
                  </span>
                  <span className="weak__pct">{item.accuracyPercent}% benar</span>
                </li>
              ))}
            </ol>
          </figure>
        </div>
      </section>

      <section id="tanya-jawab" className="section section--tint" aria-labelledby="faq-title">
        <div className="shell faq-layout">
          <div>
            <h2 id="faq-title" className="section__title">
              Tanya jawab aplikasi lokal
            </h2>
            <p style={{ color: "var(--color-muted)" }}>
              Penjelasan singkat cara kerja penyimpanan, timer ujian, dan penambahan bank soal.
            </p>
          </div>

          <div className="faq">
            <details>
              <summary>Apakah progres hilang jika tab tertutup atau browser di-refresh?</summary>
              <p>
                Tidak. Setiap pilihan jawaban, tanda ragu-ragu, dan sisa waktu (berbasis timestamp
                target) disimpan otomatis ke localStorage peramban. Saat Anda kembali, sesi aktif
                dapat langsung dilanjutkan.
              </p>
            </details>
            <details>
              <summary>Bagaimana acuan passing grade dan kisi-kisi yang digunakan?</summary>
              <p>
                Aplikasi memakai acuan KepmenPANRB Nomor 674 Tahun 2026 (CPNS Umum dan Khusus)
                serta Nomor 406 Tahun 2026 (Sekolah Kedinasan), termasuk pembaruan TIU Penalaran
                Induktif dan Penalaran Matriks 3x3.
              </p>
            </details>
            <details>
              <summary>Apakah saya bisa menambah atau mengimpor soal sendiri?</summary>
              <p>
                Ya. Buka menu Bank Soal untuk menulis soal TWK, TIU, atau TKP satu per satu maupun
                mengimpor puluhan soal sekaligus lewat berkas JSON atau CSV.
              </p>
            </details>
            <details>
              <summary>Bagaimana cara memindahkan riwayat belajar ke laptop lain?</summary>
              <p>
                Di halaman Bank Soal terdapat fitur Ekspor &amp; Pulihkan Cadangan JSON yang
                menyimpan seluruh riwayat percobaan, antrean soal salah, study plan, dan soal kustom.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="closing" aria-labelledby="closing-title">
        <div className="shell closing__row">
          <div>
            <h2 id="closing-title" className="closing__title">
              Siap uji kemampuan SKD Anda sekarang?
            </h2>
            <p>
              Pilih salah satu dari 13 paket tryout penuh 110 soal atau periksa target formasi
              dan latihan per topik yang masih lemah.
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-sm)" }}>
            <Link className="btn btn--gold" to="/tryout">
              Buka 13 Paket Tryout
            </Link>
            <Link className="btn btn--ghost-light" to="/formasi">
              Cek Formasi CASN
            </Link>
            <Link className="btn btn--ghost-light" to="/panduan">
              Cek Kalkulator Nilai
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
