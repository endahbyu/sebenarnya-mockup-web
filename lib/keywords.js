// Common words that don't help find an article
const STOP_WORDS = new Set([
  'adalah', 'yang', 'dan', 'di', 'ke', 'dari', 'pada', 'untuk', 'ini', 'itu', 'dengan', 'oleh', 'atau', 'akan',
  'the', 'a', 'an', 'of', 'is', 'to', 'in', 'and', 'or', 'for', 'on', 'it',
]);

/** Lower-case, no accents/punctuation, single spaces.
 * @param {string} text */
export const normalize = (text) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

/** Keywords worth searching for in a query.
 * @param {string} query
 * @returns {string[]} */
export const keywords = (query) =>
  normalize(query)
    .split(' ')
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w));
