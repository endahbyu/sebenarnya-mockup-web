import { articleCategories } from '@/lib/article-content';
import { categoryLabels } from '@/lib/article-content.en';
import { articlesFor, statusFor } from '@/lib/articles';
import { keywords, normalize } from './keywords';

export { keywords };

const categoryLabel = Object.fromEntries(articleCategories.map((c) => [c.id, c.label]));

// All searchable text of one article
export const searchText = (a, lang = 'ms') =>
  normalize(
    [
      a.title,
      a.original ?? '',
      a.alt,
      a.agency.name,
      statusFor(lang)[a.status].label,
      ...a.categories.map((id) => (lang === 'en' ? categoryLabels : categoryLabel)[id]),
    ].join(' ')
  );

// True when every keyword appears in the article (an empty query matches everything)
export const matchesQuery = (article, query, lang) => {
  const words = keywords(query);
  if (!words.length) return true;
  const text = searchText(article, lang);
  return words.every((w) => text.includes(w));
};

// Question words that say nothing about the topic (used by the AIFA chatbot)
const QUESTION_WORDS = new Set([
  'what', 'how', 'why', 'when', 'where', 'who', 'this', 'that', 'about', 'does', 'do', 'are', 'was', 'can',
  'true', 'real', 'fake', 'news', 'check', 'claim', 'any', 'there', 'me', 'my', 'tell',
  'apa', 'betul', 'tak', 'kah', 'ada', 'tentang', 'mengenai', 'saya', 'semak',
]);

// Articles ranked by how many query keywords they contain (best first); looser than matchesQuery
export const rankArticles = (query, lang, limit = 3) => {
  const words = keywords(query).filter((w) => !QUESTION_WORDS.has(w));
  if (!words.length) return [];
  return articlesFor(lang)
    .map((a) => {
      const text = searchText(a, lang);
      return { article: a, score: words.filter((w) => text.includes(w)).length };
    })
    .filter((r) => r.score > 0)
    .sort((x, y) => y.score - x.score || y.article.date.localeCompare(x.article.date))
    .slice(0, limit)
    .map((r) => r.article);
};
