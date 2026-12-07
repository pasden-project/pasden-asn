import { useMemo, useState } from "react";
import {
  GENERAL_PASSING_GRADE_TABLE,
  KEDINASAN_COMPARISON_TABLE,
  SCORING_RULES_NOTES,
  SPECIAL_FORMATION_TABLE,
} from "../data/guidelines";
import { TOPICS } from "../data/topics";
import { evaluateFormationPass, FORMATION_RULES } from "../lib/scoring";
import { FormationType } from "../types/cat";

export function GuidePage() {
  const [calcFormation, setCalcFormation] = useState<FormationType>("umum");
  const [twkCorrect, setTwkCorrect] = useState(16);
  const [tiuCorrect, setTiuCorrect] = useState(20);
  const [tkpScore, setTkpScore] = useState(175);

  const twkScore = twkCorrect * 5;
  const tiuScore = tiuCorrect * 5;
  const totalScore = twkScore + tiuScore + tkpScore;

  const evalResult = useMemo(
    () =>
      evaluateFormationPass(calcFormation, {
        TWK: twkScore,
        TIU: tiuScore,
        TKP: tkpScore,
      }),
    [calcFormation, twkScore, tiuScore, tkpScore]
  );

  return (
    <>
      <section className="page-head">
        <div className="shell">
          <h1 className="page-head__title">Panduan Passing Grade, Kisi-Kisi &amp; Kalkulator SKD 2026</h1>
          <p className="page-head__sub">
            Referensi lengkap acuan resmi KepmenPANRB Nomor 674 Tahun 2026 (CPNS) dan KepmenPANRB
            Nomor 406 Tahun 2026 (Sekolah Kedinasan).
          </p>
        </div>
      </section>

      <section className="section section--compact">
        <div className="shell" style={{ display: "grid", gap: "var(--space-xl)" }}>
          <div className="card">
            <div className="info-card__head">
              <h2 className="info-card__title">Kalkulator Simulasi Kelulusan Passing Grade</h2>
              <span className={`badge ${evalResult.passed ? "badge--pass" : "badge--fail"}`}>
                {evalResult.passed ? "Lolos Ambang Batas" : "Belum Lolos"}
              </span>
            </div>

            <div className="card-grid-2" style={{ alignItems: "start" }}>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="calc-formation">Pilih Kategori Formasi</label>
                  <select
                    id="calc-formation"
                    className="select"
                    value={calcFormation}
                    onChange={(e) => setCalcFormation(e.target.value as FormationType)}
                  >
                    {Object.values(FORMATION_RULES).map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="calc-twk">
                    TWK Benar: {twkCorrect} dari 30 soal ({twkScore} poin)
                  </label>
                  <input
                    id="calc-twk"
                    type="range"
                    min={0}
                    max={30}
                    value={twkCorrect}
                    onChange={(e) => setTwkCorrect(Number(e.target.value))}
                  />
                </div>

                <div className="field">
                  <label htmlFor="calc-tiu">
                    TIU Benar: {tiuCorrect} dari 35 soal ({tiuScore} poin)
                  </label>
                  <input
                    id="calc-tiu"
                    type="range"
                    min={0}
                    max={35}
                    value={tiuCorrect}
                    onChange={(e) => setTiuCorrect(Number(e.target.value))}
                  />
                </div>

                <div className="field">
                  <label htmlFor="calc-tkp">
                    Skor Total TKP (45 soal): {tkpScore} / 225 poin
                  </label>
                  <input
                    id="calc-tkp"
                    type="range"
                    min={0}
                    max={225}
                    value={tkpScore}
                    onChange={(e) => setTkpScore(Number(e.target.value))}
                  />
                </div>
              </div>

              <div className="result" style={{ boxShadow: "none" }}>
                <div className="result__head">
                  <span>Hasil Simulasi Kalkulator</span>
                  <span className="result__total">
                    Total <strong>{totalScore}</strong>
                  </span>
                </div>
                <p style={{ fontSize: "var(--text-sm)", marginBottom: "var(--space-md)" }}>
                  {evalResult.statusNote}
                </p>
                <div className="table-scroll">
                  <table className="table">
                    <thead>
                      <tr>
                        <th scope="col">Subtes</th>
                        <th scope="col" className="num">
                          Skor
                        </th>
                        <th scope="col">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>TWK</td>
                        <td className="num">{twkScore}</td>
                        <td>
                          {evalResult.subtestPass.TWK === null
                            ? "Kumulatif"
                            : evalResult.subtestPass.TWK
                            ? "Lolos"
                            : "Di bawah batas"}
                        </td>
                      </tr>
                      <tr>
                        <td>TIU</td>
                        <td className="num">{tiuScore}</td>
                        <td>
                          {evalResult.subtestPass.TIU ? "Lolos" : "Di bawah batas"}
                        </td>
                      </tr>
                      <tr>
                        <td>TKP</td>
                        <td className="num">{tkpScore}</td>
                        <td>
                          {evalResult.subtestPass.TKP === null
                            ? "Kumulatif"
                            : evalResult.subtestPass.TKP
                            ? "Lolos"
                            : "Di bawah batas"}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <h2 className="info-card__title" style={{ marginBottom: "var(--space-md)" }}>
              Passing Grade Formasi Umum CPNS 2026 (KepmenPANRB 674/2026)
            </h2>
            <div className="table-scroll">
              <table className="table">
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
                      Passing Grade
                    </th>
                    <th scope="col">Setara</th>
                  </tr>
                </thead>
                <tbody>
                  {GENERAL_PASSING_GRADE_TABLE.map((row) => (
                    <tr key={row.subtest}>
                      <td>{row.subtest}</td>
                      <td className="num">{row.questions}</td>
                      <td className="num">{row.maxScore}</td>
                      <td className="num">
                        <strong>{row.passingGrade}</strong>
                      </td>
                      <td>{row.equivalent}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul style={{ listStyle: "disc", paddingLeft: "1.25rem", marginTop: "var(--space-md)", display: "grid", gap: "var(--space-xs)", fontSize: "var(--text-sm)", color: "var(--color-ink-2)" }}>
              {SCORING_RULES_NOTES.map((n, i) => (
                <li key={i}>{n}</li>
              ))}
            </ul>
          </div>

          <div className="card-grid-2">
            <div className="card">
              <h2 className="info-card__title" style={{ marginBottom: "var(--space-md)" }}>
                Passing Grade Formasi Khusus 2026
              </h2>
              <div className="table-scroll">
                <table className="table">
                  <thead>
                    <tr>
                      <th scope="col">Formasi</th>
                      <th scope="col" className="num">
                        Total Min
                      </th>
                      <th scope="col" className="num">
                        TIU Min
                      </th>
                      <th scope="col">Durasi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SPECIAL_FORMATION_TABLE.map((row) => (
                      <tr key={row.formation}>
                        <td>{row.formation}</td>
                        <td className="num">{row.totalMin}</td>
                        <td className="num">{row.tiuMin}</td>
                        <td>{row.duration}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="card">
              <h2 className="info-card__title" style={{ marginBottom: "var(--space-md)" }}>
                Perbandingan CPNS vs Sekolah Kedinasan 2026
              </h2>
              <div className="table-scroll">
                <table className="table">
                  <thead>
                    <tr>
                      <th scope="col">Subtes</th>
                      <th scope="col" className="num">
                        CPNS (674/2026)
                      </th>
                      <th scope="col" className="num">
                        Kedinasan (406/2026)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {KEDINASAN_COMPARISON_TABLE.map((row) => (
                      <tr key={row.subtest}>
                        <td>{row.subtest}</td>
                        <td className="num">{row.cpns2026}</td>
                        <td className="num">{row.kedinasan2026}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={{ marginTop: "var(--space-sm)", fontSize: "var(--text-sm)", color: "var(--color-muted)" }}>
                Peserta sekolah kedinasan dari daerah afirmasi tertentu memakai syarat total SKD
                minimal 281 dan TIU minimal 55.
              </p>
            </div>
          </div>

          <div id="kisi-kisi" className="card">
            <h2 className="info-card__title" style={{ marginBottom: "var(--space-md)" }}>
              Daftar 21 Topik Resmi Kisi-Kisi SKD 2026 (Termasuk Pembaruan TIU)
            </h2>
            <p style={{ fontSize: "var(--text-sm)", color: "var(--color-muted)", marginBottom: "var(--space-md)" }}>
              Pembaruan KepmenPANRB 674/2026 pada TIU menggantikan analogi kata dengan Penalaran
              Induktif serta menggantikan ketidaksamaan gambar dengan Penalaran Matriks 3x3.
            </p>
            <div className="table-scroll">
              <table className="table">
                <thead>
                  <tr>
                    <th scope="col">Subtes</th>
                    <th scope="col">Topik Resmi</th>
                    <th scope="col">Cakupan Pengujian</th>
                  </tr>
                </thead>
                <tbody>
                  {TOPICS.map((t) => (
                    <tr key={t.id}>
                      <td>{t.subtest}</td>
                      <td>
                        <strong>{t.name}</strong>{" "}
                        {t.isNew2026 && <span className="badge badge--gold">Baru 2026</span>}
                      </td>
                      <td>{t.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
