import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleDetail from "@/components/article/ArticleDetail";
import Latest from "@/components/article/Latest";
import PageEnter from "@/components/PageEnter";
import SmoothScroll from "@/components/SmoothScroll";
import { CtaBanner } from "@/components/CtaBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { articles } from "@/lib/article-content";
import { getArticle } from "@/lib/articles";
import "../article.css";
import "../../ui.css";
import ClaimForm from "@/components/claim/ClaimForm";
import Chatbot from "@/components/aifa/Chatbot";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  const { title, lead } = article;
  return { title: `${title} | Sebenarnya.my`, description: lead, openGraph: { title, description: lead } };
}

export default async function ArticlePage({ params }: Props) {
  const article = getArticle((await params).slug);
  if (!article) notFound();

  return (
    <>
      <a className="skip" href="#utama">Terus ke kandungan</a>
      <Header current="article" />
      <main id="utama">
        <div className="ui-scope article-page">
          <SmoothScroll />
          <ArticleDetail article={article} />
          <Latest key={article.slug} status={article.status} exclude={article.slug} />
        </div>
        <CtaBanner />
      </main>
      <Footer />
      <ClaimForm />
      <Chatbot />
      <PageEnter />
    </>
  );
}
