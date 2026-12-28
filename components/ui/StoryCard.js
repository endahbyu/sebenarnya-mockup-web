import Verdict from './Verdict';

/**
 * StoryCard — one fact-check story, in the three shapes the site uses. The title link stretches
 * over the whole story, so the story is one target; the ring shows on the story, not the link.
 *   variant: card (default) · an open card, photo on top (Artikel grid, "terkait")
 *            lead · large 3:2 photo, title in heading size, a 3-line summary (Utama's newest check)
 *            row  · a small thumbnail beside title, then verdict and date (under an article)
 *            result · one search result: photo, then verdict and date, title and agency; phones leave the photo out
 *   href · title · image: <img> props ({ src, srcSet, sizes, width, height }) · alt
 *   verdict: { type, label } · date (ISO) · dateLabel ("29 Okt 2026") · source ("KPM", shown before the date)
 *   summary (lead only) · mediaExtra: a node over the photo (e.g. the agency avatar)
 *   agency (result only): full agency name under the title · copyLink: a <CopyLink> after the date (not in row)
 *   headingLevel: 3 (default) · linkAs: the link component (e.g. next/link), default <a>
 * Titles show in full, however many lines they take.
 */
export default function StoryCard({
  variant = 'card', href, title, image, alt = '', verdict, date, dateLabel, source, summary, agency, copyLink, mediaExtra,
  headingLevel = 3, linkAs: LinkTag = 'a', className = '',
}) {
  const Heading = `h${headingLevel}`;
  const row = variant === 'row';
  const meta = (
    <p className="ui-story__meta">
      {verdict && <Verdict type={verdict.type} variant={row ? 'plain' : 'tint'} label={verdict.label} />}
      <span>
        {source && <>{source}, </>}
        {date ? <time dateTime={date}>{dateLabel ?? date}</time> : dateLabel}
      </span>
      {!row && copyLink}
    </p>
  );
  return (
    <article className={`ui-story ui-story--${variant} ${className}`.trim()}>
      <div className="ui-story__media">
        {image && <img {...image} alt={row ? '' : alt} loading="lazy" />}
        {mediaExtra}
      </div>
      <div className="ui-story__body">
        {!row && meta}
        <Heading className="ui-story__title">
          <LinkTag href={href} className="ui-story__link">{title}</LinkTag>
        </Heading>
        {row && meta}
        {agency && variant === 'result' && <p className="ui-story__agency">{agency}</p>}
        {summary && variant === 'lead' && <p className="ui-story__summary">{summary}</p>}
      </div>
    </article>
  );
}
