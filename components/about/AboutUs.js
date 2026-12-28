'use client';

import { useEffect, useRef, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { Badge, Button, Icon, IconButton } from '@/components/ui';
import LogoKit from '@/components/about/LogoKit';
import CountUp from '@/components/about/CountUp';
import { scrollPage } from '@/components/SmoothScroll';
import { withBase } from '@/lib/basePath';
import { PROCESS_STEP_CSS, PROCESS_SVG } from '@/components/about/process-figure/figure';

import { aboutContent, socialLinks } from '@/lib/about-content';
import { img, imgUrl } from '@/lib/img';
import { useLang } from '@/lib/useLang';

const useAbout = () => aboutContent(useLang().lang);

// "275 juta+" → <CountUp 275/> juta+ ; "1,016" keeps its thousands separator
function StatValue({ text }) {
  const m = /^([\d,]+)(.*)$/.exec(text);
  if (!m) return text;
  return (
    <>
      <CountUp value={Number(m[1].replace(/,/g, ''))} sep={m[1].includes(',')} />
      {m[2]}
    </>
  );
}


// Tentang Kami: Hero, Visi dan Misi, Peranan, Bagaimana kami menyemak fakta,
// Berita dan Galeri, Logo
export default function AboutUs() {
  const handoff = useHandoff();
  return (
    <>
      <div className="about-stage">
        <Hero refs={handoff.refs} />
        <HandoffCard handoff={handoff} />
      </div>
      <Intro handoff={handoff} />
      <Roles />
      <Process />
      <NewsGallery />
      <LogoKit headingLevel={2} />
    </>
  );
}

// Hero: photo card, social links on top, the title alone at the bottom (two lines on desktop)
function Hero({ refs }) {
  const { t } = useLang();
  const { aboutHero: hero } = useAbout();
  const links = hero.social.map((id) => socialLinks.find((l) => l.id === id)).filter(Boolean);

  return (
    <section className="about-hero" aria-labelledby="about-hero-title">
      <div className="about-hero-card" ref={refs.hero}>
        <img className="about-hero-bg" {...img(hero.image, '100vw')} alt="" fetchPriority="high" />

        <div className="about-hero-follow" ref={refs.follow}>
          <p>{hero.follow}</p>
          <ul>
            {links.map((l) => (
              <li key={l.id}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" aria-label={t(`${l.label} (tab baharu)`, `${l.label} (new tab)`)}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={l.icon} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="about-hero-aifa">
          <article className="aifa-card aifa-card--media">
            {/* Muted, looping reel (autoplay needs muted + playsInline); the poster shows until it plays
                or if the video can't load. The whole frame opens the reel on Instagram. */}
            <a
              className="aifa-card__media"
              href={hero.aifa.reel}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('Tonton video AIFA di Instagram (tab baharu)', 'Watch the AIFA video on Instagram (new tab)')}
              style={{ backgroundImage: `url(${imgUrl(hero.aifa.poster, 480)})` }} /* reduced motion hides the video and shows this */
            >
              <video src={hero.aifa.video} poster={imgUrl(hero.aifa.poster, 480)} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
            </a>
            <p>{hero.aifa.caption}</p>
          </article>
          <article className="aifa-card aifa-card--info">
            <p className="aifa-card__title">{hero.aifa.title}</p>
            <p>{hero.aifa.text}</p>
          </article>
        </div>

        <div className="about-hero-text" ref={refs.title}>
          <h1 id="about-hero-title">{hero.title}</h1>
        </div>
      </div>
    </section>
  );
}

// Hand-off from the hero to Intro (the reference: "image hand-off"). The hero stays pinned under the
// header while a full-screen photo card rises over it from below; the photo is uncovered from the
// bottom up and the hero's bottom edge (with its title) follows the card. Under the hero sits that
// full-screen photo card (.about-handoff, an empty block in the flow). The photo itself lives on one
// fixed layer with a rounded window cut into it: scrolling only moves the window's edges, from that
// card to the empty middle card of Intro (the landing spot, measured live, so it lands right at any
// width). The photo under the window scales on its own (cover, centred), so the building never
// squeezes. The copy around the landing spot rises in as the photo arrives and tucks away on the way
// back up. Reduced motion or no JS: no hand-off, the photo simply sits in its card.
const smooth = (p) => p * p * (3 - 2 * p);
const lerp = (a, b, t) => a + (b - a) * t;

function useHandoff() {
  const refs = { hero: useRef(null), follow: useRef(null), title: useRef(null), spacer: useRef(null), card: useRef(null), section: useRef(null), slot: useRef(null), layer: useRef(null), img: useRef(null), pill: useRef(null) };
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setOn(true);
  }, []);

  useEffect(() => {
    if (!on) return;
    const { hero, follow, title, spacer, card, section, slot, layer, img, pill } = Object.fromEntries(Object.entries(refs).map(([k, r]) => [k, r.current]));
    if (!spacer || !card || !section || !slot || !layer || !img) return;
    const root = document.documentElement;
    let frame = 0;
    let landed = null;
    const near = new Set();

    const paint = () => {
      frame = requestAnimationFrame(paint);
      const vw = layer.clientWidth;
      const vh = layer.clientHeight;
      const head = parseFloat(getComputedStyle(root).getPropertyValue('--sticky-top')) || 0;
      const s = spacer.getBoundingClientRect();
      const c = card.getBoundingClientRect();
      const t = slot.getBoundingClientRect();
      // p = 0 when the photo card fills the screen under the header; 1 when the landing spot sits
      // in the middle of the screen. Both come from the live layout.
      const toSlot = t.top - s.top;                       // layout distance, spacer top → slot top
      const target = head + Math.max(0, (vh - head - t.height) / 2);
      const p = (head - s.top) / Math.max(1, head + toSlot - target);
      // The photo's full-screen rect, pinned under the header (where the shrink starts)
      const full = { x: c.left, y: head + (c.top - s.top), w: c.width, h: c.height };
      let r;
      let cover = null;
      if (p <= 0) {
        // Reveal: the card rises over the pinned hero. Its window is the card's live rect, but the
        // photo stays put at the full-screen rect, so it is uncovered from the bottom up.
        r = { x: c.left, y: c.top, w: c.width, h: Math.max(0, Math.min(c.bottom, vh) - c.top) };
        cover = full;
      }
      else if (p >= 1) r = { x: t.left, y: t.top, w: t.width, h: t.height };
      else {
        const e = smooth(p);
        const fy = head + (c.top - s.top);              // the card's rect at p = 0 (pinned under the header)
        // Aim at where the spot will be on landing (its column, at `target`), not where it is now:
        // on phones it is still far below, and chasing it would drag the photo off the screen
        r = { x: lerp(c.left, t.left, e), y: lerp(fy, target, e), w: lerp(c.width, t.width, e), h: lerp(c.height, t.height, e) };
      }
      const radius = getComputedStyle(slot).borderTopLeftRadius;
      layer.style.clipPath = `inset(${r.y}px ${vw - r.x - r.w}px ${vh - r.y - r.h}px ${r.x}px round ${radius})`;
      layer.style.visibility = r.y > vh || r.y + r.h < 0 ? 'hidden' : 'visible';
      // Photo: cover the window, centred on it
      const nw = img.naturalWidth || 1;
      const nh = img.naturalHeight || 1;
      const f = cover || r;
      const k = Math.max(f.w / nw, f.h / nh);
      img.style.width = `${nw}px`;
      img.style.height = `${nh}px`;
      img.style.transform = `translate(${f.x + f.w / 2 - (nw * k) / 2}px, ${f.y + f.h / 2 - (nh * k) / 2}px) scale(${k})`;
      if (pill) pill.style.transform = `translate(${f.x + f.w / 2 - pill.offsetWidth / 2}px, ${f.y + f.h / 2 - pill.offsetHeight / 2}px)`;
      // Hero (sticky under the header): its bottom edge follows the rising card, one gutter above it.
      // The title rides that edge up until it meets the social links, then is cut off with the rest.
      if (hero) {
        const hr = hero.getBoundingClientRect();
        const gap = parseFloat(getComputedStyle(hero.parentElement).paddingBottom) || 0; // the hero's own bottom gutter
        const cut = Math.max(0, Math.min(hr.height, hr.bottom - (c.top - gap)));
        hero.style.clipPath = cut > 0 ? `inset(0 0 ${cut}px 0 round ${radius})` : '';
        hero.style.visibility = cut >= hr.height ? 'hidden' : '';
        if (title && follow) {
          const room = Math.max(0, title.offsetTop - (follow.offsetTop + follow.offsetHeight) - follow.offsetHeight / 2);
          title.style.transform = cut > 0 ? `translateY(${-Math.min(cut, room)}px)` : '';
        }
      }
      // Copy waits until the photo has nearly landed
      const now = p > 0.85;
      if (now !== landed) {
        landed = now;
        section.toggleAttribute('data-landed', now);
      }
    };

    // Only run while the hand-off is anywhere near the screen
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? near.add(e.target) : near.delete(e.target)));
      if (near.size && !frame) frame = requestAnimationFrame(paint);
      if (!near.size && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
        layer.style.visibility = 'hidden';
      }
    });
    seen.observe(spacer);
    seen.observe(section);
    if (hero) seen.observe(hero);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [on]); // eslint-disable-line react-hooks/exhaustive-deps

  return { refs, on };
}

