import { useEffect, useMemo, useState } from "react";
import { ConfirmDialog } from "../components/ConfirmDialog";
import {
  BUILT_IN_PACKS,
  BUILT_IN_QUESTIONS,
  getAllQuestions,
} from "../data/questions";
import { TOPICS } from "../data/topics";
import {
  parseCsvQuestions,
  parseJsonQuestions,
  SAMPLE_CSV_TEMPLATE,
  SAMPLE_JSON_TEMPLATE,
} from "../lib/importer";
import {
  deleteCustomQuestion,
  exportAllData,
  importCustomQuestions,
  loadCustomQuestions,
  resetAllLocalData,
  restoreAllData,
  saveCustomQuestion,
} from "../lib/storage";
import {
  Difficulty,
  OPTION_KEYS,
  OptionKey,
  Question,
  Subtest,
} from "../types/cat";

type BankTab = "browse" | "create" | "import" | "backup";
const PAGE_SIZE = 50;

export function BankSoalPage() {
  const [tab, setTab] = useState<BankTab>("browse");
  const [customQuestions, setCustomQuestions] = useState(() => loadCustomQuestions());
  const [sourceFilter, setSourceFilter] = useState<"ALL" | "builtin" | "custom">("ALL");
  const [packFilter, setPackFilter] = useState<string>("ALL");
  const [subtestFilter, setSubtestFilter] = useState<"ALL" | Subtest>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  // State form buat soal baru
  const [newSubtest, setNewSubtest] = useState<Subtest>("TWK");
  const [newTopicId, setNewTopicId] = useState("twk-nasionalisme");
  const [newDiff, setNewDiff] = useState<Difficulty>("reguler");
  const [newPrompt, setNewPrompt] = useState("");
  const [optTexts, setOptTexts] = useState<Record<OptionKey, string>>({
    A: "",
    B: "",
    C: "",
    D: "",
    E: "",
  });
  const [newCorrect, setNewCorrect] = useState<OptionKey>("A");
  const [newTkpScores, setNewTkpScores] = useState<Record<OptionKey, number>>({
    A: 5,
    B: 4,
    C: 3,
    D: 2,
    E: 1,
  });
  const [newExplanation, setNewExplanation] = useState("");
  const [newQuickTip, setNewQuickTip] = useState("");
  const [formMsg, setFormMsg] = useState<{ type: "pass" | "error"; text: string } | null>(null);

  // State import masif
  const [importFormat, setImportFormat] = useState<"json" | "csv">("json");
  const [importText, setImportText] = useState("");
  const [importStatus, setImportStatus] = useState<{
    added: number;
    errors: string[];
  } | null>(null);

  // State backup/restore
  const [backupMsg, setBackupMsg] = useState<{ type: "pass" | "error"; text: string } | null>(
    null
  );

  const allQuestions = useMemo(
    () => getAllQuestions(customQuestions),
    [customQuestions]
  );

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allQuestions.filter((item) => {
      if (sourceFilter === "builtin" && item.source === "custom") return false;
      if (sourceFilter === "custom" && item.source !== "custom") return false;
      if (packFilter !== "ALL" && item.packId !== packFilter) return false;
      if (subtestFilter !== "ALL" && item.subtest !== subtestFilter) return false;
      if (!q) return true;
      return (
        item.prompt.toLowerCase().includes(q) ||
        item.topicName.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q)
      );
    });
  }, [allQuestions, sourceFilter, packFilter, subtestFilter, searchQuery]);

  useEffect(() => {
    setPage(1);
  }, [sourceFilter, packFilter, subtestFilter, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const startIdx = (currentPage - 1) * PAGE_SIZE;
  const pagedQuestions = filteredQuestions.slice(startIdx, startIdx + PAGE_SIZE);
  const endIdx = startIdx + pagedQuestions.length;

  const handleSubtestChange = (st: Subtest) => {
    setNewSubtest(st);
    const firstTopic = TOPICS.find((t) => t.subtest === st);
    if (firstTopic) setNewTopicId(firstTopic.id);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormMsg(null);
    if (!newPrompt.trim()) {
      setFormMsg({ type: "error", text: "Teks pertanyaan tidak boleh kosong." });
      return;
    }
    for (const k of OPTION_KEYS) {
      if (!optTexts[k].trim()) {
        setFormMsg({ type: "error", text: `Pilihan ${k} wajib diisi.` });
        return;
      }
    }
    if (newSubtest === "TKP") {
      const vals = Object.values(newTkpScores);
      if (new Set(vals).size !== 5 || vals.some((v) => v < 1 || v > 5)) {
        setFormMsg({
          type: "error",
          text: "Skor TKP untuk A, B, C, D, E harus berisi angka unik 1 sampai 5.",
        });
        return;
      }
    }

    const topic = TOPICS.find((t) => t.id === newTopicId) ?? TOPICS[0];
    const created: Question = {
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      packId: "pack-custom",
      subtest: newSubtest,
      topicId: topic.id,
      topicName: topic.name,
      difficulty: newDiff,
      prompt: newPrompt.trim(),
      options: OPTION_KEYS.map((k) => ({ key: k, text: optTexts[k].trim() })),
      ...(newSubtest === "TKP"
        ? { tkpScores: { ...newTkpScores } }
        : { correctOption: newCorrect }),
      explanation: newExplanation.trim() || "Pembahasan dicatat oleh pengguna.",
      quickTip: newQuickTip.trim() || "Tinjau kembali kata kunci soal.",
      source: "custom",
    };

    const next = saveCustomQuestion(created);
    setCustomQuestions(next);
    setNewPrompt("");
    setOptTexts({ A: "", B: "", C: "", D: "", E: "" });
    setNewExplanation("");
    setNewQuickTip("");
    setFormMsg({
      type: "pass",
      text: "Soal kustom berhasil disimpan ke bank soal lokal dan siap dipakai pada simulasi.",
    });
  };

  const handleImportRun = () => {
    const parsed =
      importFormat === "json"
        ? parseJsonQuestions(importText)
        : parseCsvQuestions(importText);

    if (parsed.questions.length > 0) {
      const next = importCustomQuestions(parsed.questions);
      setCustomQuestions(next);
    }
    setImportStatus({
      added: parsed.questions.length,
      errors: parsed.errors,
    });
  };

  const handleDownloadText = (filename: string, content: string, mime = "text/plain") => {
    const blob = new Blob([content], { type: `${mime};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setImportText(String(reader.result ?? ""));
    };
    reader.readAsText(file, "utf-8");
  };

  const handleBackupFileRestore = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = restoreAllData(String(reader.result ?? ""));
      if (res.ok) {
        setCustomQuestions(loadCustomQuestions());
        setBackupMsg({ type: "pass", text: res.message });
      } else {
        setBackupMsg({ type: "error", text: res.message });
      }
    };
    reader.readAsText(file, "utf-8");
  };

  return (
    <>
      <section className="page-head">
        <div className="shell">
          <h1 className="page-head__title">Manajer Bank Soal Mandiri &amp; Cadangan Data</h1>
          <p className="page-head__sub">
            Total tersedia {BUILT_IN_QUESTIONS.length} soal bawaan dan {customQuestions.length}{" "}
            soal buatan Anda sendiri. Tambah soal satu per satu, impor JSON/CSV, atau ekspor
            cadangan data belajar.
          </p>
        </div>
      </section>

      <section className="section section--compact">
        <div className="shell">
          <div className="tabs" role="tablist" aria-label="Menu bank soal">
            <button
              type="button"
              role="tab"
              className="tab-btn"
              aria-selected={tab === "browse"}
              onClick={() => setTab("browse")}
            >
              Jelajah Soal ({allQuestions.length})
            </button>
            <button
              type="button"
              role="tab"
              className="tab-btn"
              aria-selected={tab === "create"}
              onClick={() => setTab("create")}
            >
              Tambah Soal Baru
            </button>
            <button
              type="button"
              role="tab"
              className="tab-btn"
              aria-selected={tab === "import"}
              onClick={() => setTab("import")}
            >
              Impor JSON / CSV
            </button>
            <button
              type="button"
              role="tab"
              className="tab-btn"
              aria-selected={tab === "backup"}
              onClick={() => setTab("backup")}
            >
              Cadangan &amp; Reset Data
            </button>
          </div>

          {tab === "browse" && (
            <div style={{ display: "grid", gap: "var(--space-lg)" }}>
              <div className="card form-grid">
                <div className="card-grid-2">
                  <div className="field">
                    <label htmlFor="bank-search">Cari kata kunci soal, topik, atau ID</label>
                    <input
                      id="bank-search"
                      type="search"
                      className="input"
                      placeholder="Ketik kata kunci..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="bank-pack">Paket Soal</label>
                    <select
                      id="bank-pack"
                      className="select"
                      value={packFilter}
                      onChange={(e) => setPackFilter(e.target.value)}
                    >
                      <option value="ALL">Semua Paket ({allQuestions.length})</option>
                      {BUILT_IN_PACKS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title} ({p.questionCount})
                        </option>
                      ))}
                      <option value="pack-custom">
                        Soal Buatan Sendiri ({customQuestions.length})
                      </option>
                    </select>
                  </div>
                </div>

                <div className="card-grid-2">
                  <div className="field">
                    <label htmlFor="bank-subtest">Subtes</label>
                    <select
                      id="bank-subtest"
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
                  <div className="field">
                    <label htmlFor="bank-source">Sumber Soal</label>
                    <select
                      id="bank-source"
                      className="select"
                      value={sourceFilter}
                      onChange={(e) =>
                        setSourceFilter(e.target.value as "ALL" | "builtin" | "custom")
                      }
                    >
                      <option value="ALL">Bawaan + Kustom</option>
                      <option value="builtin">Bawaan ({BUILT_IN_QUESTIONS.length})</option>
                      <option value="custom">Buatan Sendiri ({customQuestions.length})</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="card">
                {filteredQuestions.length === 0 ? (
                  <div className="empty-state">
                    <p>Tidak ada soal yang sesuai dengan filter.</p>
                  </div>
                ) : (
                  <>
                    <div className="table-scroll">
                      <table className="table">
                        <thead>
                          <tr>
                            <th scope="col">Sumber</th>
                            <th scope="col">Subtes &amp; Topik</th>
                            <th scope="col">Pertanyaan</th>
                            <th scope="col">Aksi</th>
                          </tr>
                        </thead>
                        <tbody>
                          {pagedQuestions.map((q) => (
                            <tr key={q.id}>
                              <td>
                                <span
                                  className={`badge ${
                                    q.source === "custom" ? "badge--gold" : "badge--info"
                                  }`}
                                >
                                  {q.source === "custom" ? "Kustom" : q.packId}
                                </span>
                              </td>
                              <td>
                                <div>
                                  <strong>{q.subtest}</strong>
                                </div>
                                <div style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)" }}>
                                  {q.topicName}
                                </div>
                              </td>
                              <td>
                                {q.prompt.slice(0, 140)}
                                {q.prompt.length > 140 ? "..." : ""}
                              </td>
                              <td>
                                {q.source === "custom" ? (
                                  <button
                                    type="button"
                                    className="btn btn--outline btn--small"
                                    onClick={() => setDeleteTarget(q.id)}
                                  >
                                    Hapus
                                  </button>
                                ) : (
                                  <span style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)" }}>
                                    Terkunci
                                  </span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "var(--space-sm)",
                        marginTop: "var(--space-md)",
                        paddingTop: "var(--space-md)",
                        borderTop: "1px solid var(--color-rule)",
                      }}
                    >
                      <span style={{ fontSize: "var(--text-sm)", color: "var(--color-muted)" }}>
                        Menampilkan {startIdx + 1}-{endIdx} dari {filteredQuestions.length} soal
                        {" "}· Halaman {currentPage} dari {totalPages}
                      </span>
                      <div style={{ display: "flex", gap: "var(--space-xs)" }}>
                        <button
                          type="button"
                          className="btn btn--outline btn--small"
                          disabled={currentPage <= 1}
                          onClick={() => setPage((p) => Math.max(1, p - 1))}
                        >
                          Sebelumnya
                        </button>
                        <button
                          type="button"
                          className="btn btn--outline btn--small"
                          disabled={currentPage >= totalPages}
                          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                        >
                          Berikutnya
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {tab === "create" && (
            <form className="card form-grid" onSubmit={handleCreateSubmit}>
              <h2 className="info-card__title">Buat Soal Baru (Tersimpan Lokal)</h2>

              {formMsg && (
                <div
                  className={`alert ${
                    formMsg.type === "pass" ? "alert--pass" : "alert--error"
                  }`}
                  role="alert"
                >
                  {formMsg.text}
                </div>
              )}

              <div className="card-grid-3">
                <div className="field">
                  <label htmlFor="new-subtest">Subtes</label>
                  <select
                    id="new-subtest"
                    className="select"
                    value={newSubtest}
                    onChange={(e) => handleSubtestChange(e.target.value as Subtest)}
                  >
                    <option value="TWK">TWK</option>
                    <option value="TIU">TIU</option>
                    <option value="TKP">TKP</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="new-topic">Topik Kisi-Kisi</label>
                  <select
                    id="new-topic"
                    className="select"
                    value={newTopicId}
                    onChange={(e) => setNewTopicId(e.target.value)}
                  >
                    {TOPICS.filter((t) => t.subtest === newSubtest).map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="new-diff">Tingkat Kesulitan</label>
                  <select
                    id="new-diff"
                    className="select"
                    value={newDiff}
                    onChange={(e) => setNewDiff(e.target.value as Difficulty)}
                  >
                    <option value="reguler">Reguler</option>
                    <option value="sulit">Sulit</option>
                    <option value="sangat_sulit">Sangat Sulit</option>
                  </select>
                </div>
              </div>

              <div className="field">
                <label htmlFor="new-prompt">Teks Pertanyaan</label>
                <textarea
                  id="new-prompt"
                  className="textarea"
                  placeholder="Tulis pertanyaan lengkap di sini..."
                  value={newPrompt}
                  onChange={(e) => setNewPrompt(e.target.value)}
                />
              </div>

              <div className="form-grid">
                {OPTION_KEYS.map((k) => (
                  <div key={k} className="card-grid-2" style={{ alignItems: "end" }}>
                    <div className="field">
                      <label htmlFor={`opt-${k}`}>Teks Pilihan {k}</label>
                      <input
                        id={`opt-${k}`}
                        type="text"
                        className="input"
                        placeholder={`Isi jawaban ${k}`}
                        value={optTexts[k]}
                        onChange={(e) =>
                          setOptTexts((prev) => ({ ...prev, [k]: e.target.value }))
                        }
                      />
                    </div>
                    {newSubtest === "TKP" && (
                      <div className="field">
                        <label htmlFor={`score-${k}`}>Bobot TKP {k} (1-5)</label>
                        <input
                          id={`score-${k}`}
                          type="number"
                          min={1}
                          max={5}
                          className="input"
                          value={newTkpScores[k]}
                          onChange={(e) =>
                            setNewTkpScores((prev) => ({
                              ...prev,
                              [k]: Number(e.target.value),
                            }))
                          }
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {newSubtest !== "TKP" && (
                <div className="field" style={{ maxWidth: "16rem" }}>
                  <label htmlFor="new-correct">Kunci Jawaban Benar</label>
                  <select
                    id="new-correct"
                    className="select"
                    value={newCorrect}
                    onChange={(e) => setNewCorrect(e.target.value as OptionKey)}
                  >
                    {OPTION_KEYS.map((k) => (
                      <option key={k} value={k}>
                        Opsi {k}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="card-grid-2">
                <div className="field">
                  <label htmlFor="new-expl">Pembahasan Runtut</label>
                  <textarea
                    id="new-expl"
                    className="textarea"
                    placeholder="Jelaskan alasan jawaban benar atau urutan poin TKP..."
                    value={newExplanation}
                    onChange={(e) => setNewExplanation(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="new-tip">Cara Cepat / Kata Kunci</label>
                  <textarea
                    id="new-tip"
                    className="textarea"
                    placeholder="Tulis trik ringkas untuk soal ini..."
                    value={newQuickTip}
                    onChange={(e) => setNewQuickTip(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <button type="submit" className="btn btn--gold">
                  Simpan ke Bank Soal
                </button>
              </div>
            </form>
          )}

          {tab === "import" && (
            <div className="card form-grid">
              <div className="info-card__head">
                <h2 className="info-card__title">Impor Masif Soal (JSON atau CSV)</h2>
                <div style={{ display: "flex", gap: "var(--space-xs)", flexWrap: "wrap" }}>
                  <button
                    type="button"
                    className="btn btn--outline btn--small"
                    onClick={() =>
                      handleDownloadText(
                        "template-soal-skorcat.json",
                        SAMPLE_JSON_TEMPLATE,
                        "application/json"
                      )
                    }
                  >
                    Unduh Template JSON
                  </button>
                  <button
                    type="button"
                    className="btn btn--outline btn--small"
                    onClick={() =>
                      handleDownloadText("template-soal-skorcat.csv", SAMPLE_CSV_TEMPLATE, "text/csv")
                    }
                  >
                    Unduh Template CSV
                  </button>
                </div>
              </div>

              <div className="card-grid-2">
                <div className="field">
                  <label htmlFor="import-format">Format Impor</label>
                  <select
                    id="import-format"
                    className="select"
                    value={importFormat}
                    onChange={(e) => setImportFormat(e.target.value as "json" | "csv")}
                  >
                    <option value="json">JSON Array / Object</option>
                    <option value="csv">CSV (Comma-Separated)</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="import-file">Atau pilih berkas .json / .csv</label>
                  <input
                    id="import-file"
                    type="file"
                    accept=".json,.csv,.txt"
                    className="input"
                    onChange={handleFileImport}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="import-textarea">Tempel isi JSON atau CSV di sini</label>
                <textarea
                  id="import-textarea"
                  className="textarea"
                  style={{ minHeight: "12rem", fontFamily: "monospace", fontSize: "var(--text-xs)" }}
                  placeholder={
                    importFormat === "json"
                      ? '[{"subtest":"TWK","prompt":"...","optionA":"..."}]'
                      : "subtest,topicId,difficulty,prompt,optionA,..."
                  }
                  value={importText}
                  onChange={(e) => setImportText(e.target.value)}
                />
              </div>

              <div style={{ display: "flex", gap: "var(--space-xs)", flexWrap: "wrap" }}>
                <button type="button" className="btn btn--gold" onClick={handleImportRun}>
                  Validasi &amp; Impor Sekarang
                </button>
                <button
                  type="button"
                  className="btn btn--outline"
                  onClick={() =>
                    setImportText(
                      importFormat === "json" ? SAMPLE_JSON_TEMPLATE : SAMPLE_CSV_TEMPLATE
                    )
                  }
                >
                  Isi dengan Contoh Template
                </button>
              </div>

              {importStatus && (
                <div className="form-grid">
                  {importStatus.added > 0 && (
                    <div className="alert alert--pass">
                      Berhasil mengimpor {importStatus.added} soal baru ke bank lokal.
                    </div>
                  )}
                  {importStatus.errors.length > 0 && (
                    <div className="alert alert--error">
                      <strong>Ditemukan {importStatus.errors.length} galat validasi:</strong>
                      <ul style={{ listStyle: "disc", paddingLeft: "1.25rem", marginTop: "var(--space-xs)" }}>
                        {importStatus.errors.map((err, i) => (
                          <li key={i}>{err}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {tab === "backup" && (
            <div className="card form-grid">
              <h2 className="info-card__title">Cadangan &amp; Pemulihan Data Belajar Lokal</h2>
              <p style={{ color: "var(--color-muted)" }}>
                Seluruh riwayat percobaan, daftar soal salah, Study Plan, dan soal buatan sendiri
                disimpan pada penyimpanan lokal peramban. Ekspor berkala sangat disarankan.
              </p>

              {backupMsg && (
                <div
                  className={`alert ${
                    backupMsg.type === "pass" ? "alert--pass" : "alert--error"
                  }`}
                  role="alert"
                >
                  {backupMsg.text}
                </div>
              )}

              <div className="card-grid-2">
                <div className="card card--tint form-grid">
                  <h3>Ekspor Seluruh Data</h3>
                  <p style={{ fontSize: "var(--text-sm)", color: "var(--color-muted)" }}>
                    Unduh satu berkas JSON berisi seluruh riwayat dan soal kustom Anda.
                  </p>
                  <div>
                    <button
                      type="button"
                      className="btn btn--navy"
                      onClick={() =>
                        handleDownloadText(
                          `skorcat-backup-${new Date().toISOString().slice(0, 10)}.json`,
                          JSON.stringify(exportAllData(), null, 2),
                          "application/json"
                        )
                      }
                    >
                      Unduh Cadangan JSON
                    </button>
                  </div>
                </div>

                <div className="card card--tint form-grid">
                  <h3>Pulihkan dari Berkas JSON</h3>
                  <div className="field">
                    <label htmlFor="restore-file">Pilih berkas cadangan skorcat-backup.json</label>
                    <input
                      id="restore-file"
                      type="file"
                      accept=".json"
                      className="input"
                      onChange={handleBackupFileRestore}
                    />
                  </div>
                </div>
              </div>

              <div style={{ paddingTop: "var(--space-md)", borderTop: "1px solid var(--color-rule)" }}>
                <button
                  type="button"
                  className="btn btn--danger btn--small"
                  onClick={() => setConfirmResetOpen(true)}
                >
                  Hapus Semua Data Belajar Lokal
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <ConfirmDialog
        open={deleteTarget !== null}
        title="Hapus soal kustom ini?"
        description="Soal buatan Anda akan dihapus permanen dari daftar bank soal."
        confirmLabel="Hapus Soal"
        danger
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            setCustomQuestions(deleteCustomQuestion(deleteTarget));
          }
          setDeleteTarget(null);
        }}
      />

      <ConfirmDialog
        open={confirmResetOpen}
        title="Reset seluruh penyimpanan lokal?"
        description="Seluruh riwayat skor, bank soal salah, Study Plan, dan soal kustom akan dihapus permanen. Pastikan Anda sudah mengunduh cadangan JSON bila diperlukan."
        confirmLabel="Ya, Reset Semua Data"
        danger
        onCancel={() => setConfirmResetOpen(false)}
        onConfirm={() => {
          resetAllLocalData();
          setCustomQuestions([]);
          setConfirmResetOpen(false);
          setBackupMsg({
            type: "pass",
            text: "Seluruh data belajar lokal telah dibersihkan.",
          });
        }}
      />
    </>
  );
}
