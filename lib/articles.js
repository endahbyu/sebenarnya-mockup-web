import { articles, articleCategories, articleStatus } from '@/lib/article-content';
import * as en from '@/lib/article-content.en';
import { overlay } from '@/lib/lang';

const MONTHS = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'];
const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const categoryLabel = Object.fromEntries(articleCategories.map((c) => [c.id, c.label]));

// "2026-10-28" -> "28 Okt 2026" ("28 Oct 2026" in English)
export const formatDate = (iso, lang = 'ms') => {
  const [y, m, d] = iso.split('-');
  return `${+d} ${(lang === 'en' ? MONTHS_EN : MONTHS)[+m - 1]} ${y}`;
};

export const articleHref = (article) => `/article/${article.slug}`;


export const getCategoryLabel = (id) => categoryLabel[id] || id;

// "METMalaysia (Jabatan Meteorologi Malaysia)" -> { short: 'METMalaysia', full: 'Jabatan Meteorologi Malaysia' }
export const agencyParts = (name) => {
  const match = name.match(/^(.+?)\s*\((.+)\)$/);
  return match ? { short: match[1], full: match[2] } : { short: name, full: name };
};

const agencyInEnglish = (name) => {
  const { short } = agencyParts(name);
  const full = en.agencyNames[short];
  if (!full) return name;
  return short === name ? full : `${short} (${full})`;
};

// Short monogram for agencies without a logo file ("MOF", "KTMB", "Kesultanan Pahang" -> "KP")
export const agencyInitials = (name) => {
  const { short } = agencyParts(name);
  if (/^[A-Z0-9 ]{2,6}$/.test(short)) return short.replace(/ .*/, '');
  return short.split(/\s+/).map((w) => w[0]).join('').slice(0, 3).toUpperCase();
};

// `original` keeps the Malay title, so an English page also finds an article by its Malay words
const articlesEn = articles.map((a) => ({
  ...overlay(a, en.articles[a.slug]),
  original: a.title,
  // The monogram stays the same in both languages, like the logos
  agency: { ...a.agency, name: agencyInEnglish(a.agency.name), initials: agencyInitials(a.agency.name) },
}));

export const articlesFor = (lang) => (lang === 'en' ? articlesEn : articles);

export const statusFor = (lang) => (lang === 'en' ? en.articleStatus : articleStatus);

export const getArticle = (slug, lang) => articlesFor(lang).find((a) => a.slug === slug);

// "Apa Yang Perlu Anda Buat" list, used when an article has no `actions` of its own
export const articleActions = (article) => {
  if (article.actions) return article.actions;
  const { short } = agencyParts(article.agency.name);

  if (article.status === 'palsu') {
    return [
      { title: 'Jangan kongsi mesej asal', text: 'kongsi semakan ini sebagai gantinya supaya rakan dan keluarga tidak terpedaya.' },
      { title: 'Rujuk saluran rasmi', text: `dapatkan maklumat terus daripada ${short}.` },
      { title: 'Laporkan', text: 'jika anda menerima mesej yang sama, salurkan kepada Sebenarnya.my untuk semakan.' },
    ];
  }

  return [
    { title: 'Rujuk saluran rasmi', text: `dapatkan maklumat terus daripada ${short}.` },
    { title: 'Kongsi sumber asal', text: 'jika mahu berkongsi, sertakan pautan kenyataan rasmi dan bukan tangkapan skrin.' },
    { title: 'Lapor versi yang diubah', text: 'jika anda menerima hantaran yang mengubah fakta maklumat ini.' },
  ];
};
