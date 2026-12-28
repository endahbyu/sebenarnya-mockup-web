"use client";

import { useEffect, useRef, useState } from "react";
import { ROW_LENGTH, type Category } from "@/lib/content";
import { useLang } from "@/lib/useLang";
import { Icon } from "./Icon";
import { StoryCard } from "./StoryCard";

/**
 * One verdict's cards in a sideways strip. Utama repeats short categories to fill the row;
 * under an article (`related`) each card shows once and the arrows go when everything fits.
 */
export function ArticleRow({ category, related = false }: { category: Category; related?: boolean }) {
  const { t, href } = useLang();
  const scroller = useRef<HTMLDivElement>(null);
  const [fits, setFits] = useState(false);
  const { id, name, articles } = category;
  const count = related ? articles.length : ROW_LENGTH;

  useEffect(() => {
    const el = scroller.current!;
    const watch = new ResizeObserver(() => setFits(el.scrollWidth <= el.clientWidth + 1));
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  // Steps one card at a time and wraps around at either end.
  const step = (dir: 1 | -1) => {
    const el = scroller.current!;
    const [a, b] = el.children as unknown as HTMLElement[];
    const max = el.scrollWidth - el.clientWidth;
    const size = b.offsetLeft - a.offsetLeft;
    const atEdge = dir > 0 ? el.scrollLeft >= max - 4 : el.scrollLeft <= 4;
    const left = atEdge ? (dir > 0 ? 0 : max) : el.scrollLeft + dir * size;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left, behavior: calm ? "auto" : "smooth" });
  };

  return (
    <section className={related ? "row related" : "row"} id={`berita-${id}`} aria-labelledby={`h-${id}`}>
      <div className="row-head">
        <h2 id={`h-${id}`}>{name}</h2>
      </div>
      <div className="scroller" ref={scroller}>
        {Array.from({ length: count }, (_, i) => {
          const article = articles[i % articles.length];
          return <StoryCard key={i} article={article} category={category} />;
        })}
      </div>
      <div className="row-more">
        <div className="row-btns" hidden={fits}>
          <button className="page-btn" type="button" aria-label={t(`${name}: sebelumnya`, `${name}: previous`)} onClick={() => step(-1)}><Icon name="chevron-left" /></button>
          <button className="page-btn" type="button" aria-label={t(`${name}: seterusnya`, `${name}: next`)} onClick={() => step(1)}><Icon name="chevron-right" /></button>
        </div>
        <a className="btn btn-secondary" href={href(`/article/?jenis=${id}`)} aria-label={t(`Lihat lagi ${name.toLowerCase()}`, `See more: ${name.toLowerCase()}`)}>
          {t("Lihat lagi", "See more")} <Icon name="arrow-right-secondary" />
        </a>
      </div>
    </section>
  );
}
