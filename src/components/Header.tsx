import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ThemeMode } from "../lib/storage";

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { to: "/tryout", label: "Tryout" },
  { to: "/latihan", label: "Latihan" },
  { to: "/materi", label: "Materi" },
  { to: "/analitik", label: "Analitik" },
  { to: "/formasi", label: "Cek Formasi" },
  { to: "/panduan", label: "Panduan" },
  { to: "/bank-soal", label: "Bank Soal" },
];

export function BrandMark() {
  return (
    <svg
      viewBox="0 0 256 256"
      width="40"
      height="40"
      aria-hidden="true"
      focusable="false"
      className="brand__mark"
    >
      <rect className="brand__mark-bg" width="256" height="256" rx="56" />
      <g transform="translate(38.4 37) scale(0.7)">
        <rect
          className="brand__mark-bar--top"
          x="30"
          y="86"
          width="134"
          height="24"
          rx="12"
        />
        <path
          className="brand__mark-bar"
          d="M46 216V181A23 23 0 0 1 92 181V216Z M112 216V149A23 23 0 0 1 158 149V216Z M178 216V59A23 23 0 0 1 224 59V216Z"
        />
      </g>
    </svg>
  );
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-head no-print">
      <div className="shell site-head__row">
        <Link className="brand" to="/" aria-label="SkorCAT, ke beranda">
          <BrandMark />
          <span className="brand__text">
            <span className="brand__name">
              Skor<span>CAT</span>
            </span>
            <span className="brand__tag">Simulasi SKD CPNS Lokal</span>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Menu utama">
          {NAV_LINKS.map((item) => {
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="site-head__actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={
              theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"
            }
            aria-pressed={theme === "dark"}
          >
            {theme === "dark" ? "Tema: Gelap" : "Tema: Terang"}
          </button>

          <Link className="btn btn--navy btn--small" to="/tryout">
            Mulai CAT
          </Link>

          <button
            type="button"
            className="menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span>{menuOpen ? "Tutup" : "Menu"}</span>
          </button>
        </div>

        {menuOpen && (
          <nav
            id="mobile-nav-panel"
            className="menu__panel"
            aria-label="Menu navigasi seluler"
          >
            {NAV_LINKS.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
