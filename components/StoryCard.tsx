import { asset } from "@/lib/asset";
import type { Article, Category } from "@/lib/content";
import { Icon } from "./Icon";
import { TodoLink } from "./TodoLink";

export function StoryCard({ article, category, id }: { article: Article; category: Category; id?: string }) {
  return (
    <TodoLink className="card" id={id}>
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
    </TodoLink>
  );
}
