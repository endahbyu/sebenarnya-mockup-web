import type { Metadata } from "next";
import Articles from "@/components/article/Articles";
import SmoothScroll from "@/components/SmoothScroll";
import { CtaBanner } from "@/components/CtaBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./article.css";
import "../ui.css";
import ClaimForm from "@/components/claim/ClaimForm";
import Chatbot from "@/components/aifa/Chatbot";

export const metadata: Metadata = {
  title: "Artikel | Sebenarnya.my",
  description: "Semua semakan fakta yang disahkan bersama agensi kerajaan.",
};

export default function ArticlesPage() {
  return (
    <>
      <a className="skip" href="#utama">Terus ke kandungan</a>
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
