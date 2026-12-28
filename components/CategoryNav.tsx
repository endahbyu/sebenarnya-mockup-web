"use client";

import { useEffect, useRef, useState } from "react";
import type { Category } from "@/lib/content";
import { useLang } from "@/lib/useLang";
import { Icon } from "./Icon";

/** Sticks to the top of the news section; the active chip follows the row on screen. */
export function CategoryNav({ categories }: { categories: Pick<Category, "id" | "name">[] }) {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  const onScreen = useRef(0);
  // Set while a click is scrolling the page, so the chips passed on the way don't light up.
  const target = useRef<number | null>(null);

  useEffect(() => {
    const rows = categories.map((c) => document.getElementById(`berita-${c.id}`)!);
    // A line a third of the way down the screen: the row crossing it is the current one.
    const watch = new IntersectionObserver((entries) => {
      const hit = entries.find((e) => e.isIntersecting);
      if (!hit) return;
      onScreen.current = rows.indexOf(hit.target as HTMLElement);
      if (target.current === null) setActive(onScreen.current);
      if (target.current === onScreen.current) target.current = null;
    }, { rootMargin: "-35% 0px -65% 0px" });
    rows.forEach((row) => watch.observe(row));
    const onScrollEnd = (e: Event) => {
      if (e.target !== document) return;
      target.current = null;
      setActive(onScreen.current);
    };
    document.addEventListener("scrollend", onScrollEnd);
    return () => {
      watch.disconnect();
      document.removeEventListener("scrollend", onScrollEnd);
    };
  }, [categories]);

  useEffect(() => {
    const ul = list.current!;
    const chip = ul.children[active] as HTMLElement;
    ul.scrollTo({ left: chip.offsetLeft - (ul.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  const pick = (i: number) => {
    target.current = i === onScreen.current ? null : i;
    setActive(i);
  };

  const next = () => {
    const i = (active + 1) % categories.length;
    pick(i);
    document.getElementById(`berita-${categories[i].id}`)?.scrollIntoView();
  };

  return (
    <nav className="cats" aria-label={t("Kategori berita", "News categories")}>
      <ul ref={list}>
        {categories.map((c, i) => (
          <li key={c.id}>
            <a href={`#berita-${c.id}`} aria-current={i === active ? "location" : undefined} onClick={() => pick(i)}>{c.name}</a>
          </li>
        ))}
      </ul>
      <button className="cats-next" type="button" aria-label={t("Kategori seterusnya", "Next category")} onClick={next}>
        <Icon name="chevron-right" />
      </button>
    </nav>
  );
}
