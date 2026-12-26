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
import { articles } from "@/lib/article-content";
import { categories } from "@/lib/content";
import { searchText } from "@/lib/searchArticles";
import ClaimForm from "@/components/claim/ClaimForm";
import Chatbot from "@/components/aifa/Chatbot";

// Newest first; only what the search needs reaches the browser
const searchItems = [...articles]
  .sort((a, b) => b.date.localeCompare(a.date))
  .map((a) => ({ title: a.title, slug: a.slug, text: searchText(a) }));

export default function Home() {
  return (
    <>
      <a className="skip" href="#utama">Terus ke kandungan</a>
      <Header current="home" />
      <main id="utama">
        <section className="intro" aria-labelledby="intro-h">
          <img className="intro-photo" src={asset("img/hero.jpg")} alt="" fetchPriority="high" />
          <div className="intro-in">
            <h1 id="intro-h">Hai, Kami Sebenarnya.my</h1>
            <p>Semakan berasaskan fakta, pengesahan bersumberkan maklumat rasmi.</p>
            <Search items={searchItems} />
          </div>
        </section>
        <FeaturedStrip />
        <div id="berita">
          <CategoryNav />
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
