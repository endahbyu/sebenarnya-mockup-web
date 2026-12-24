"use client";

import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { categories, popularSearches } from "@/lib/content";
import { Icon } from "./Icon";

type Option = { text: string; article?: string };

const articles = categories.flatMap((c) => c.articles);

const wordsIn = (text: string) => text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];

function optionsFor(words: string[]): Option[] {
  if (!words.length) return popularSearches.map((text) => ({ text }));
  return articles
    .filter((a) => words.every((w) => a.title.toLowerCase().includes(w)))
    .slice(0, 4)
    .map((a) => ({ text: a.title, article: a.id }));
}

function showArticle(id: string) {
  const card = document.getElementById(`a-${id}`);
  const row = card?.parentElement;
  if (!card || !row) return;
  row.scrollTo({ left: card.offsetLeft - (row.firstElementChild as HTMLElement).offsetLeft });
  card.closest(".row")?.scrollIntoView();
  card.focus({ preventScroll: true });
}

export function Search() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [moved, setMoved] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const words = wordsIn(query);
  const options = optionsFor(words);
  const label = !words.length
    ? "Carian popular"
    : options.length
      ? "Artikel berkaitan"
      : "Tiada artikel sepadan. Salurkan kepada kami untuk disemak.";

  const type = (text: string) => {
    setOpen(true);
    setQuery(text);
    setActive(0);
    setMoved(false);
  };

  const choose = (option?: Option) => {
    if (option?.article) {
      setOpen(false);
      return showArticle(option.article);
    }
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
          <Icon name="search-20" size={20} />
          <input
            ref={input}
            type="text"
            role="combobox"
            autoComplete="off"
            aria-expanded={open && options.length > 0}
            aria-controls="q-list"
            aria-autocomplete="list"
            aria-activedescendant={open && options.length ? `opt-${active}` : undefined}
            aria-label="Semak pautan, mesej atau dakwaan"
            placeholder="Tampal pautan, mesej atau dakwaan untuk disemak"
            value={query}
            onChange={(e) => type(e.target.value)}
            onKeyDown={onKeyDown}
            onFocus={() => setOpen(true)}
            onClick={() => setOpen(true)}
          />
          <button className="btn btn-filled" type="submit">Semak</button>
        </div>
        <div className="search-body" hidden={!open}>
          <p className="search-label" id="q-label" aria-live="polite">{label}</p>
          <ul id="q-list" role="listbox" aria-labelledby="q-label">
            {options.map((option, i) => (
              <li
                key={option.article ?? option.text}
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
