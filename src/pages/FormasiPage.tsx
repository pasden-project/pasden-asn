import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FormasiEntry, REFERENCE_FORMASI } from "../data/formasi";
import { FormationType } from "../types/cat";

function mapJenisToFormation(jenis: FormasiEntry["jenis"]): FormationType {
  if (jenis === "Lulusan Terbaik") return "cumlaude";
  if (jenis === "Penyandang Disabilitas") return "disabilitas";
  if (jenis === "Putra/Putri Papua") return "papua";
  return "umum";
}

const CUSTOM_FORMASI_KEY = "skorcat_v1_custom_formasi";

function loadSavedFormasi(): FormasiEntry[] {
  try {
    const raw = window.localStorage.getItem(CUSTOM_FORMASI_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function FormasiPage() {
  const [customEntries, setCustomEntries] = useState<FormasiEntry[]>(() => loadSavedFormasi());
  const [eduQuery, setEduQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("ALL");
  const [agencyFilter, setAgencyFilter] = useState("ALL");
  const [typeFilter, setTypeFilter] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<"kebutuhan" | "peluang" | "gaji">("kebutuhan");
  const [importError, setImportError] = useState("");
  const [importOk, setImportOk] = useState("");

  const allEntries = useMemo(
    () => [...customEntries, ...REFERENCE_FORMASI],
    [customEntries]
  );

  const locations = useMemo(
    () => Array.from(new Set(allEntries.map((f) => f.lokasi))).sort(),
    [allEntries]
  );

  const agencies = useMemo(
    () => Array.from(new Set(allEntries.map((f) => f.instansi))).sort(),
    [allEntries]
  );

  const filtered = useMemo(() => {
    const q = eduQuery.trim().toLowerCase();
    const list = allEntries.filter((f) => {
      if (locationFilter !== "ALL" && f.lokasi !== locationFilter) return false;
      if (agencyFilter !== "ALL" && f.instansi !== agencyFilter) return false;
      if (typeFilter !== "ALL" && f.jenis !== typeFilter) return false;
      if (!q) return true;
      return (
        f.jabatan.toLowerCase().includes(q) ||
        f.pendidikan.some((p) => p.toLowerCase().includes(q)) ||
        f.instansi.toLowerCase().includes(q)
      );
    });

    const peluangRank = { Tinggi: 3, Sedang: 2, Ketat: 1 };
    return [...list].sort((a, b) => {
      if (sortBy === "kebutuhan") return b.kebutuhan - a.kebutuhan;
      if (sortBy === "gaji") return b.gajiMaxJt - a.gajiMaxJt;
      return peluangRank[b.peluang] - peluangRank[a.peluang];
    });
  }, [allEntries, eduQuery, locationFilter, agencyFilter, typeFilter, sortBy]);

  const totalKebutuhan = useMemo(
    () => filtered.reduce((sum, item) => sum + item.kebutuhan, 0),
    [filtered]
  );

  const totalInstansi = useMemo(
    () => new Set(filtered.map((item) => item.instansi)).size,
    [filtered]
  );

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    setImportError("");
    setImportOk("");
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result ?? ""));
        if (!Array.isArray(parsed)) {
          setImportError("Berkas JSON harus berupa array objek formasi.");
          return;
        }
        const valid: FormasiEntry[] = parsed
          .filter(
            (x) =>
              x &&
              typeof x.jabatan === "string" &&
              typeof x.instansi === "string" &&
              typeof x.lokasi === "string" &&
              Array.isArray(x.pendidikan)
          )
          .map((x, idx) => ({
            id: String(x.id ?? `cf-${Date.now()}-${idx}`),
            jabatan: String(x.jabatan),
            instansi: String(x.instansi),
            unit: String(x.unit ?? "-"),
            lokasi: String(x.lokasi),
            pendidikan: x.pendidikan.map(String),
            kebutuhan: Math.max(1, Number(x.kebutuhan) || 1),
            gajiMinJt: Number(x.gajiMinJt) || 5,
            gajiMaxJt: Number(x.gajiMaxJt) || 8,
            jenis: x.jenis ?? "Umum",
            peluang: x.peluang ?? "Sedang",
            syaratKhusus: Array.isArray(x.syaratKhusus) ? x.syaratKhusus.map(String) : [],
          }));
        if (valid.length === 0) {
          setImportError("Tidak ditemukan entri formasi valid di dalam berkas JSON.");
          return;
        }
        const next = [...valid, ...customEntries];
        window.localStorage.setItem(CUSTOM_FORMASI_KEY, JSON.stringify(next));
        setCustomEntries(next);
        setImportOk(`Berhasil menambahkan ${valid.length} entri formasi lokal.`);
      } catch {
        setImportError("Gagal mem-parsing JSON formasi. Periksa format berkas Anda.");
      }
    };
    reader.readAsText(file, "utf-8");
  };

  return (
    <>
      <section className="page-head">
        <div className="shell">
          <h1 className="page-head__title">Cek Formasi CASN 2026 (Referensi Lokal)</h1>
          <p className="page-head__sub">
            Cari simulasi target formasi berdasarkan kualifikasi pendidikan, lokasi penempatan,
            instansi, dan jenis formasi. Data bawaan merupakan referensi contoh lokal (bukan live
            feed SSCASN); Anda juga dapat mengimpor daftar formasi pribadi berformat JSON.
          </p>
        </div>
      </section>

      <section className="section section--compact">
        <div className="shell" style={{ display: "grid", gap: "var(--space-lg)" }}>
          <div className="card form-grid">
            <div className="card-grid-2">
              <div className="field">
                <label htmlFor="formasi-edu">Pendidikan atau Jabatan</label>
                <input
                  id="formasi-edu"
                  type="search"
                  className="input"
                  placeholder="Contoh: S-1 Akuntansi, Teknik Informatika, SLTA..."
                  value={eduQuery}
                  onChange={(e) => setEduQuery(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="formasi-loc">Lokasi</label>
                <select
                  id="formasi-loc"
                  className="select"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                >
                  <option value="ALL">Semua lokasi ({locations.length})</option>
                  {locations.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="card-grid-3">
              <div className="field">
                <label htmlFor="formasi-instansi">Instansi</label>
                <select
                  id="formasi-instansi"
                  className="select"
                  value={agencyFilter}
                  onChange={(e) => setAgencyFilter(e.target.value)}
                >
                  <option value="ALL">Semua instansi ({agencies.length})</option>
                  {agencies.map((ag) => (
                    <option key={ag} value={ag}>
                      {ag}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="formasi-jenis">Jenis Formasi</label>
                <select
                  id="formasi-jenis"
                  className="select"
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                >
                  <option value="ALL">Semua jenis</option>
                  <option value="Umum">Umum</option>
                  <option value="Lulusan Terbaik">Lulusan Terbaik</option>
                  <option value="Penyandang Disabilitas">Penyandang Disabilitas</option>
                  <option value="Putra/Putri Papua">Putra/Putri Papua</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="formasi-sort">Urutkan</label>
                <select
                  id="formasi-sort"
                  className="select"
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(e.target.value as "kebutuhan" | "peluang" | "gaji")
                  }
                >
                  <option value="kebutuhan">Urut: Kebutuhan terbanyak</option>
                  <option value="peluang">Urut: Peluang tertinggi</option>
                  <option value="gaji">Urut: Estimasi gaji tertinggi</option>
                </select>
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "var(--space-sm)",
            }}
          >
            <p role="status" style={{ fontSize: "var(--text-sm)" }}>
              <strong>{filtered.length} formasi</strong> · {totalKebutuhan.toLocaleString("id-ID")}{" "}
              kebutuhan · {totalInstansi} instansi
            </p>
            <div style={{ display: "flex", gap: "var(--space-xs)", alignItems: "center", flexWrap: "wrap" }}>
              <label
                htmlFor="import-formasi-json"
                className="btn btn--outline btn--small"
                style={{ cursor: "pointer" }}
              >
                Impor JSON Formasi
              </label>
              <input
                id="import-formasi-json"
                type="file"
                accept=".json"
                className="sr-only"
                onChange={handleImportJson}
              />
              {customEntries.length > 0 && (
                <button
                  type="button"
                  className="btn btn--outline btn--small"
                  onClick={() => {
                    window.localStorage.removeItem(CUSTOM_FORMASI_KEY);
                    setCustomEntries([]);
                  }}
                >
                  Reset Impor ({customEntries.length})
                </button>
              )}
            </div>
          </div>

          {importError && <div className="alert alert--error">{importError}</div>}
          {importOk && <div className="alert alert--pass">{importOk}</div>}

          <details className="card" style={{ padding: "var(--space-md)" }}>
            <summary style={{ fontWeight: 700, cursor: "pointer" }}>
              Cara membaca peluang dan syarat lolos SKB
            </summary>
            <p style={{ marginTop: "var(--space-sm)", fontSize: "var(--text-sm)", color: "var(--color-ink-2)" }}>
              Indikator peluang dihitung dari rasio daya tampung formasi terhadap tren keketatan
              kualifikasi pendidikan umum. Meski demikian, penentu utama kelulusan menuju SKB
              tetaplah memenuhi seluruh ambang batas TWK, TIU, dan TKP pada SKD serta masuk
              peringkat 3 kali kebutuhan jabatan.
            </p>
          </details>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <h3>Tidak ada formasi yang cocok</h3>
              <p>Coba longgarkan filter pendidikan, lokasi, atau jenis formasi di atas.</p>
              <button
                type="button"
                className="btn btn--navy btn--small"
                onClick={() => {
                  setEduQuery("");
                  setLocationFilter("ALL");
                  setAgencyFilter("ALL");
                  setTypeFilter("ALL");
                }}
              >
                Reset Semua Filter
              </button>
            </div>
          ) : (
            <ul style={{ display: "grid", gap: "var(--space-md)" }}>
              {filtered.map((item) => (
                <li key={item.id} className="card">
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                      alignItems: "start",
                      gap: "var(--space-sm)",
                    }}
                  >
                    <div>
                      <h2 style={{ fontSize: "var(--text-lg)", fontWeight: 800 }}>
                        {item.jabatan}
                      </h2>
                      <p style={{ fontSize: "var(--text-sm)", color: "var(--color-muted)" }}>
                        {item.instansi} · {item.unit} ({item.lokasi})
                      </p>
                    </div>
                    <span
                      className={`badge ${
                        item.peluang === "Tinggi"
                          ? "badge--pass"
                          : item.peluang === "Ketat"
                          ? "badge--fail"
                          : "badge--info"
                      }`}
                    >
                      Peluang {item.peluang.toLowerCase()}
                    </span>
                  </div>

                  <dl
                    className="info-card__facts"
                    style={{ marginTop: "var(--space-md)", marginBottom: "var(--space-sm)" }}
                  >
                    <div>
                      <dt>Kebutuhan</dt>
                      <dd>{item.kebutuhan.toLocaleString("id-ID")} orang</dd>
                    </div>
                    <div>
                      <dt>Estimasi Gaji</dt>
                      <dd>
                        Rp{String(item.gajiMinJt).replace(".", ",")} -{" "}
                        {String(item.gajiMaxJt).replace(".", ",")} jt
                      </dd>
                    </div>
                    <div>
                      <dt>Jenis Formasi</dt>
                      <dd>{item.jenis}</dd>
                    </div>
                  </dl>

                  <p style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)", marginBottom: "var(--space-xs)" }}>
                    Pendidikan: {item.pendidikan.join(", ")}
                  </p>

                  <details className="explain" style={{ borderTop: "1px solid var(--color-rule)" }}>
                    <summary style={{ paddingInline: 0 }}>Syarat dan detail</summary>
                    <div className="explain__body" style={{ paddingInline: 0, paddingBottom: 0 }}>
                      <ul style={{ listStyle: "disc", paddingLeft: "1.2rem", fontSize: "var(--text-sm)" }}>
                        {item.syaratKhusus.map((s, idx) => (
                          <li key={idx}>{s}</li>
                        ))}
                      </ul>
                      <div style={{ marginTop: "var(--space-sm)" }}>
                        <Link
                          className="btn btn--navy btn--small"
                          to={`/tryout?formation=${mapJenisToFormation(item.jenis)}`}
                        >
                          Uji Skor SKD untuk Formasi Ini
                        </Link>
                      </div>
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
