"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent as ReactMouseEvent } from "react";
import { ChevronDown, Search as SearchIcon, X } from "lucide-react";
import { asset, page } from "@/lib/asset";
import { socialLinks } from "@/lib/social-links";
import { Icon } from "./Icon";
import { Search, type SearchItem } from "./Search";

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

export function Header({ current }: { current?: Page }) {
  const [menu, setMenu] = useState(false);
  const [lang, setLang] = useState(false);
  const [sub, setSub] = useState(current === "about");
  const [search, setSearch] = useState(false);
  const [items, setItems] = useState<SearchItem[]>();
  const searchButton = useRef<HTMLButtonElement>(null);
  const searchPanel = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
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
    closeButton.current?.focus({ preventScroll: true });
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

  // The search bar under the header is modal in the same way
  useEffect(() => {
    if (!search || !items) return;
    const behind = document.querySelectorAll<HTMLElement>("main, .footer, .skip");
    const opener = searchButton.current;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSearch(false);
    document.documentElement.style.overflow = "hidden";
    behind.forEach((el) => { el.inert = true; });
    searchPanel.current?.querySelector("input")?.focus({ preventScroll: true });
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      behind.forEach((el) => { el.inert = false; });
      window.removeEventListener("keydown", onKey);
      opener?.focus({ preventScroll: true });
    };
  }, [search, items]);

  // Utama already has a search bar in its hero: go to that one instead of opening a second
  const onSearch = async () => {
    const hero = document.querySelector<HTMLInputElement>(".intro .search input");
    if (hero) return hero.focus();
    setLang(false);
    setSearch(!search);
    if (!items) setItems((await import("@/lib/searchItems")).searchItems);
  };

  const onMenuClick = (e: ReactMouseEvent) => (e.target as Element).closest("a") && setMenu(false);

  return (
    <header className="header" id="atas" data-menu-open={menu || undefined} data-search-open={search || undefined}>
      <div className="header-in">
        <a className="logo" inert={menu} href={page("/#atas")} aria-label="Sebenarnya.my, laman utama">
          <img src={asset("img/logo.png")} alt="" width={141} height={17} />
        </a>
        <nav className="nav" aria-label="Utama">
          {links.map((l) => (
            <a key={l.id} href={page(l.href)} aria-current={current === l.id ? "page" : undefined}>{l.label}</a>
          ))}
        </nav>
        <div className="actions" inert={menu}>
          <button ref={searchButton} className="search-btn" type="button" aria-expanded={search} aria-controls="header-search" aria-label={search ? "Tutup carian" : "Cari"} onClick={onSearch}>
            {search ? <X size={24} strokeWidth={1.5} aria-hidden="true" /> : <SearchIcon size={24} strokeWidth={1.5} aria-hidden="true" />}
          </button>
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
          <a className="btn btn-filled btn-sm" href={page("/submit-claim/")}>Salur Kepada Kami</a>
          <button ref={menuButton} className="menu-btn" type="button" aria-expanded={menu} aria-controls="menu" aria-label="Menu" onClick={() => { setSearch(false); setMenu(true); }}>
            <Icon name="menu" />
          </button>
        </div>
      </div>

      <div className="search-scrim" onClick={() => setSearch(false)} />
      <div className="header-search" id="header-search" ref={searchPanel} hidden={!search}>
        {search && items && <Search items={items} />}
      </div>

      {/* Phone and tablet menu: grows out of the top-right corner over a scrim, then its parts rise in one by one */}
      <div className="menu-scrim" onClick={() => setMenu(false)} />
      <nav className="menu" id="menu" aria-label="Menu" onClick={onMenuClick}>
        <button ref={closeButton} className="menu-close" type="button" aria-label="Tutup menu" onClick={() => setMenu(false)}>
          <X size={16} strokeWidth={1.75} aria-hidden="true" />
        </button>
        <ul className="menu-links">
          {links.map((l, i) => (
            <li key={l.id} className="menu-reveal" style={nth(i)}>
              <div className="menu-row">
                <a href={page(l.href)} aria-current={current === l.id ? "page" : undefined}>{l.label}</a>
                {l.children && (
                  <button type="button" aria-label={`Pautan ${l.label}`} aria-expanded={sub} aria-controls="menu-sub" onClick={() => setSub(!sub)}>
                    <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                )}
              </div>
              {l.children && (
                <ul id="menu-sub" hidden={!sub}>
                  {l.children.map((c) => <li key={c.href}><a href={page(c.href)}>{c.label}</a></li>)}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <div className="menu-claim menu-reveal" style={nth(links.length)}>
          <p>Terima mesej yang meragukan?<br />Salurkan kepada kami untuk disemak</p>
          <a className="btn btn-filled" href={page("/submit-claim/")}>Salur Kepada Kami</a>
        </div>
        <div className="menu-social menu-reveal" style={nth(links.length + 1)}>
          <p>Media sosial kami</p>
          <ul>
            {socialLinks.map((s) => <li key={s.id}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}
          </ul>
        </div>
      </nav>
    </header>
  );
}
