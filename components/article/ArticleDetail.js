import Link from 'next/link';
import ShareButton from './ShareButton';
import { agencyParts, formatDate } from '@/lib/articles';
import { ChevronLeft } from 'lucide-react';
import { Button, Verdict } from '@/components/ui';
import { img } from '@/lib/img';

/**
 * Article detail.
 * Back link, verdict pill, title, subtitle, meta + share, wide image, then the reading column.
 */
export default function ArticleDetail({ article }) {
  const { short, full } = agencyParts(article.agency.name);

  return (
    <article className="post-page">
      <header className="post-head">
        <Button as={Link} href="/article" variant="quiet" size="sm" icon={ChevronLeft} className="post-back">
          Semua artikel
        </Button>

        <div className="post-tags">
          <Verdict type={article.status} />
        </div>

        <h1 className="post-title">{article.title}</h1>
        <p className="post-subtitle">Penjelasan rasmi daripada {full} ({short}).</p>

        <div className="post-meta">
          <span>
            Tular <time dateTime={article.date}>{formatDate(article.date)}</time>, sumber {short}
          </span>
          <ShareButton title={article.title} />
        </div>

        <img className="post-image" {...img(article.image, '(max-width: 1440px) 100vw, 1248px')} alt={article.alt} width="1248" height="620" fetchPriority="high" />
      </header>

      <div className="post-body">
        <p>{article.lead}</p>
        {article.explanation && (
          <>
            <h2>Penjelasan rasmi</h2>
            <p>{article.explanation}</p>
          </>
        )}
        <p>Sentiasa rujuk saluran rasmi {short} untuk perkembangan terkini.</p>
      </div>
    </article>
  );
}
