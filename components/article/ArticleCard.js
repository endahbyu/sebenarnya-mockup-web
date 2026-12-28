import Link from 'next/link';
import { CopyLink, StoryCard } from '@/components/ui';
import { agencyInitials, articleHref, formatDate, statusFor } from '@/lib/articles';
import { img } from '@/lib/img';
import { page } from '@/lib/asset';
import { localise } from '@/lib/lang';
import { useLang } from '@/lib/useLang';

// Fact-check card used on Artikel and on Utama › Semakan fakta terkini: photo with the agency mark,
// verdict + date, title.

function AgencyAvatar({ agency }) {
  return (
    <span className="agency-avatar" title={agency.name}>
      {agency.image ? (
        <img src={agency.image} alt={agency.name} loading="lazy" />
      ) : (
        <span className="agency-avatar__initials" role="img" aria-label={agency.name}>
          {agency.initials ?? agencyInitials(agency.name)}
        </span>
      )}
    </span>
  );
}

// The library StoryCard (card): the title link covers the whole card. `headingLevel` follows the
// page outline (h3 under a section h2 by default).
export default function ArticleCard({ article, headingLevel = 3, variant = 'card' }) {
  const { lang } = useLang();
  const href = localise(lang, articleHref(article));
  return (
    <StoryCard
      variant={variant}
      agency={article.agency.name}
      href={href}
      linkAs={Link}
      title={article.title}
      image={img(article.image, '(max-width: 600px) 100vw, (max-width: 900px) 50vw, 400px')}
      alt={article.alt}
      verdict={{ type: article.status, label: statusFor(lang)[article.status]?.label }}
      date={article.date}
      dateLabel={formatDate(article.date, lang)}
      copyLink={<CopyLink href={page(`${href}/`)} title={article.title} />}
      mediaExtra={<AgencyAvatar agency={article.agency} />}
      headingLevel={headingLevel}
    />
  );
}
