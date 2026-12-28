import { formatDate, getArticle, statusFor } from "./articles";
import { categories, featured, type Category, type Featured, type Kind } from "./content";
import type { Lang } from "./lang";

const NAMES_EN: Record<Kind, string> = {
  palsu: "False claims",
  penjelasan: "Clarifications",
  waspada: "Alerts",
  makluman: "Notices",
};

/** The checks in the strip under the hero, in the page's language. */
export const featuredFor = (lang: Lang): Featured[] =>
  featured.map(({ en, ...item }) => (lang === "en" ? { ...item, ...en, label: statusFor(lang)[item.kind].label } : item));

/** The verdicts and their cards. English titles come from the articles themselves. */
export const categoriesFor = (lang: Lang): Category[] =>
  lang === "ms"
    ? categories
    : categories.map((c) => ({
        ...c,
        label: statusFor(lang)[c.id].label,
        name: NAMES_EN[c.id],
        articles: c.articles.map((a) => {
          const { title, date } = getArticle(a.slug, lang)!;
          return { ...a, title, date: formatDate(date, lang) };
        }),
      }));
