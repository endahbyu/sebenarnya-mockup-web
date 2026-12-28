import ArticlesPage, { articlesMetadata } from "@/components/pages/ArticlesPage";

export const metadata = articlesMetadata("en");

export default function Page() {
  return <ArticlesPage lang="en" />;
}
