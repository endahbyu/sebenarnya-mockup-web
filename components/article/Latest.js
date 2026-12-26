import ArticleCard from './ArticleCard';
import { articles, articleStatus } from '@/lib/article-content';

const COUNT = 6; // three rows of two on desktop

const DEFAULT_HEAD = {
  title: 'Semakan fakta terkini',
  lead: 'Setiap jawapan disahkan terus oleh kementerian dan agensi berkaitan.',
};

/**
 * Fact-checks under an article (`status` + `exclude`): the newest ones with the same verdict,
 * headed by `articleStatus[status].related`, as small rows, two across.
 */
export default function Latest({ status, exclude }) {
  const list = articles
    .filter((a) => (!status || a.status === status) && a.slug !== exclude)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, COUNT);
  const head = (status && articleStatus[status]?.related) || DEFAULT_HEAD;
  if (!list.length) return null;

  return (
    <section className="latest-checks latest-related" aria-labelledby="latest-checks-title">
      <div className="latest-checks__head">
        <h2 id="latest-checks-title" className="latest-checks__title">{head.title}</h2>
        <p className="latest-checks__lead">{head.lead}</p>
      </div>
      <ul className="related-grid">
        {list.map((a) => (
          <li key={a.slug}>
            <ArticleCard article={a} variant="row" />
          </li>
        ))}
      </ul>
    </section>
  );
}
