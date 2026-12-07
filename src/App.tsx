import { useEffect, useState } from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { loadTheme, saveTheme, ThemeMode } from "./lib/storage";
import { AnalyticsPage } from "./pages/AnalyticsPage";
import { BankSoalPage } from "./pages/BankSoalPage";
import { ExamPage } from "./pages/ExamPage";
import { FormasiPage } from "./pages/FormasiPage";
import { GuidePage } from "./pages/GuidePage";
import { HomePage } from "./pages/HomePage";
import { MaterialsPage } from "./pages/MaterialsPage";
import { PracticePage } from "./pages/PracticePage";
import { ResultPage } from "./pages/ResultPage";
import { TryoutHubPage } from "./pages/TryoutHubPage";

function NotFoundPage() {
  return (
    <section className="section">
      <div className="shell">
        <div className="empty-state">
          <h1>Halaman tidak ditemukan</h1>
          <p>Alamat halaman yang Anda buka tidak tersedia di aplikasi SkorCAT.</p>
          <Link className="btn btn--navy" to="/">
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </section>
  );
}

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());
  const routerBase = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    saveTheme(theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <BrowserRouter basename={routerBase}>
      <Layout theme={theme} onToggleTheme={handleToggleTheme}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tryout" element={<TryoutHubPage />} />
          <Route path="/exam/:sessionId" element={<ExamPage />} />
          <Route path="/hasil/:attemptId" element={<ResultPage />} />
          <Route path="/latihan" element={<PracticePage />} />
          <Route path="/analitik" element={<AnalyticsPage />} />
          <Route path="/materi" element={<MaterialsPage />} />
          <Route path="/panduan" element={<GuidePage />} />
          <Route path="/formasi" element={<FormasiPage />} />
          <Route path="/bank-soal" element={<BankSoalPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
