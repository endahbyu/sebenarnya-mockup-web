"use client";

import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { page } from "@/lib/asset";
import { popularSearches } from "@/lib/content";
import { keywords, normalize } from "@/lib/keywords";
import { Icon } from "./Icon";

/** `text` is everything the article can be found by, already normalised. */
export type SearchItem = { title: string; slug: string; text: string };

type Option = { text: string; href?: string };

const MAX = 4; // rows the panel has room for (--search-room in globals.css)

function optionsFor(items: SearchItem[], query: string): Option[] {
  const words = keywords(query);
  if (!words.length) return popularSearches.map((text) => ({ text }));
  const inTitle = (a: SearchItem) => words.every((w) => normalize(a.title).includes(w));
  // Title matches first; the sort is stable, so each group stays newest first
  const found = items
    .filter((a) => words.every((w) => a.text.includes(w)))
    .sort((a, b) => Number(inTitle(b)) - Number(inTitle(a)));
  const all = found.length > MAX;
  return [
    ...found.slice(0, all ? MAX - 1 : MAX).map((a) => ({ text: a.title, href: `/article/${a.slug}/` })),
    ...(all ? [{ text: `Lihat semua ${found.length} artikel`, href: `/article/?q=${encodeURIComponent(query.trim())}` }] : []),
  ];
}

export function Search({ items }: { items: SearchItem[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [moved, setMoved] = useState(false);
  const openedAt = useRef(0);
  const input = useRef<HTMLInputElement>(null);

  const options = optionsFor(items, query);
  const label = !keywords(query).length
    ? "Carian popular"
    : options.length
      ? "Artikel berkaitan"
      : "Tiada artikel sepadan. Salurkan kepada kami untuk disemak.";

  // The bar slides up as the panel opens, so the second tap of a double tap would land on a suggestion
  const show = () => {
    if (!open) openedAt.current = performance.now();
    setOpen(true);
  };

  const type = (text: string) => {
    setOpen(true);
    setQuery(text);
    setActive(0);
    setMoved(false);
  };

  const choose = (option?: Option) => {
    if (option?.href) return window.location.assign(page(option.href));
    if (option) type(option.text);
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
    setActive((active + (e.key === "ArrowDown" ? 1 : -1) + options.length) % options.length);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim() && !moved) return choose();
    choose(options[active]);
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
          <Icon name="search-20-inverse" size={20} className="at-rest" />
          <Icon name="search-20" size={20} className="in-use" />
          <input
            ref={input}
            type="text"
            role="combobox"
            autoComplete="off"
            aria-expanded={open && options.length > 0}
            aria-controls="q-list"
            aria-autocomplete="list"
            aria-activedescendant={open && options.length ? `opt-${active}` : undefined}
            aria-label="Cari tajuk, dakwaan atau agensi"
            placeholder="Cari tajuk, dakwaan atau agensi"
            value={query}
            onChange={(e) => type(e.target.value)}
            onKeyDown={onKeyDown}
            onFocus={show}
            onClick={show}
          />
          <button className="btn btn-filled" type="submit">Semak</button>
        </div>
        <div className="search-body" hidden={!open}>
          <p className="search-label" id="q-label" aria-live="polite">{label}</p>
          <ul id="q-list" role="listbox" aria-labelledby="q-label">
            {options.map((option, i) => (
              <li
                key={option.href ?? option.text}
                id={`opt-${i}`}
                role="option"
                aria-selected={i === active}
                onPointerMove={() => i !== active && setActive(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => performance.now() - openedAt.current > 400 && choose(option)}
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
