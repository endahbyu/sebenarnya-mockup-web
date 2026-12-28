import ShareButton from './ShareButton';
import { agencyParts, formatDate, statusFor } from '@/lib/articles';
import { localise, pick } from '@/lib/lang';
import { Breadcrumb, Verdict } from '@/components/ui';
import { img } from '@/lib/img';

/**
 * Article detail, in blog.google's order: breadcrumb, title, a ruled row
 * with verdict, date, source and share, wide image, then the reading column.
 */
export default function ArticleDetail({ article, lang }) {
  const t = (ms, en) => pick(lang, ms, en);
  const { label } = statusFor(lang)[article.status];
  const { short, full } = agencyParts(article.agency.name);

  return (
    <article className="post-page">
      <header className="post-head">
        <Breadcrumb
          className="post-crumbs"
          items={[
            { label: t('Utama', 'Home'), href: localise(lang, '/') },
            { label: t('Artikel', 'Articles'), href: localise(lang, '/article') },
            { label, href: localise(lang, `/article?jenis=${article.status}`) },
          ]}
        />

        <h1 className="post-title">{article.title}</h1>

        <div className="post-meta">
          <div className="post-source">
            <p className="post-date">
              <Verdict type={article.status} variant="tint" label={label} />
              <span>{t('Tular', 'Viral on')} <time dateTime={article.date}>{formatDate(article.date, lang)}</time></span>
            </p>
            <p>{t('Penjelasan rasmi daripada', 'Official statement:')} {full === short ? full : `${full} (${short})`}.</p>
          </div>
          <ShareButton title={article.title} />
        </div>
      </header>

      <img className="post-image" {...img(article.image, '(max-width: 1440px) 100vw, 1248px')} alt={article.alt} width="1248" height="620" fetchPriority="high" />

      <div className="post-body">
        <p>{article.lead}</p>
        {article.explanation && (
          <>
            <h2>{t('Penjelasan rasmi', 'Official clarification')}</h2>
            <p>{article.explanation}</p>
          </>
        )}
        <p>{t(`Sentiasa rujuk saluran rasmi ${short} untuk perkembangan terkini.`, `Always check the official ${short} channels for the latest updates.`)}</p>
      </div>
    </article>
  );
}
