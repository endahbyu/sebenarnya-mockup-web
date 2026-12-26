"use client";

import { useEffect, useRef, useState } from "react";
import { page } from "@/lib/asset";
import { ROW_LENGTH, type Category } from "@/lib/content";
import { Icon } from "./Icon";
import { StoryCard } from "./StoryCard";

/**
 * One verdict's cards in a sideways strip. Utama repeats short categories to fill the row;
 * under an article (`related`) each card shows once and the arrows go when everything fits.
 */
export function ArticleRow({ category, related = false }: { category: Category; related?: boolean }) {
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
        <div className="row-btns" hidden={fits}>
          <button className="page-btn" type="button" aria-label={`${name}: sebelumnya`} onClick={() => step(-1)}><Icon name="chevron-left" /></button>
          <button className="page-btn" type="button" aria-label={`${name}: seterusnya`} onClick={() => step(1)}><Icon name="chevron-right" /></button>
        </div>
      </div>
      <div className="scroller" ref={scroller}>
        {Array.from({ length: count }, (_, i) => {
          const article = articles[i % articles.length];
          return <StoryCard key={i} article={article} category={category} />;
        })}
      </div>
      <div className="row-more">
        <a className="btn btn-secondary" href={page(`/article/?jenis=${id}`)} aria-label={`Lihat lagi ${name.toLowerCase()}`}>
          Lihat lagi <Icon name="arrow-right-secondary" />
        </a>
      </div>
    </section>
  );
}
