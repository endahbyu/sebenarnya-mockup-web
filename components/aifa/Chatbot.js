'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, MessageSquareText, X } from 'lucide-react';
import { Chip, Icon, IconButton, Input, Verdict } from '@/components/ui';
import { pick } from '@/lib/lang';
import { useLang } from '@/lib/useLang';
import './aifa.css';
import '@/app/ui.css';

// AIFA chatbot: a floating assistant on every page.
// Rule-based for now — it answers by searching the site's published fact-checks.
// To connect a real AI service later, replace `getReply` with a call to an API route.
// The articles are loaded when the chat first opens, so pages stay light until then.
// Any link pointing to AIFA_HREF (e.g. the footer "AIFA" link) opens the chat instead of navigating.

export const AIFA_HREF = '#aifa';

const loadArticles = () =>
  Promise.all([import('@/lib/searchArticles'), import('@/lib/articles')]);

const GREETING = {
  ms: 'Hai, saya AIFA. Tanya saya tentang mesej atau dakwaan yang anda terima, dan saya akan mencari semakan fakta berkaitan di Sebenarnya.my.',
  en: 'Hi, I’m AIFA. Ask me about a message or claim you have received, and I’ll look for related fact checks on Sebenarnya.my.',
};

const SUGGESTIONS = {
  ms: ['Bantuan tunai WhatsApp', 'Amaran hujan lebat', 'Bagaimana hendak menyalurkan dakwaan?'],
  en: ['WhatsApp cash aid', 'Heavy rain warning', 'How do I report a claim?'],
};

const has = (text, words) => words.some((w) => text.includes(w));

async function getReply(input, lang) {
  const t = (ms, en) => pick(lang, ms, en);
  const text = input.toLowerCase();

  if (/^(hi|hello|hey|hai|helo|salam|assalamualaikum)\b/.test(text)) {
    return { text: t('Hai! Taip beberapa kata kunci daripada mesej atau dakwaan yang ingin anda semak.', 'Hi! Type a few keywords from the message or claim you want to check.') };
  }

  if (has(text, ['submit', 'report', 'lapor', 'hantar', 'aduan', 'salur'])) {
    return {
      text: t('Jika anda tidak menjumpai semakan fakta, salurkan dakwaan itu kepada pasukan kami untuk disemak.', 'If you can’t find a fact check, send the claim to our team to be checked.'),
      links: [{ label: t('Salur Kepada Kami', 'Report a Claim'), href: '/submit-claim/' }],
    };
  }

  if (has(text, ['thank', 'terima kasih', 'tq'])) {
    return { text: t('Sama-sama. Ingat, semak dahulu sebelum kongsi!', 'You’re welcome. Remember, check before you share!') };
  }

  const [{ rankArticles }, { articleHref, formatDate, statusFor }] = await loadArticles();
  const found = rankArticles(input, lang).map((a) => ({
    slug: a.slug,
    href: `${articleHref(a)}/`,
    title: a.title,
    status: a.status,
    label: statusFor(lang)[a.status].label,
    date: formatDate(a.date, lang),
  }));
  if (found.length) {
    return {
      text: found.length === 1
        ? t('Saya menemui satu semakan fakta berkaitan:', 'I found one related fact check:')
        : t(`Saya menemui ${found.length} semakan fakta berkaitan:`, `I found ${found.length} related fact checks:`),
      articles: found,
    };
  }

  return {
    text: t(
      'Belum ada semakan fakta yang diterbitkan tentang perkara itu. Cuba kata kunci lain, lihat semua semakan fakta, atau salurkan dakwaan itu untuk disemak.',
      'No fact check has been published on that yet. Try other keywords, see all fact checks, or send in the claim to be checked.',
    ),
    links: [
      { label: t('Lihat semakan fakta', 'See fact checks'), href: '/article/' },
      { label: t('Salur Kepada Kami', 'Report a Claim'), href: '/submit-claim/' },
    ],
  };
}

