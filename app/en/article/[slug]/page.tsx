import ArticlePage, { articleMetadata, articleParams, type ArticleProps } from "@/components/pages/ArticlePage";

export const dynamicParams = false;
export const generateStaticParams = articleParams;
export const generateMetadata = (props: ArticleProps) => articleMetadata("en", props);

export default function Page(props: ArticleProps) {
  return <ArticlePage lang="en" {...props} />;
}
