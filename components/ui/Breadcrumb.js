'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import Icon from './Icon';
import { useLang } from '@/lib/useLang';

/**
 * Breadcrumb — where a page sits, above its title. Every step is a link; the last one, the
 * page's own group, is in ink.
 *   items: [{ label, href }]
 */
export default function Breadcrumb({ items, className = '' }) {
  const { t } = useLang();
  return (
    <nav className={`ui-breadcrumb ${className}`.trim()} aria-label={t('Laluan halaman', 'Breadcrumb')}>
      <ol className="ui-breadcrumb__list">
        {items.map((item, i) => (
          <Fragment key={item.href}>
            {i > 0 && <li className="ui-breadcrumb__sep" aria-hidden="true"><Icon icon={ChevronRight} /></li>}
            <li><Link className="ui-breadcrumb__link" href={item.href}>{item.label}</Link></li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
