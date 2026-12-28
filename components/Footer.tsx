"use client";

import { asset } from "@/lib/asset";
import { socialLinks } from "@/lib/social-links";
import { useLang } from "@/lib/useLang";
import { TodoLink } from "./TodoLink";

export function Footer() {
  const { t, href } = useLang();
  return (
    <footer className="footer">
    <div className="wrap footer-in">
      <div className="footer-top">
        <p className="footer-lead">{t("Rujukan utama anda", "Your main reference")} <br />{t("untuk semakan fakta", "for fact checks and")} <br />{t("dan maklumat yang sahih", "verified information")}</p>
        <div className="footer-links">
          <div><h2>{t("Semak dan lapor", "Check and report")}</h2><ul><li><a href={href("/article/")}>{t("Artikel", "Articles")}</a></li><li><a href="#aifa">AIFA</a></li><li><a href={href("/submit-claim/")}>{t("Salur kepada kami", "Report a claim")}</a></li></ul></div>
          <div><h2>{t("Tentang kami", "About us")}</h2><ul><li><a href={href("/about-us/")}>{t("Tentang kami", "About us")}</a></li><li><a href={href("/about-us/#berita-galeri")}>{t("Berita dan galeri", "News and gallery")}</a></li><li><a href={href("/about-us/#logo")}>{t("Muat turun logo", "Download the logo")}</a></li></ul></div>
          <div><h2>{t("Sosial", "Social")}</h2><ul>{socialLinks.map((s) => <li key={s.id}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul></div>
        </div>
      </div>
      <div className="footer-logo">
        <div className="tpjk"><img src={asset("img/tpjk.png")} alt="Tidak pasti, jangan kongsi" /></div>
        <img className="wordmark" src={asset("img/logo.png")} alt="Sebenarnya.my" />
      </div>
      <div className="footer-legal">
        <p>{t("© 2026 Suruhanjaya Komunikasi dan Multimedia Malaysia. Hak cipta terpelihara.", "© 2026 Malaysian Communications and Multimedia Commission. All rights reserved.")}</p>
        <ul><li><TodoLink>{t("Terma", "Terms")}</TodoLink></li><li><TodoLink>{t("Privasi", "Privacy")}</TodoLink></li></ul>
      </div>
    </div>
    </footer>
  );
}
