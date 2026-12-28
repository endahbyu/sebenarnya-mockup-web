'use client';

import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { useLang } from '@/lib/useLang';
import Icon from './Icon';
import './copy-link.css';

/**
 * CopyLink — the link icon after a story's date (UI Library: CopyLink). One press copies the
 * story's address and says so for two seconds.
 *   href: the page to copy, with the base path · title: names the button for screen readers
 * Sits beside the story's stretched link, never inside it.
 */
export default function CopyLink({ href, title }) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    const url = new URL(href, window.location.href).href;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt(t('Salin pautan ini:', 'Copy this link:'), url);
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <span className="ui-copy-link">
      <button type="button" className="ui-copy-link__btn" aria-label={t(`Salin pautan: ${title}`, `Copy link: ${title}`)} onClick={copy}>
        {copied ? (
          <Icon icon={Check} size="lg" />
        ) : (
          <svg width="20" height="20" viewBox="12 12 20 20" fill="currentColor" aria-hidden="true">
            <path d="M26.2222 17.7773H22.8889V19.3329H26.2222C27.6667 19.3329 28.7778 20.444 28.7778 21.8885C28.7778 23.3329 27.6667 24.444 26.2222 24.444H22.8889V25.9996H26.2222C28.5556 25.9996 30.4444 24.1107 30.4444 21.7773C30.4444 19.444 28.4444 17.7773 26.2222 17.7773ZM18.6667 22.8885H25.3333V21.1107H18.6667V22.8885ZM15.2222 21.9996C15.2222 20.5551 16.3333 19.444 17.7778 19.444H21.1111V17.7773H17.7778C15.5556 17.7773 13.6667 19.6662 13.6667 21.9996C13.6667 24.3329 15.5556 26.2218 17.8889 26.2218H21.2222V24.6662H17.8889C16.4444 24.5551 15.2222 23.444 15.2222 21.9996Z" />
          </svg>
        )}
      </button>
      <span role="status">{copied && t('Pautan disalin', 'Link copied')}</span>
    </span>
  );
}
