"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { keywords, normalize } from "@/lib/keywords";
import { pick, type Lang } from "@/lib/lang";
import { useLang } from "@/lib/useLang";
import { Icon } from "./Icon";

/** `text` is everything the article can be found by, already normalised. */
export type SearchItem = { title: string; slug: string; text: string };

const popularSearches = {
  ms: ["Bantuan tunai", "RON95", "Hujan lebat"],
  en: ["Cash aid", "RON95", "Heavy rain"],
};

type Option = { text: string; href: string };

const MAX = 3; // rows the panel has room for (--search-room in globals.css)

const matches = (items: SearchItem[], words: string[]) => items.filter((a) => words.every((w) => a.text.includes(w)));
const articleHref = (a: SearchItem) => `/article/${a.slug}/`;
const resultsHref = (query: string) => `/article/?q=${encodeURIComponent(query.trim())}`;

/** Every row is a destination: an article, or the list of results when there are several. */
function optionsFor(items: SearchItem[], query: string, lang: Lang): Option[] {
  const words = keywords(query);
  if (!words.length) {
    return popularSearches[lang].map((text) => {
      const found = matches(items, keywords(text));
      return { text, href: found.length === 1 ? articleHref(found[0]) : resultsHref(text) };
    });
  }
  const inTitle = (a: SearchItem) => words.every((w) => normalize(a.title).includes(w));
  // Title matches first; the sort is stable, so each group stays newest first
  const found = matches(items, words)
    .sort((a, b) => Number(inTitle(b)) - Number(inTitle(a)));
  const all = found.length > MAX;
  return [
    ...found.slice(0, all ? MAX - 1 : MAX).map((a) => ({ text: a.title, href: articleHref(a) })),
    ...(all ? [{ text: pick(lang, `Lihat semua ${found.length} artikel`, `See all ${found.length} articles`), href: resultsHref(query) }] : []),
  ];
}

export function Search({ items }: { items: SearchItem[] }) {
  const { lang, t, href } = useLang();
  const hint = t("Cari tajuk, dakwaan atau agensi", "Search titles, claims or agencies");
  const shortHint = t("Cari dakwaan", "Search claims");
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1); // the row under the pointer or arrow keys; none until then
  const [moved, setMoved] = useState(false);
  const [placeholder, setPlaceholder] = useState(hint);
  const input = useRef<HTMLInputElement>(null);

  // The full hint is cut off on phones; the field's aria-label keeps it
  useEffect(() => {
    const phone = window.matchMedia("(max-width: 640px)");
    const update = () => setPlaceholder(phone.matches ? shortHint : hint);
    update();
    phone.addEventListener("change", update);
    return () => phone.removeEventListener("change", update);
  }, [hint, shortHint]);

  const options = optionsFor(items, query, lang);
  const label = !keywords(query).length
    ? t("Carian popular", "Popular searches")
    : options.length
      ? t("Artikel berkaitan", "Related articles")
      : t("Tiada artikel sepadan. Salurkan kepada kami untuk disemak.", "No matching articles. Send it to us to be checked.");

  const type = (text: string) => {
    setOpen(true);
    setQuery(text);
    setActive(-1);
    setMoved(false);
  };

  const choose = (option?: Option) => {
    if (option) return window.location.assign(href(option.href));
    setOpen(true);
    input.current?.focus();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      type("");
      return setOpen(false);
    }
    if ((e.key !== "ArrowDown" && e.key !== "ArrowUp") || !options.length) return;
    e.preventDefault();
    if (!open) return setOpen(true);
    setMoved(true);
    const down = e.key === "ArrowDown";
    setActive(active < 0 ? (down ? 0 : options.length - 1) : (active + (down ? 1 : -1) + options.length) % options.length);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (moved && options[active]) return choose(options[active]);
    if (!query.trim()) return choose();
    window.location.assign(href(resultsHref(query))); // Enter and "Semak" always open the results
  };

  return (
    <form
      className={`search${open ? " open" : ""}`}
      role="search"
      onSubmit={onSubmit}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <div className="search-box">
        <div className="search-field">
          <Icon name="search-20" size={20} />
          <input
            ref={input}
            type="text"
            role="combobox"
            autoComplete="off"
            aria-expanded={open && options.length > 0}
            aria-controls="q-list"
            aria-autocomplete="list"
            aria-activedescendant={open && options[active] ? `opt-${active}` : undefined}
            aria-label={hint}
            placeholder={placeholder}
            value={query}
            onChange={(e) => type(e.target.value)}
            onKeyDown={onKeyDown}
            onFocus={() => setOpen(true)}
            onClick={() => setOpen(true)}
          />
          <button className="btn btn-filled btn-sm" type="submit">{t("Semak", "Check")}</button>
        </div>
        <div className="search-body" hidden={!open}>
          <p className="search-label" id="q-label" aria-live="polite">{label}</p>
          <ul id="q-list" role="listbox" aria-labelledby="q-label">
            {options.map((option, i) => (
              <li
                key={option.text + option.href}
                id={`opt-${i}`}
                role="option"
                aria-selected={i === active}
                onPointerMove={() => i !== active && setActive(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(option)}
              >
                <Icon name="search" />
                <span>{option.text}</span>
                <Icon name="arrow-right" className="go" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </form>
  );
}
