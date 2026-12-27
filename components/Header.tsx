"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent as ReactMouseEvent } from "react";
import { flushSync } from "react-dom";
import { ArrowRight, Search, X } from "lucide-react";
import { asset, page } from "@/lib/asset";
import ShareButton from "./article/ShareButton";
import { Icon } from "./Icon";

type Page = "home" | "article" | "about";

const links: { id: Page; label: string; href: string; children?: { label: string; href: string }[] }[] = [
  { id: "home", label: "Utama", href: "/#atas" },
  { id: "article", label: "Artikel", href: "/article/" },
  {
    id: "about",
    label: "Tentang Kami",
    href: "/about-us/",
    children: [
      { label: "Berita dan Galeri", href: "/about-us/#berita-galeri" },
      { label: "Logo", href: "/about-us/#logo" },
    ],
  },
];

/** Order in which the menu's parts rise in. */
const nth = (d: number) => ({ "--d": d }) as CSSProperties;

/** `share`: title of the article being read. The header then has the search button and stays on screen, and
    once the title has scrolled away it shows how far the reader is and a share button. On phones and tablets
    that takes the place of BM; on desktop only the title, search and share are left, and scrolling up brings
    the full header back. */
export function Header({ current, share }: { current?: Page; share?: string }) {
  const [menu, setMenu] = useState(false);
  const [lang, setLang] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progress = useRef<HTMLSpanElement>(null);
  const [search, setSearch] = useState(false);
  const searchButton = useRef<HTMLButtonElement>(null);
  const searchForm = useRef<HTMLFormElement>(null);
  const query = useRef("");
  const menuButton = useRef<HTMLButtonElement>(null);
  const langButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!lang) return;
    const onClick = (e: MouseEvent) => !(e.target as Element).closest(".lang") && setLang(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setLang(false);
      langButton.current?.focus();
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [lang]);

  useEffect(() => {
    const title = document.querySelector(".post-title");
    const body = document.querySelector(".post-body");
    if (!share || !title || !body) return;
    const wide = window.matchMedia("(min-width: 900px)");
    let last = window.scrollY;
    let up = false;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) > 4) {
        up = y < last;
        last = y;
      }
      const past = title.getBoundingClientRect().bottom < 64 && !(up && wide.matches);
      setScrolled(past);
      if (past) setLang(false);
      const end = body.getBoundingClientRect().bottom + window.scrollY - window.innerHeight;
      const read = end > 0 ? Math.min(window.scrollY / end, 1) : 1;
      if (progress.current) progress.current.style.transform = `scaleX(${read})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [share]);

  // The open menu is modal: the page behind it neither scrolls nor takes focus.
  useEffect(() => {
    if (!menu) return;
    const page = document.documentElement;
    const behind = document.querySelectorAll<HTMLElement>("main, .footer, .skip");
    const opener = menuButton.current;
    const wide = window.matchMedia("(min-width: 900px)");
    const close = () => setMenu(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    page.style.overflow = "hidden";
    behind.forEach((el) => { el.inert = true; });
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      page.style.overflow = "";
      behind.forEach((el) => { el.inert = false; });
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
      opener?.focus({ preventScroll: true });
    };
  }, [menu]);

  const dismissSearch = () => {
    query.current = "";
    flushSync(() => setSearch(false));
    searchButton.current?.focus();
  };

  // The icon turns into a field in place. The X and Escape clear and close it; a click elsewhere only closes it
  useEffect(() => {
    if (!search) return;
    searchForm.current?.querySelector("input")?.focus();
    const onClick = (e: MouseEvent) => {
      const el = e.target as Element;
      if (el.isConnected && !searchForm.current?.contains(el)) setSearch(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && dismissSearch();
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [search]);

  const onMenuClick = (e: ReactMouseEvent) => (e.target as Element).closest("a") && setMenu(false);

  return (
    <header className="header" id="atas" data-menu-open={menu || undefined} data-search-open={search || undefined} data-share={share ? "" : undefined} data-scrolled={scrolled || undefined}>
      <div className="header-in">
        <button ref={menuButton} className="menu-btn" type="button" aria-expanded={menu} aria-controls="menu" aria-label="Menu" onClick={() => setMenu(!menu)}>
          {menu ? (
            <X size={24} strokeWidth={2} aria-hidden="true" />
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18" /></svg>
          )}
        </button>
        <a className="logo" onClick={onMenuClick} href={page("/#atas")} aria-label="Sebenarnya.my, laman utama">
          <img src={asset("img/logo.png")} alt="" width={141} height={17} />
        </a>
        {share && <p className="header-title" aria-hidden="true">{share}</p>}
        <nav className="nav" aria-label="Utama">
          {links.map((l) => (
            <a key={l.id} href={page(l.href)} aria-current={current === l.id ? "page" : undefined}>{l.label}</a>
          ))}
        </nav>
        <div className="actions">
          {/* Only on article pages; everywhere else the button is left out */}
          {share && (search ? (
            <form
              ref={searchForm}
              className="header-search"
              role="search"
              action={page("/article/")}
              onSubmit={(e) => {
                if (query.current.trim()) return;
                e.preventDefault();
                e.currentTarget.querySelector("input")?.focus();
              }}
            >
              <div className="header-field">
                <button type="submit" aria-label="Cari"><Search size={16} strokeWidth={1.75} aria-hidden="true" /></button>
                <input
                  name="q"
                  type="text"
                  autoComplete="off"
                  enterKeyHint="search"
                  aria-label="Cari tajuk atau dakwaan"
                  placeholder="Cari tajuk atau dakwaan"
                  defaultValue={query.current}
                  onChange={(e) => { query.current = e.target.value; }}
                />
              </div>
              <button className="search-btn" type="button" aria-label="Tutup carian" onClick={dismissSearch}>
                <X size={24} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </form>
          ) : (
            <button ref={searchButton} className="search-btn" type="button" aria-label="Cari" onClick={() => { setMenu(false); setSearch(true); }}>
              <Search size={24} strokeWidth={1.5} aria-hidden="true" />
            </button>
          ))}
          {share && scrolled && !menu && <ShareButton title={share} bar />}
          <div className="lang lang-switch">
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
          <a className="btn btn-filled btn-sm" href={page("/submit-claim/")}>Salur Kepada Kami</a>
        </div>
      </div>
      {share && <div className="header-progress" aria-hidden="true"><span ref={progress} /></div>}

      {/* Phone and tablet menu: a full screen under the bar, every page in one list */}
      <nav className="menu" id="menu" aria-label="Menu" onClick={onMenuClick}>
        <ul className="menu-links">
          {links.flatMap((l) => [{ ...l, sub: false }, ...(l.children ?? []).map((c) => ({ ...c, id: "", sub: true }))]).map((l, i) => (
            <li key={l.href} className="menu-reveal" style={nth(i)}>
              <a className={l.sub ? "is-sub" : undefined} href={page(l.href)} aria-current={current === l.id ? "page" : undefined}>
                {l.label}
                <ArrowRight size={24} strokeWidth={2} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <a className="btn btn-filled" href={page("/submit-claim/")}>Salur Kepada Kami</a>
      </nav>
    </header>
  );
}
