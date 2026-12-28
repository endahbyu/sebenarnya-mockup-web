import type { Metadata } from "next";
import Articles from "@/components/article/Articles";
import SmoothScroll from "@/components/SmoothScroll";
import { CtaBanner } from "@/components/CtaBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "@/app/article.css";
import "@/app/ui.css";
import { pick, type Lang } from "@/lib/lang";
import ClaimForm from "@/components/claim/ClaimForm";
import Chatbot from "@/components/aifa/Chatbot";

export const articlesMetadata = (lang: Lang): Metadata =>
  pick(
    lang,
    {
      title: "Artikel | Sebenarnya.my",
      description: "Semua semakan fakta yang disahkan bersama agensi kerajaan.",
    },
    {
      title: "Articles | Sebenarnya.my",
      description: "Every fact check verified with government agencies.",
    },
  );

export default function ArticlesPage({ lang }: { lang: Lang }) {
  return (
    <>
      <a className="skip" href="#utama">{pick(lang, "Terus ke kandungan", "Skip to content")}</a>
      <Header current="article" />
      <main id="utama">
        <div className="ui-scope article-page">
          <SmoothScroll />
          <Articles />
        </div>
        <CtaBanner />
      </main>
      <Footer />
      <ClaimForm />
      <Chatbot />
    </>
  );
}
