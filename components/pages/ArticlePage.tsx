import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleDetail from "@/components/article/ArticleDetail";
import PageEnter from "@/components/PageEnter";
import SmoothScroll from "@/components/SmoothScroll";
import { ArticleRow } from "@/components/ArticleRow";
import { CtaBanner } from "@/components/CtaBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { articles } from "@/lib/article-content";
import { getArticle, statusFor } from "@/lib/articles";
import { categoriesFor } from "@/lib/home";
import "@/app/article.css";
import "@/app/ui.css";
import { pick, type Lang } from "@/lib/lang";
import ClaimForm from "@/components/claim/ClaimForm";
import Chatbot from "@/components/aifa/Chatbot";

export type ArticleProps = { params: Promise<{ slug: string }> };

export const articleParams = () => articles.map((a) => ({ slug: a.slug }));

export async function articleMetadata(lang: Lang, { params }: ArticleProps): Promise<Metadata> {
  const article = getArticle((await params).slug, lang);
  if (!article) return {};
  const { title, lead } = article;
  return { title: `${title} | Sebenarnya.my`, description: lead, openGraph: { title, description: lead } };
}

export default async function ArticlePage({ lang, params }: ArticleProps & { lang: Lang }) {
  const article = getArticle((await params).slug, lang);
  if (!article) notFound();

  // The same verdict's strip as on Utama, without the article being read
  const category = categoriesFor(lang).find((c) => c.id === article.status)!;
  const related = {
    ...category,
    name: statusFor(lang)[category.id].related,
    articles: category.articles.filter((a) => a.slug !== article.slug),
  };

  return (
    <>
      <a className="skip" href="#utama">{pick(lang, "Terus ke kandungan", "Skip to content")}</a>
      <Header current="article" share={article.title} />
      <main id="utama">
        <div className="ui-scope article-page">
          <SmoothScroll />
          <ArticleDetail article={article} lang={lang} />
        </div>
        <ArticleRow key={article.slug} category={related} related />
        <CtaBanner />
      </main>
      <Footer />
      <ClaimForm />
      <Chatbot />
      <PageEnter />
    </>
  );
}
