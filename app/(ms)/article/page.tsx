import ArticlesPage, { articlesMetadata } from "@/components/pages/ArticlesPage";

export const metadata = articlesMetadata("ms");

export default function Page() {
  return <ArticlesPage lang="ms" />;
}
