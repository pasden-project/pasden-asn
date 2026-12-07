import { Link } from "react-router-dom";
import { BrandMark } from "./Header";

export function Footer() {
  return (
    <footer className="site-foot no-print">
      <div className="shell">
        <div className="site-foot__row">
          <div className="site-foot__about">
            <Link className="brand brand--light" to="/" aria-label="SkorCAT, ke beranda">
              <BrandMark />
              <span className="brand__name">
                Skor<span>CAT</span>
              </span>
            </Link>
            <p>
              Aplikasi belajar dan simulasi CAT SKD CPNS 2026 yang berjalan penuh di peramban
              lokal Anda tanpa akun maupun pelacakan server.
            </p>
            <p className="site-foot__note">
              SkorCAT merupakan alat latihan mandiri berbasis regulasi KepmenPANRB 674/2026 dan
              bukan situs resmi BKN, KemenPANRB, maupun SkorASN.
            </p>
          </div>

          <nav className="site-foot__group" aria-labelledby="foot-simulasi">
            <h2 id="foot-simulasi" className="site-foot__heading">
              Simulasi &amp; Latihan
            </h2>
            <ul>
              <li>
                <Link to="/tryout">Ruang Tryout</Link>
              </li>
              <li>
                <Link to="/latihan">Latihan Topik &amp; Sprint</Link>
              </li>
              <li>
                <Link to="/bank-soal">Bank Soal Mandiri</Link>
              </li>
            </ul>
          </nav>

          <nav className="site-foot__group" aria-labelledby="foot-belajar">
            <h2 id="foot-belajar" className="site-foot__heading">
              Belajar &amp; Evaluasi
            </h2>
            <ul>
              <li>
                <Link to="/materi">Modul &amp; Cheat Sheet</Link>
              </li>
              <li>
                <Link to="/analitik">Analitik &amp; Study Plan</Link>
              </li>
            </ul>
          </nav>

          <nav className="site-foot__group" aria-labelledby="foot-referensi">
            <h2 id="foot-referensi" className="site-foot__heading">
              Referensi 2026
            </h2>
            <ul>
              <li>
                <Link to="/formasi">Cek Formasi CASN</Link>
              </li>
              <li>
                <Link to="/panduan">Passing Grade &amp; Kalkulator</Link>
              </li>
              <li>
                <Link to="/panduan#kisi-kisi">Kisi-Kisi KepmenPANRB 674/2026</Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="site-foot__fine">
          <p>SkorCAT Lokal 2026. Seluruh progres tersimpan pada peramban Anda.</p>
          <p>Acuan resmi: KepmenPANRB 674/2026 &amp; 406/2026</p>
        </div>
      </div>
    </footer>
  );
}
