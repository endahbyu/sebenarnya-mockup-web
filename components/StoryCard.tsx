"use client";

import { asset } from "@/lib/asset";
import type { Article, Category } from "@/lib/content";
import { useLang } from "@/lib/useLang";
import { Icon } from "./Icon";

export function StoryCard({ article, category }: { article: Article; category: Category }) {
  const { href } = useLang();
  return (
    <a className="card" href={href(`/article/${article.slug}/`)}>
      <div className="card-m">
        <img src={asset(`img/${article.id}.jpg`)} alt="" loading="lazy" />
        <span className="card-a"><img src={asset(`agency/${article.logo}.png`)} alt={article.agency} /></span>
      </div>
      <div className="card-b">
        <div className="card-meta">
          <span className={`verdict verdict-${category.id}`}><Icon name={`dot-${category.id}`} size={8} />{category.label}</span>
          <span>{article.date}</span>
        </div>
        <h3>{article.title}</h3>
      </div>
    </a>
  );
}
