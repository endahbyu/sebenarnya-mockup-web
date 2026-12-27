'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Link as LinkIcon, Share, Share2 } from 'lucide-react';
import { socialLinks } from '@/lib/social-links';
import { Button, IconButton } from '@/components/ui';

const brand = (id) => socialLinks.find((l) => l.id === id).icon;

// Share links; {url} and {text} are filled in when the menu opens.
// Instagram has no share link for the web: `copies` copies the article's link, then the site opens to paste it in
const TARGETS = [
  {
    label: 'WhatsApp',
    href: 'https://wa.me/?text={text}%20{url}',
    icon: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z',
  },
  { label: 'Facebook', href: 'https://www.facebook.com/sharer/sharer.php?u={url}', icon: brand('facebook') },
  { label: 'X', href: 'https://twitter.com/intent/tweet?text={text}&url={url}', icon: brand('x') },
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: brand('instagram'), copies: true },
];

// "Kongsi" button and its menu (UI Library: ShareMenu). The device's own share sheet is never used,
// so the two can't open on top of each other.
// `href` shares another page (e.g. an article from a card); default is the current page.
// `compact` draws an icon-only disc for use over a photo; `bar` the icon tile of the site header.
export default function ShareButton({ title, href = undefined, compact = false, bar = false, className = '' }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(''); // label of the row that copied the link
  const [url, setUrl] = useState('');
  const wrapRef = useRef(null);

  // Close the menu on outside click or Escape
  useEffect(() => {
    if (!open) return;
    const onClick = (e) => !wrapRef.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const share = () => {
    setUrl(href ? new URL(href, window.location.href).href : window.location.href);
    setCopied('');
    setOpen((o) => !o);
  };

  const copy = async (label) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(label);
    } catch {
      window.prompt('Salin pautan ini:', url);
    }
  };

  const fill = (href) => href.replace('{url}', encodeURIComponent(url)).replace('{text}', encodeURIComponent(title));

  const row = (label, icon) => (
    <>
      {copied === label ? <Check size={20} strokeWidth={2} aria-hidden="true" /> : icon}
      {copied === label ? 'Pautan disalin' : label}
    </>
  );

  const menu = open && (
    <div className="share-panel">
      {TARGETS.map((t) => (
        <a
          key={t.label}
          href={fill(t.href)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => (t.copies ? copy(t.label) : setOpen(false))}
        >
          {row(t.label, <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={t.icon} /></svg>)}
        </a>
      ))}
      <button type="button" onClick={() => copy('Salin pautan')}>
        {row('Salin pautan', <LinkIcon size={20} strokeWidth={2} aria-hidden="true" />)}
      </button>
      <span className="sr-only" role="status">{copied && 'Pautan disalin'}</span>
    </div>
  );

  if (bar) {
    return (
      <div className="lang share-bar" ref={wrapRef}>
        <button type="button" className="search-btn" aria-label="Kongsi artikel" aria-expanded={open} onClick={share}>
          <Share2 size={24} strokeWidth={2} aria-hidden="true" />
        </button>
        {menu}
      </div>
    );
  }

  return (
    <div className={`share${compact ? ' share--compact' : ''} ${className}`.trim()} ref={wrapRef}>
      {compact ? (
        <IconButton icon={Share} label={`Kongsi: ${title}`} variant="media" size="icon-sm" className="share-btn" aria-expanded={open} onClick={share} />
      ) : (
        <Button variant="secondary" size="sm" icon={Share2} className="share-btn" aria-expanded={open} onClick={share}>
          <span className="share-label">Kongsi artikel</span>
        </Button>
      )}

      {menu}
    </div>
  );
}
