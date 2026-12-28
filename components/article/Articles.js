'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { Button, Chip, IconButton, Input, Pagination, Select } from '@/components/ui';
import { articlesFor, statusFor } from '@/lib/articles';
import { keywords, normalize } from '@/lib/keywords';
import { matchesQuery } from '@/lib/searchArticles';
import { useLang } from '@/lib/useLang';
import ArticleCard from './ArticleCard';
import { scrollPage } from '@/components/SmoothScroll';

// Cards per page: four rows of three (Figma 212-10922)
const PAGE_SIZE = 12;

// Reduced motion: scroll jumps instead of gliding
const smoothOrInstant = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth');

const DATE_OPTIONS = [
  { id: 'all', label: ['Semua tarikh', 'All dates'] },
  { id: '7', label: ['7 hari lepas', 'Last 7 days'] },
  { id: '30', label: ['30 hari lepas', 'Last 30 days'] },
  { id: '90', label: ['3 bulan lepas', 'Last 3 months'] },
  { id: 'year', label: ['Tahun ini', 'This year'] },
  { id: 'custom', label: ['Pilih tarikh', 'Choose dates'] },
];

// Category chips: the four verdicts
const CHIP_IDS = ['palsu', 'penjelasan', 'waspada', 'makluman'];

const pad = (n) => String(n).padStart(2, '0');

// Local date as YYYY-MM-DD, so dates can be compared as plain strings
const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

// Earliest/latest date (YYYY-MM-DD) allowed by the date filter
function dateBounds(range, from, to) {
  const today = new Date();
  if (range === 'custom') return { min: from, max: to };
  if (range === 'year') return { min: `${today.getFullYear()}-01-01` };
  if (range === 'all') return {};
  const start = new Date(today);
  start.setDate(today.getDate() - (Number(range) - 1));
  return { min: toISO(start) };
}

function filterArticles(lang, query, category, range, from, to) {
  const { min, max } = dateBounds(range, from, to);
  const words = keywords(query);
  const has = (text) => words.every((w) => normalize(text).includes(w));
  // 2: in the title, 1: in the text, 0: only in the photo description, agency or category
  const rank = (a) => (has(a.title) ? 2 : has(`${a.title} ${a.lead}`) ? 1 : 0);
  return articlesFor(lang)
    .filter((a) => matchesQuery(a, query, lang))
    .filter((a) => category === 'all' || a.status === category || a.categories.includes(category))
    .filter((a) => (!min || a.date >= min) && (!max || a.date <= max))
    // best match first, then newest first
    .sort((a, b) => rank(b) - rank(a) || b.date.localeCompare(a.date));
}

/**
 * Artikel page.
 * Hero: title on the left, lead on the right.
 * Filters: category chips on the left; date range and search on the right.
 * Search results (?q=, or Enter in the search field): the search box on top, then a list, best match first.
 * Results: a 3-column card grid, 12 per page, with pagination under it.
 */
