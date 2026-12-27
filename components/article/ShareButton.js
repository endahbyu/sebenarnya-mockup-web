'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Share, Share2 } from 'lucide-react';
import { Icon } from '@/components/ui';
import { Button, IconButton } from '@/components/ui';

// Share links; {url} and {text} are filled in when the menu opens
const TARGETS = [
  { label: 'WhatsApp', href: 'https://wa.me/?text={text}%20{url}' },
  { label: 'Facebook', href: 'https://www.facebook.com/sharer/sharer.php?u={url}' },
  { label: 'X', href: 'https://twitter.com/intent/tweet?text={text}&url={url}' },
  { label: 'Telegram', href: 'https://t.me/share/url?url={url}&text={text}' },
];

// "Kongsi" button: uses the phone's share sheet when there is one, otherwise a menu.
// `href` shares another page (e.g. an article from a card); default is the current page.
// `compact` draws an icon-only disc for use over a photo; `bar` the icon tile of the site header.
export default function ShareButton({ title, href = undefined, compact = false, bar = false, className = '' }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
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

  const share = async () => {
    const pageUrl = href ? new URL(href, window.location.href).href : window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url: pageUrl });
        return;
      } catch (err) {
        if (err.name === 'AbortError') return; // user closed the share sheet
      }
    }
    setUrl(pageUrl);
    setCopied(false);
    setOpen((o) => !o);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      window.prompt('Salin pautan ini:', url);
    }
  };

  const fill = (href) => href.replace('{url}', encodeURIComponent(url)).replace('{text}', encodeURIComponent(title));

  if (bar) {
    return (
      <div className="lang share-bar" ref={wrapRef}>
        <button type="button" className="search-btn" aria-label="Kongsi artikel" aria-expanded={open} onClick={share}>
          <Share2 size={24} strokeWidth={2} aria-hidden="true" />
        </button>
        {open && (
          <ul className="lang-menu">
            {TARGETS.map((t) => (
              <li key={t.label}><a href={fill(t.href)} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>{t.label}</a></li>
            ))}
            <li><button type="button" onClick={copy}><span role="status">{copied ? 'Pautan disalin' : 'Salin pautan'}</span></button></li>
          </ul>
        )}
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

      {open && (
        <div className="ui-menu share-menu">
          {TARGETS.map((t) => (
            <a key={t.label} className="ui-dropdown__item" href={fill(t.href)} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
              {t.label}
            </a>
          ))}
          <button type="button" className="ui-dropdown__item" onClick={copy}>
            {copied ? 'Pautan disalin' : 'Salin pautan'}
            {copied && <Icon icon={Check} />}
          </button>
          <span className="ui-sr-only" role="status">{copied ? 'Pautan disalin' : ''}</span>
        </div>
      )}
    </div>
  );
}
