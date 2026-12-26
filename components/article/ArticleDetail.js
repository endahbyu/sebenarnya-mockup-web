import ShareButton from './ShareButton';
import { agencyParts } from '@/lib/articles';
import { articleStatus } from '@/lib/article-content';
import { Breadcrumb, Verdict } from '@/components/ui';
import { img } from '@/lib/img';

/**
 * Article detail, in blog.google's order: breadcrumb, verdict, title, a ruled row with source and
 * share, wide image, then the reading column.
 */
export default function ArticleDetail({ article }) {
  const { short, full } = agencyParts(article.agency.name);

  return (
    <article className="post-page">
      <header className="post-head">
        <Breadcrumb
          className="post-crumbs"
          items={[
            { label: 'Utama', href: '/' },
            { label: 'Artikel', href: '/article' },
            { label: articleStatus[article.status].label, href: `/article?jenis=${article.status}` },
          ]}
        />

        <div className="post-tags">
          <Verdict type={article.status} />
        </div>

        <h1 className="post-title">{article.title}</h1>

        <div className="post-meta">
          <p className="post-source">
            <span>Sumber</span> Penjelasan rasmi daripada {full === short ? full : `${full} (${short})`}.
          </p>
          <ShareButton title={article.title} />
        </div>
      </header>

      <img className="post-image" {...img(article.image, '(max-width: 1440px) 100vw, 1248px')} alt={article.alt} width="1248" height="620" fetchPriority="high" />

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