export default function Articles() {
  const { lang, t, href } = useLang();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [range, setRange] = useState('all');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [page, setPage] = useState(1);
  const [searching, setSearching] = useState(false);
  const [ready, setReady] = useState(false); // URL state (?q=, ?page=) has been read
  const gridRef = useRef(null);

  // Category row scrolling: which arrows can be used
  const barRef = useRef(null);
  const [scroll, setScroll] = useState({ overflow: false, prev: false, next: false });

  const updateScroll = () => {
    const bar = barRef.current;
    if (!bar) return;
    const max = bar.scrollWidth - bar.clientWidth;
    setScroll({ overflow: max > 1, prev: bar.scrollLeft > 1, next: bar.scrollLeft < max - 1 });
  };

  const scrollBar = (dir) => {
    const bar = barRef.current;
    bar.scrollBy({ left: dir * bar.clientWidth * 0.7, behavior: smoothOrInstant() });
  };

  useEffect(() => {
    updateScroll();
    const observer = new ResizeObserver(updateScroll);
    observer.observe(barRef.current);
    return () => observer.disconnect();
  }, [searching]);

  // Keyword from the hero search (/article?q=...) and the page (?page=2), so a page can be shared or reloaded
  const restored = useRef(false);
  const lastFilters = useRef(JSON.stringify(['', 'all', 'all', '', '']));
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q');
    if (q) { setQuery(q); setSearching(true); }
    const n = parseInt(params.get('page'), 10);
    if (n > 1) setPage(n);
    // ?jenis=palsu from Utama's "Lihat lagi": open with that kind of check selected
    const jenis = params.get('jenis');
    const kind = jenis && CHIP_IDS.includes(jenis) ? jenis : 'all';
    if (kind !== 'all') setCategory(kind);
    lastFilters.current = JSON.stringify([q || '', kind, 'all', '', '']); // the ?q= / ?jenis= just restored is not a new filter
    restored.current = true;
    setReady(true);
  }, []);

  // Keep ?q= in the URL in sync, so the results can be shared or reloaded
  const changeQuery = (value) => {
    setQuery(value);
    const url = new URL(window.location.href);
    if (value.trim()) url.searchParams.set('q', value.trim());
    else url.searchParams.delete('q');
    window.history.replaceState(null, '', url);
  };

  const list = filterArticles(lang, query, category, range, from, to);
  const pageCount = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const shown = list.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  // Any filter change starts again from page 1 (compared by value, so restoring ?q= on load keeps ?page=)
  const filters = JSON.stringify([query, category, range, from, to]);
  useEffect(() => {
    if (!ready || filters === lastFilters.current) return;
    lastFilters.current = filters;
    setPage(1);
  }, [filters, ready]);

  // Keep ?page= in the URL in sync (page 1 has none)
  useEffect(() => {
    if (!restored.current) return;
    const url = new URL(window.location.href);
    if (current > 1) url.searchParams.set('page', String(current));
    else url.searchParams.delete('page');
    window.history.replaceState(null, '', url);
  }, [current]);

  // New page: bring the top of the grid back under the header
  const goTo = (n) => {
    setPage(n);
    const grid = gridRef.current;
    if (!grid) return;
    const head = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sticky-top')) || 0;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollPage(grid.getBoundingClientRect().top + window.scrollY - head - 24, { immediate: reduce });
  };
  const chips = CHIP_IDS.map((id) => ({ id, label: statusFor(lang)[id].label }));

  const resetFilters = () => {
    setCategory('all');
    setRange('all');
    setFrom('');
    setTo('');
  };

  const reset = () => {
    changeQuery('');
    resetFilters();
  };

  // Out of the results, back to the page with every article
  const showAll = () => {
    reset();
    setSearching(false);
    scrollPage(0, { immediate: true });
  };

  // Enter in the page's own search field opens the results, like every other search field
  const searchRef = useRef(null);
  const openResults = (e) => {
    if (e.key !== 'Enter' || !query.trim()) return;
    setSearching(true);
    requestAnimationFrame(() => searchRef.current?.querySelector('input').focus());
  };

  const term = query.trim();
  if (searching) {
    const filtered = category !== 'all' || range !== 'all';
    const others = filtered ? filterArticles(lang, query, 'all', 'all', '', '').length : 0; // found, but hidden by the filters
    return (
      <section className={`articles articles--search${list.length ? '' : ' is-empty'}`}>
        <div className="articles-search" ref={searchRef}>
          <Input
            size="lg"
            type="search"
            icon={Search}
            aria-label={t('Cari artikel', 'Search articles')}
            placeholder={t('Cari tajuk, dakwaan atau agensi', 'Search titles, claims or agencies')}
            autoComplete="off"
            enterKeyHint="search"
            value={query}
            onChange={(e) => changeQuery(e.target.value)}
          />
          {query && <IconButton icon={X} variant="ghost" label={t('Padam carian', 'Clear search')} className="articles-search__clear" onClick={(e) => { changeQuery(''); searchRef.current.querySelector('input').focus(); }} />}
        </div>
        <div className="articles-toolbar">
          {/* Category chips: one line, scrolls sideways with the arrows when it overflows */}
          <div className={`articles-chips${scroll.overflow ? ' has-overflow' : ''}`}>
            <IconButton
              icon={ChevronLeft}
              label={t('Kategori sebelumnya', 'Previous category')}
              className="articles-chips__arrow"
              disabled={!scroll.prev}
              onClick={() => scrollBar(-1)}
            />

            <div
              className={`articles-chips__bar${scroll.prev ? ' fade-start' : ''}${scroll.next ? ' fade-end' : ''}`}
              ref={barRef}
              role="toolbar"
              aria-label={t('Tapis mengikut kategori', 'Filter by category')}
              onScroll={updateScroll}
            >
              {[{ id: 'all', label: t('Semua', 'All') }, ...chips].map((c) => (
                <Chip
                  key={c.id}
                  pressed={category === c.id}
                  onClick={(e) => {
                    setCategory(c.id);
                    e.currentTarget.scrollIntoView({ behavior: smoothOrInstant(), block: 'nearest', inline: 'nearest' });
                  }}
                >
                  {c.label}
                </Chip>
              ))}
            </div>

            <IconButton
              icon={ChevronRight}
              label={t('Kategori seterusnya', 'Next category')}
              className="articles-chips__arrow"
              disabled={!scroll.next}
              onClick={() => scrollBar(1)}
            />
          </div>

            <Select pill aria-label={t('Tapis mengikut tarikh', 'Filter by date')} value={range} onChange={(e) => setRange(e.target.value)} className="articles-select">
              {DATE_OPTIONS.map((o) => (
                <option key={o.id} value={o.id}>{t(...o.label)}</option>
              ))}
            </Select>

        </div>
        {range === 'custom' && (
          <div className="articles-range">
            <label className="ui-field">
              <span className="ui-label">{t('Dari', 'From')}</span>
              <Input type="date" value={from} max={to || undefined} onChange={(e) => setFrom(e.target.value)} />
            </label>
            <label className="ui-field">
              <span className="ui-label">{t('Hingga', 'To')}</span>
              <Input type="date" value={to} min={from || undefined} onChange={(e) => setTo(e.target.value)} />
            </label>
          </div>
        )}

        {list.length > 0 && (
          <h1 className="articles-count" aria-live="polite">
            {t(`${list.length} artikel`, `${list.length} ${list.length === 1 ? 'article' : 'articles'}`)}{term && t(` untuk “${term}”`, ` for “${term}”`)}
          </h1>
        )}
        {list.length > 0 ? (
          <div ref={gridRef}>
            <ul className="articles-list">
              {shown.map((a) => <li key={a.slug}><ArticleCard article={a} variant="result" headingLevel={2} /></li>)}
            </ul>
            <Pagination page={current} pageCount={pageCount} onPageChange={goTo} label={t('Halaman artikel', 'Article pages')} className="articles-pagination" />
          </div>
        ) : (
          <div className="articles-empty" role="status">
            <h1>{term ? t(`Tiada artikel untuk “${term}”`, `No articles for “${term}”`) : t('Tiada artikel untuk tapisan ini', 'No articles for these filters')}</h1>
            <p>{others > 0
              ? t(`Ada ${others} artikel tanpa tapisan.`, others === 1 ? 'There is 1 article without the filters.' : `There are ${others} articles without the filters.`)
              : t('Kami belum ada semakan untuk dakwaan ini. Salurkan kepada kami untuk disemak.', 'We have no check for this claim yet. Send it to us to be checked.')}</p>
            <div className="articles-empty__actions">
              <Button href={href('/submit-claim/')} data-message={term}>{t('Salur Kepada Kami', 'Report a Claim')}</Button>
              <Button variant="outline" onClick={others > 0 ? resetFilters : showAll}>{others > 0 ? t('Set semula tapisan', 'Reset filters') : t('Lihat semua artikel', 'See all articles')}</Button>
            </div>
          </div>
        )}
      </section>
    );
  }

  return (
    <section className="articles">
      <header className="articles-hero">
        <h1 className="articles-hero__title">
          <span>{t('Setiap dakwaan tular,', 'Every viral claim')}</span> <span>{t('ada jawapannya.', 'has an answer.')}</span>
        </h1>
        <p className="articles-hero__lead">
          {t(
            'Telusuri semua semakan yang disahkan bersama agensi kerajaan. Tapis mengikut kategori atau tarikh, kemudian baca penjelasan penuh sebelum anda mempercayai atau menghantar sesuatu.',
            'Browse every check verified with government agencies. Filter by category or date, then read the full explanation before you believe or forward anything.',
          )}
        </p>
      </header>

      <p className="ui-sr-only" aria-live="polite">{t(`${list.length} artikel`, `${list.length} ${list.length === 1 ? 'article' : 'articles'}`)}</p>

      <div className="articles-filters">
        <div className="articles-toolbar">
          {/* Category chips: one line, scrolls sideways with the arrows when it overflows */}
          <div className={`articles-chips${scroll.overflow ? ' has-overflow' : ''}`}>
            <IconButton
              icon={ChevronLeft}
              label={t('Kategori sebelumnya', 'Previous category')}
              className="articles-chips__arrow"
              disabled={!scroll.prev}
              onClick={() => scrollBar(-1)}
            />

            <div
              className={`articles-chips__bar${scroll.prev ? ' fade-start' : ''}${scroll.next ? ' fade-end' : ''}`}
              ref={barRef}
              role="toolbar"
              aria-label={t('Tapis mengikut kategori', 'Filter by category')}
              onScroll={updateScroll}
            >
              {[{ id: 'all', label: t('Semua', 'All') }, ...chips].map((c) => (
                <Chip
                  key={c.id}
                  pressed={category === c.id}
                  onClick={(e) => {
                    setCategory(c.id);
                    e.currentTarget.scrollIntoView({ behavior: smoothOrInstant(), block: 'nearest', inline: 'nearest' });
                  }}
                >
                  {c.label}
                </Chip>
              ))}
            </div>

            <IconButton
              icon={ChevronRight}
              label={t('Kategori seterusnya', 'Next category')}
              className="articles-chips__arrow"
              disabled={!scroll.next}
              onClick={() => scrollBar(1)}
            />
          </div>

          <div className="articles-toolbar__side">
            <Select pill aria-label={t('Tapis mengikut tarikh', 'Filter by date')} value={range} onChange={(e) => setRange(e.target.value)} className="articles-select">
              {DATE_OPTIONS.map((o) => (
                <option key={o.id} value={o.id}>{t(...o.label)}</option>
              ))}
            </Select>

            <Input
              type="search"
              icon={Search}
              aria-label={t('Cari artikel', 'Search articles')}
              placeholder={t('Contoh: bantuan tunai WhatsApp', 'Example: WhatsApp cash aid')}
              autoComplete="off"
              enterKeyHint="search"
              value={query}
              onChange={(e) => changeQuery(e.target.value)}
              onKeyDown={openResults}
            />
          </div>
        </div>

        {range === 'custom' && (
          <div className="articles-range">
            <label className="ui-field">
              <span className="ui-label">{t('Dari', 'From')}</span>
              <Input type="date" value={from} max={to || undefined} onChange={(e) => setFrom(e.target.value)} />
            </label>
            <label className="ui-field">
              <span className="ui-label">{t('Hingga', 'To')}</span>
              <Input type="date" value={to} min={from || undefined} onChange={(e) => setTo(e.target.value)} />
            </label>
          </div>
        )}

      </div>

      {/* Results */}
      {list.length > 0 ? (
        <div className="articles-results" ref={gridRef}>
          {/* Keyed by page so a new page's cards enter together (a short staggered rise) */}
          <ul className="articles-grid" key={`${current}-${category}-${range}`}>
            {shown.map((a, i) => (
              <li key={a.slug} style={{ '--i': i }}>
                <ArticleCard article={a} />
              </li>
            ))}
          </ul>
          <Pagination page={current} pageCount={pageCount} onPageChange={goTo} label={t('Halaman artikel', 'Article pages')} className="articles-pagination" />
        </div>
      ) : (
        <div className="articles-empty" role="status">
          <p>
            {query.trim()
              ? t(
                  `Tiada artikel dijumpai untuk “${query.trim()}”. Cuba kata kunci lain atau ubah tapisan.`,
                  `No articles found for “${query.trim()}”. Try another keyword or change the filters.`,
                )
              : t('Tiada artikel untuk tapisan ini.', 'No articles for this filter.')}
          </p>
          <Button variant="outline" onClick={reset}>{t('Set semula tapisan', 'Reset filters')}</Button>
        </div>
      )}
    </section>
  );
}