// About: label + lead, three cards (Visi, partners photo, Misi), facts in numbers
// The full-screen photo card under the hero (an empty spacer in the flow) and the fixed layer that
// draws the photo through its moving window
function HandoffCard({ handoff: { refs, on } }) {
  const { aboutIntro: intro } = useAbout();
  const photo = withBase(intro.pillImage);
  return (
    <>
      <div className="about-handoff" ref={refs.spacer} data-on={on || undefined} aria-hidden="true">
        <div className="about-handoff__card" ref={refs.card} />
      </div>
      {on && (
        <div className="about-handoff__layer" ref={refs.layer} aria-hidden="true">
          <img ref={refs.img} {...img(photo, '(max-width: 900px) 100vw, 50vw')} alt="" />
          <span ref={refs.pill} className="about-intro__pill">{intro.pill}</span>
        </div>
      )}
    </>
  );
}

function Intro({ handoff: { refs, on } }) {
  const { aboutIntro: intro } = useAbout();
  const photo = withBase(intro.pillImage);

  return (
    <section className="about-intro" ref={refs.section} data-handoff={on || undefined} aria-labelledby="about-intro-title">
      <div className="about-intro__head">
        <h2 className="ui-sr-only" id="about-intro-title">{intro.label}</h2>
        <p className="about-intro__lead">
          <strong>{intro.lead.strong}</strong> {intro.lead.text} <span>{intro.lead.muted}</span>
        </p>
      </div>

      <div className="about-intro__cards">
        <div className="about-intro__card about-intro__card--vision">
          <h3 className="about-intro__card-tag">{intro.vision.tag}</h3>
          <p className="about-intro__card-text">{intro.vision.text}</p>
        </div>

        <div className="about-intro__card about-intro__card--pill" ref={refs.slot} style={{ backgroundImage: `url(${imgUrl(photo, 1200)})` }}>
          <span className="about-intro__pill">{intro.pill}</span>
        </div>

        <div className="about-intro__card about-intro__card--mission">
          <h3 className="about-intro__card-tag">{intro.mission.tag}</h3>
          <p className="about-intro__card-text">{intro.mission.text}</p>
        </div>
      </div>

      <div className="about-intro__facts">
        <h3 className="about-intro__facts-title">{intro.factsTitle}</h3>
        <dl className="about-intro__facts-row">
          {intro.facts.map((f) => (
            <div key={f.label}>
              <dt><StatValue text={f.value} /></dt>
              <dd>{f.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

// Bagaimana kami menyemak fakta: the head, then a pinned panel. On the left an isometric scene
// (tools/process-figure/build.mjs): six objects on one circuit trace, one per stage.
// On the right the six stages; the active one is in ink with its text open. The
// scroll track is six steps long: scrolling through it moves the active stage, the trace draws to
// that object and its motion plays once. A stage scrolls straight to it.
// Everything reads without JS: the first stage is active and all texts are in the DOM.
// The scene is a generated drawing: only its description and the word on the badge change
const PROCESS_SVG_EN = PROCESS_SVG
  .replace(/aria-label="[^"]*"/, 'aria-label="The journey of a report: a member of the public sends a claim by phone, AI screens and assesses it, a government agency checks it, it is stamped as verified, the result is published on the portal, then shared on social media."')
  .replace('>PALSU<', '>FALSE<');

function Process() {
  const { lang, t } = useLang();
  const { aboutProcess: process } = useAbout();
  const trackRef = useRef(null);
  const [step, setStep] = useState(1);
  const n = process.steps.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = track.getBoundingClientRect();
      const travel = Math.max(1, box.height - window.innerHeight);
      const p = Math.min(0.9999, Math.max(0, -box.top / travel));
      setStep(Math.floor(p * n) + 1);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    // loops run only while the panel is on screen
    const seen = new IntersectionObserver(([e]) => track.toggleAttribute('data-inview', e.isIntersecting));
    seen.observe(track);
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [n]);

  const go = (i) => {
    const track = trackRef.current;
    const top = window.scrollY + track.getBoundingClientRect().top;
    const travel = track.offsetHeight - window.innerHeight;
    scrollPage(top + (travel * (i - 0.5)) / n); // Lenis eases it, or jumps under reduced motion
  };

  // Utama links each stage here as #proses-N: open on that stage once the page has laid out
  useEffect(() => {
    const m = window.location.hash.match(/^#proses-(\d)$/);
    const i = m && Number(m[1]);
    if (i >= 1 && i <= n) requestAnimationFrame(() => go(i));
  }, [n]); // eslint-disable-line react-hooks/exhaustive-deps


  return (
    <section className="about-process" id="proses" aria-labelledby="about-process-title">
      <div className="process-scroll" ref={trackRef} style={{ '--steps': n }}>
        {/* Desktop pins the head with the panel so the title stays in view; phones pin the panel only */}
        <div className="process-pin">
          <div className="about-process__head">
            <h2 className="about-title" id="about-process-title">{process.title}</h2>
            <p className="about-process__lead">{process.lead}</p>
          </div>

          <div className="process-panel">
          <figure className="process-figure">
            <style dangerouslySetInnerHTML={{ __html: PROCESS_STEP_CSS }} />
            <div className="process-figure__art pf" data-step={step} dangerouslySetInnerHTML={{ __html: lang === 'en' ? PROCESS_SVG_EN : PROCESS_SVG }} />
          </figure>

          <div className="process-side">
            <ol className="process-steps">
              {process.steps.map((s, i) => (
                <li key={s.title} className="process-step" aria-current={step === i + 1 ? 'step' : undefined}>
                  <button type="button" className="process-step__button" onClick={() => go(i + 1)}>
                    <span className="process-step__title"><span className="sr-only">{t(`Peringkat ${i + 1} daripada ${n}: `, `Stage ${i + 1} of ${n}: `)}</span>{s.title}</span>
                  </button>
                  <div className="process-step__text">
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Peranan Sebenarnya.my (Figma 28-1120): an accordion, one role open at a time with its photo and
// text. With a mouse, pointing at a row opens it (and it stays open when the pointer leaves); click,
// Enter or Space open it too, so touch and keyboard get the same result.
function Roles() {
  const { aboutRoles: roles } = useAbout();
  const [open, setOpen] = useState(0);

  return (
    <section className="about-roles" aria-labelledby="about-roles-title">
      <h2 className="about-title roles-title" id="about-roles-title">{roles.title}</h2>

      <ul className="roles-list">
        {roles.cards.map((c, i) => {
          const isOpen = open === i;
          return (
            <li key={c.title} className="role" data-open={isOpen || undefined} onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(i)}>
              <h3 className="role__title">
                <button type="button" className="role__trigger" aria-expanded={isOpen} aria-controls={`role-text-${i}`} onClick={() => setOpen(i)}>
                  <span>{c.title}</span>
                  <Icon icon={isOpen ? Minus : Plus} size="md" />
                </button>
              </h3>
              <div className="role__panel" id={`role-text-${i}`}>
                <div>
                  <div className="role__content">
                    <img {...img(c.image, '(max-width: 600px) 100vw, 313px')} alt={c.alt} loading="lazy" draggable="false" />
                    <p>{c.text}</p>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

// Berita dan Galeri: photos in columns, each going to the shortest column so far, so a new batch
// never moves the ones already shown. 4 columns, 3 up to 1280, 2 up to 900. Shows 12 (8 on phones);
// "Tunjuk lagi" adds the rest and goes away. Every photo opens in the shared modal (image only; Esc,
// the close button or the backdrop closes it, focus returns to the photo).
const ratio = (p) => {
  const { width = 4, height = 3 } = img(p.image);
  return height / width;
};
function intoColumns(photos, n) {
  const cols = Array.from({ length: n }, () => ({ h: 0, items: [] }));
  photos.forEach((p, i) => {
    const col = cols.reduce((a, b) => (b.h < a.h - 0.001 ? b : a));
    col.items.push({ ...p, i });
    col.h += ratio(p) + 0.08; // 0.08 = the 24 gap against a 294 column
  });
  return cols;
}

function Gallery({ photos, more }) {
  const { t } = useLang();
  const rootRef = useRef(null);
  const dialogRef = useRef(null);
  const [cols, setCols] = useState(4);
  const [first, setFirst] = useState(12);
  const [all, setAll] = useState(false);
  const [armed, setArmed] = useState(false); // photos are only hidden once JS runs
  const [inView, setInView] = useState(false);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const fit = () => {
      const w = window.innerWidth;
      setCols(w <= 900 ? 2 : w <= 1280 ? 3 : 4);
      setFirst(w <= 600 ? 8 : 12);
    };
    fit();
    window.addEventListener('resize', fit);
    setArmed(true);
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setInView(true);
      seen.disconnect();
    }, { rootMargin: '0px 0px -10% 0px' });
    seen.observe(rootRef.current);
    return () => {
      window.removeEventListener('resize', fit);
      seen.disconnect();
    };
  }, []);

  const showAll = () => {
    setAll(true);
    // the button goes away: keep the keyboard on the first new photo
    requestAnimationFrame(() => rootRef.current?.querySelector(`[data-photo="${first}"]`)?.focus({ preventScroll: true }));
  };
  const open = (item) => {
    setSelected(item);
    dialogRef.current?.showModal();
    dialogRef.current?.focus(); // no focus ring on the close button at open
    document.documentElement.style.overflow = 'hidden';
  };
  const onClose = () => {
    document.documentElement.style.overflow = '';
  };

  return (
    <div className="gallery" ref={rootRef} data-armed={armed || undefined} data-inview={inView || undefined}>
      <div className="gallery__grid" style={{ '--cols': cols }}>
        {intoColumns(all ? photos : photos.slice(0, first), cols).map((col, c) => (
          <ul className="gallery__col" key={c}>
            {col.items.map((p) => (
              <li className="tile" key={p.image} style={{ '--i': p.i < first ? p.i : p.i - first }}>
                <button type="button" className="tile__button" aria-haspopup="dialog" data-photo={p.i} onClick={() => open(p)}>
                  <img {...img(p.image, '(max-width: 900px) 50vw, 420px')} alt={p.alt} loading="lazy" draggable="false" />
                  <span className="tile__body" aria-hidden="true">
                    <Badge className="tile__tag">{p.tag}</Badge>
                    {p.title && <span className="tile__title">{p.title}</span>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ))}
      </div>
      {!all && photos.length > first && <Button variant="outline" onClick={showAll}>{more}</Button>}

      <dialog
        tabIndex={-1}
        className="ui-modal gallery-dialog"
        ref={dialogRef}
        aria-label={selected?.title ?? selected?.alt}
        onClose={onClose}
        onClick={(e) => e.target === e.currentTarget && dialogRef.current.close()}
      >
        {selected && <img {...img(selected.image, '100vw')} alt={selected.alt} />}
        <IconButton variant="media" icon={X} label={t('Tutup foto', 'Close photo')} className="gallery-dialog__close" onClick={() => dialogRef.current.close()} />
      </dialog>
    </div>
  );
}

function NewsGallery() {
  const { aboutNews } = useAbout();
  return (
    <section className="about-news" id="berita-galeri" aria-labelledby="about-news-title">
      <div className="about-news__head">
        <h2 className="about-title" id="about-news-title">{aboutNews.title}</h2>
        <p className="about-news-intro">{aboutNews.intro}</p>
      </div>
      <Gallery photos={aboutNews.photos} more={aboutNews.more} />
    </section>
  );
}