export default function Chatbot() {
  const { lang, t, href } = useLang();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ from: 'bot', text: GREETING[lang] }]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const logRef = useRef(null);
  const inputRef = useRef(null);
  const toggleRef = useRef(null);

  // Focus the input when opened; close on Escape
  useEffect(() => {
    if (!open) return;
    loadArticles().catch(() => {}); // a failed load is reported when a question is sent
    inputRef.current?.focus({ preventScroll: true });
    const onKey = (e) => {
      // the report form can open on top of the chat: Escape closes that one first
      if (e.key === 'Escape' && !document.querySelector('dialog[open]')) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // Open the chat from any "AIFA" link on the page
  useEffect(() => {
    const onClick = (e) => {
      const link = e.target.closest?.(`a[href="${AIFA_HREF}"]`);
      if (!link) return;
      e.preventDefault();
      setOpen(true);
      inputRef.current?.focus(); // already open: still move focus to the input
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  // Keep the newest message in view
  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, typing, open]);

  const send = async (value) => {
    const question = value.trim();
    if (!question || typing) return;
    setMessages((m) => [...m, { from: 'user', text: question }]);
    setInput('');
    setTyping(true);
    // Short pause so the reply doesn't feel instant/robotic
    const [reply] = await Promise.all([
      getReply(question, lang).catch(() => ({ text: t('Maaf, semakan fakta tidak dapat dimuatkan. Semak sambungan internet anda dan cuba lagi.', 'Sorry, the fact checks could not be loaded. Check your internet connection and try again.') })),
      new Promise((resolve) => setTimeout(resolve, 600)),
    ]);
    setMessages((m) => [...m, { from: 'bot', ...reply }]);
    setTyping(false);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    send(input);
  };

  return (
    <div className="ui-scope aifa-layer">
    <div className={open ? 'aifa open' : 'aifa'}>
      <section id="aifa-panel" className="aifa-panel" role="dialog" aria-label={t('Chatbot AIFA', 'AIFA Chatbot')} hidden={!open}>
        <header className="aifa-head">
          <span className="aifa-avatar" aria-hidden="true">AI</span>
          <div className="aifa-title">
            <strong>{t('Chatbot AIFA', 'AIFA Chatbot')}</strong>
            <span>{t('Pembantu fakta pintar', 'Smart fact assistant')}</span>
          </div>
          <IconButton
            variant="ghost"
            icon={X}
            label={t('Tutup sembang', 'Close chat')}
            className="aifa-close"
            onClick={() => {
              setOpen(false);
              toggleRef.current?.focus();
            }}
          />
        </header>

        <div className="aifa-log" ref={logRef} role="log" aria-live="polite">
          {messages.map((m, i) => (
            <div key={i} className={`aifa-msg ${m.from}`}>
              <p>{m.text}</p>

              {m.articles && (
                <ul className="aifa-results">
                  {m.articles.map((a) => (
                    <li key={a.slug}>
                      <a href={href(a.href)}>
                        <Verdict type={a.status} variant="plain" label={a.label} className="aifa-status" />
                        <span className="aifa-result-title">{a.title}</span>
                        <span className="aifa-result-date">{a.date}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}

              {m.links && (
                <div className="aifa-links">
                  {m.links.map((l) => (
                    <a key={l.href} href={href(l.href)}>
                      {l.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}

          {typing && (
            <div className="aifa-msg bot aifa-typing" aria-label={t('AIFA sedang menaip', 'AIFA is typing')}>
              <span />
              <span />
              <span />
            </div>
          )}
        </div>

        {messages.length === 1 && (
          <div className="aifa-suggest">
            {SUGGESTIONS[lang].map((s) => (
              <Chip key={s} wrap onClick={() => send(s)}>
                {s}
              </Chip>
            ))}
          </div>
        )}

        <form className="aifa-form" onSubmit={onSubmit}>
          <Input
            ref={inputRef}
            pill
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t('Tanya tentang sesuatu dakwaan…', 'Ask about a claim…')}
            aria-label={t('Mesej kepada AIFA', 'Message to AIFA')}
            maxLength={300}
          />
          <IconButton type="submit" variant="filled" icon={ArrowRight} label={t('Hantar', 'Send')} disabled={!input.trim() || typing} />
        </form>

        <p className="aifa-note">
          {t(
            'AIFA membantu anda mencari maklumat yang telah diterbitkan. AIFA bukan penentu muktamad sama ada sesuatu dakwaan itu benar.',
            'AIFA helps you find information that has been published. It does not have the final say on whether a claim is true.',
          )}
        </p>
      </section>

      <button
        ref={toggleRef}
        type="button"
        className="aifa-toggle"
        aria-label={open ? t('Tutup Chatbot AIFA', 'Close AIFA Chatbot') : t('Buka Chatbot AIFA', 'Open AIFA Chatbot')}
        aria-expanded={open}
        aria-controls="aifa-panel"
        onClick={() => setOpen(!open)}
      >
        {/* White pill: AIFA's red orb with the message icon, then the label. Open: the orb alone, with ×. */}
        <span className="aifa-toggle-orb">
          <Icon icon={open ? X : MessageSquareText} size="lg" />
        </span>
        {!open && <span className="aifa-toggle-label">{t('Tanya AIFA', 'Ask AIFA')}</span>}
      </button>
    </div>
    </div>
  );
}
