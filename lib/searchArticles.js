import { articles, articleCategories, articleStatus } from '@/lib/article-content';
import { keywords, normalize } from './keywords';

export { keywords };

const categoryLabel = Object.fromEntries(articleCategories.map((c) => [c.id, c.label]));

// All searchable text of one article
export const searchText = (a) =>
  normalize(
    [
      a.title,
      a.alt,
      a.agency.name,
      articleStatus[a.status].label,
      ...a.categories.map((id) => categoryLabel[id]),
    ].join(' ')
  );

// True when every keyword appears in the article (an empty query matches everything)
export const matchesQuery = (article, query) => {
  const words = keywords(query);
  if (!words.length) return true;
  const text = searchText(article);
  return words.every((w) => text.includes(w));
};

// Articles that match a search query
export const searchArticles = (query) => articles.filter((a) => matchesQuery(a, query));

// Question words that say nothing about the topic (used by the AIFA chatbot)
const QUESTION_WORDS = new Set([
  'what', 'how', 'why', 'when', 'where', 'who', 'this', 'that', 'about', 'does', 'do', 'are', 'was', 'can',
  'true', 'real', 'fake', 'news', 'check', 'claim', 'any', 'there', 'me', 'my', 'tell',
  'apa', 'betul', 'tak', 'kah', 'ada', 'tentang', 'mengenai', 'saya', 'semak',
]);

// Articles ranked by how many query keywords they contain (best first); looser than searchArticles
export const rankArticles = (query, limit = 3) => {
  const words = keywords(query).filter((w) => !QUESTION_WORDS.has(w));
  if (!words.length) return [];
  return articles
    .map((a) => {
      const text = searchText(a);
      return { article: a, score: words.filter((w) => text.includes(w)).length };
    })
    .filter((r) => r.score > 0)
    .sort((x, y) => y.score - x.score || y.article.date.localeCompare(x.article.date))
    .slice(0, limit)
    .map((r) => r.article);
};
