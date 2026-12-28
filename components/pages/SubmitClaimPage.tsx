import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { page } from "@/lib/asset";
import { localise, pick, type Lang } from "@/lib/lang";
import ClaimForm from "@/components/claim/ClaimForm";
import Chatbot from "@/components/aifa/Chatbot";

export const claimMetadata = (lang: Lang): Metadata =>
  pick(
    lang,
    {
      title: "Lapor berita tular | Sebenarnya.my",
      description: "Hantar berita tular yang anda ragui untuk disemak oleh agensi rasmi.",
    },
    {
      title: "Report a viral claim | Sebenarnya.my",
      description: "Send in viral news you doubt to be checked by official agencies.",
    },
  );

/** For direct visits (shared link, new tab): the form opens itself on this page. */
export default function SubmitClaimPage({ lang }: { lang: Lang }) {
  return (
    <>
      <a className="skip" href="#utama">{pick(lang, "Terus ke kandungan", "Skip to content")}</a>
      <Header />
      <main id="utama">
        <div className="ui-scope claim-page">
          <section className="page-notice" aria-labelledby="claim-page-title">
            <h1 id="claim-page-title">{pick(lang, "Lapor berita tular", "Report a viral claim")}</h1>
            <p>{pick(lang, "Terima mesej yang anda ragui? Hantar kepada kami dan agensi rasmi yang berkaitan akan menyemaknya.", "Received a message you doubt? Send it to us and the relevant official agency will check it.")}</p>
            <div className="page-notice__actions">
              <a className="ui-btn ui-btn--filled" href={page(localise(lang, "/submit-claim/"))}>{pick(lang, "Buka borang laporan", "Open the report form")}</a>
              <a className="ui-btn ui-btn--outline" href={page(localise(lang, "/article/"))}>{pick(lang, "Lihat semakan fakta", "See fact checks")}</a>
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
