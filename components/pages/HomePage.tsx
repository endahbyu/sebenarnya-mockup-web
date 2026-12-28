import { About } from "@/components/About";
import { ArticleRow } from "@/components/ArticleRow";
import { CategoryNav } from "@/components/CategoryNav";
import { CtaBanner } from "@/components/CtaBanner";
import { FeaturedStrip } from "@/components/FeaturedStrip";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Search } from "@/components/Search";
import { Wsis } from "@/components/Wsis";
import { asset } from "@/lib/asset";
import { categoriesFor, featuredFor } from "@/lib/home";
import { pick, type Lang } from "@/lib/lang";
import { searchItemsFor } from "@/lib/searchItems";
import ClaimForm from "@/components/claim/ClaimForm";
import Chatbot from "@/components/aifa/Chatbot";

export default function HomePage({ lang }: { lang: Lang }) {
  const categories = categoriesFor(lang);
  return (
    <>
      <a className="skip" href="#utama">{pick(lang, "Terus ke kandungan", "Skip to content")}</a>
      <Header current="home" />
      <main id="utama">
        <section className="intro" aria-labelledby="intro-h">
          <img className="intro-photo" src={asset("img/hero.jpg")} alt="" fetchPriority="high" />
          <div className="intro-in">
            <h1 id="intro-h">{pick(lang, "Hai, Kami Sebenarnya.my", "Hi, We Are Sebenarnya.my")}</h1>
            <p>{pick(lang, "Semakan berasaskan fakta, pengesahan bersumberkan maklumat rasmi.", "Checks based on facts, verified with official information.")}</p>
            <Search items={searchItemsFor(lang)} />
          </div>
        </section>
        <FeaturedStrip featured={featuredFor(lang)} />
        <div id="berita">
          <CategoryNav categories={categories.map(({ id, name }) => ({ id, name }))} />
          <div>
            {categories.map((c) => <ArticleRow key={c.id} category={c} />)}
          </div>
        </div>
        <About />
        <Wsis />
        <CtaBanner />
      </main>
      <Footer />
      <ClaimForm />
      <Chatbot />
    </>
  );
}
