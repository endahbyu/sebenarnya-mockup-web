"use client";

import { useRef } from "react";
import { ROW_LENGTH, type Category } from "@/lib/content";
import { Icon } from "./Icon";
import { StoryCard } from "./StoryCard";
import { TodoLink } from "./TodoLink";

export function ArticleRow({ category }: { category: Category }) {
  const scroller = useRef<HTMLDivElement>(null);
  const { id, name, articles } = category;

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
    <section className="row" id={`berita-${id}`} aria-labelledby={`h-${id}`}>
      <div className="row-head">
        <h2 id={`h-${id}`}>{name}</h2>
        <div className="row-btns">
          <button className="page-btn" type="button" aria-label={`${name}: sebelumnya`} onClick={() => step(-1)}><Icon name="chevron-left" /></button>
          <button className="page-btn" type="button" aria-label={`${name}: seterusnya`} onClick={() => step(1)}><Icon name="chevron-right" /></button>
        </div>
      </div>
      <div className="scroller" ref={scroller}>
        {Array.from({ length: ROW_LENGTH }, (_, i) => {
          const article = articles[i % articles.length];
          return <StoryCard key={i} article={article} category={category} id={i < articles.length ? `a-${article.id}` : undefined} />;
        })}
      </div>
      <div className="row-more">
        <TodoLink className="btn btn-secondary" aria-label={`Lihat lagi ${name.toLowerCase()}`}>
          Lihat lagi <Icon name="arrow-right-secondary" />
        </TodoLink>
      </div>
    </section>
  );
}
