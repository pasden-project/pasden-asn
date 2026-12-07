import { ReactNode } from "react";
import { ThemeMode } from "../lib/storage";
import { Footer } from "./Footer";
import { Header } from "./Header";

interface LayoutProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  children: ReactNode;
}

export function Layout({ theme, onToggleTheme, children }: LayoutProps) {
  return (
    <>
      <a className="skip-link" href="#main">
        Langsung ke isi
      </a>
      <Header theme={theme} onToggleTheme={onToggleTheme} />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
