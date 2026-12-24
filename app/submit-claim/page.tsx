import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { page } from "@/lib/asset";
import ClaimForm from "@/components/claim/ClaimForm";
import Chatbot from "@/components/aifa/Chatbot";

export const metadata: Metadata = {
  title: "Lapor berita tular | Sebenarnya.my",
  description: "Hantar berita tular yang anda ragui untuk disemak oleh agensi rasmi.",
};

/** For direct visits (shared link, new tab): the form opens itself on this page. */
export default function SubmitClaimPage() {
  return (
    <>
      <a className="skip" href="#utama">Terus ke kandungan</a>
      <Header />
      <main id="utama">
        <div className="ui-scope claim-page">
          <section className="page-notice" aria-labelledby="claim-page-title">
            <h1 id="claim-page-title">Lapor berita tular</h1>
            <p>Terima mesej yang anda ragui? Hantar kepada kami dan agensi rasmi yang berkaitan akan menyemaknya.</p>
            <div className="page-notice__actions">
              <a className="ui-btn ui-btn--filled" href={page("/submit-claim/")}>Buka borang laporan</a>
              <a className="ui-btn ui-btn--outline" href={page("/article/")}>Lihat semakan fakta</a>
            </div>
          </section>
        </div>
      </main>
      <Footer />
      <ClaimForm />
      <Chatbot />
    </>
  );
}
