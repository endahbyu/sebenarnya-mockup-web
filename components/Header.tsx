"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { Icon } from "./Icon";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [lang, setLang] = useState(false);
  const root = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const langButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menu && !lang) return;
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element;
      if (!target.closest(".lang")) setLang(false);
      if (!root.current?.contains(target)) setMenu(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      (lang ? langButton : menuButton).current?.focus();
      setLang(false);
      setMenu(false);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [menu, lang]);

  return (
    <header className={`header${scrolled ? " scrolled" : ""}`} id="atas" ref={root}>
      <div className="header-in">
        <a className="logo" href="#atas" aria-label="Sebenarnya.my, laman utama">
          <img src={asset("img/logo.png")} alt="" width={141} height={17} />
        </a>
        <nav className={`nav${menu ? " open" : ""}`} id="nav" aria-label="Utama" onClick={() => setMenu(false)}>
          <a href="#atas" aria-current="page">Utama</a>
          <a href="#berita">Artikel</a>
          <a href="#tentang">Tentang Kami</a>
          <a className="nav-report" href="#salur">Salur Kepada Kami</a>
        </nav>
        <div className="actions">
          <div className="lang">
            <button ref={langButton} className="lang-btn" type="button" aria-expanded={lang} aria-controls="lang-menu" aria-label="Bahasa: BM" onClick={() => setLang(!lang)}>
              BM <Icon name="chevron-down" />
            </button>
            <ul className="lang-menu" id="lang-menu" hidden={!lang}>
              <li>
                <button type="button" aria-current="true" onClick={() => { setLang(false); langButton.current?.focus(); }}>Bahasa Melayu</button>
              </li>
              <li><button type="button" disabled>English</button></li>
            </ul>
          </div>
          <a className="btn btn-filled btn-sm" href="#salur">Salur Kepada Kami</a>
          <button ref={menuButton} className="menu-btn" type="button" aria-expanded={menu} aria-controls="nav" aria-label="Menu" onClick={() => setMenu(!menu)}>
            <i /><i />
          </button>
        </div>
      </div>
    </header>
  );
}
