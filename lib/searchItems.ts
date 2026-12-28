import type { SearchItem } from "@/components/Search";
import { articlesFor } from "./articles";
import type { Lang } from "./lang";
import { searchText } from "./searchArticles";

/** What the search bar looks through: newest first, and only the fields it needs. */
export const searchItemsFor = (lang: Lang): SearchItem[] =>
  [...articlesFor(lang)]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((a) => ({ title: a.title, slug: a.slug, text: searchText(a, lang) }));
