import { asset, page } from "@/lib/asset";
import { socialLinks } from "@/lib/social-links";
import { TodoLink } from "./TodoLink";

export function Footer() {
  return (
    <footer className="footer">
    <div className="wrap footer-in">
      <div className="footer-top">
        <p className="footer-lead">Rujukan utama anda <br />untuk semakan fakta <br />dan maklumat yang sahih</p>
        <div className="footer-links">
          <div><h2>Semak dan lapor</h2><ul><li><a href={page("/article/")}>Artikel</a></li><li><TodoLink>AIFA</TodoLink></li><li><a href={page("/submit-claim/")}>Salur kepada kami</a></li></ul></div>
          <div><h2>Tentang kami</h2><ul><li><a href={page("/about-us/")}>Tentang kami</a></li><li><a href={page("/about-us/#berita-galeri")}>Berita dan galeri</a></li><li><a href={page("/about-us/#logo")}>Muat turun logo</a></li></ul></div>
          <div><h2>Sosial</h2><ul>{socialLinks.map((s) => <li key={s.id}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul></div>
        </div>
      </div>
      <div className="footer-logo">
        <div className="tpjk"><img src={asset("img/tpjk.png")} alt="Tidak pasti, jangan kongsi" /></div>
        <img className="wordmark" src={asset("img/logo.png")} alt="Sebenarnya.my" />
      </div>
      <div className="footer-legal">
        <p>© 2026 Suruhanjaya Komunikasi dan Multimedia Malaysia. Hak cipta terpelihara.</p>
        <ul><li><TodoLink>Terma</TodoLink></li><li><TodoLink>Privasi</TodoLink></li></ul>
      </div>
    </div>
    </footer>
  );
}
