import type { SearchItem } from "@/components/Search";
import { articles } from "./article-content";
import { searchText } from "./searchArticles";

/** What the search bar looks through: newest first, and only the fields it needs. */
export const searchItems: SearchItem[] = [...articles]
  .sort((a, b) => b.date.localeCompare(a.date))
  .map((a) => ({ title: a.title, slug: a.slug, text: searchText(a) }));
