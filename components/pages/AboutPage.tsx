import type { Metadata } from "next";
import AboutUs from "@/components/about/AboutUs";
import PageEnter from "@/components/PageEnter";
import SmoothScroll from "@/components/SmoothScroll";
import { CtaBanner } from "@/components/CtaBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "@/app/about.css";
import "@/app/ui.css";
import { pick, type Lang } from "@/lib/lang";
import ClaimForm from "@/components/claim/ClaimForm";
import Chatbot from "@/components/aifa/Chatbot";

export const aboutMetadata = (lang: Lang): Metadata =>
  pick(
    lang,
    {
      title: "Tentang Kami | Sebenarnya.my",
      description: "Portal semakan fakta rasmi Malaysia, sejak 2017.",
    },
    {
      title: "About Us | Sebenarnya.my",
      description: "Malaysia's official fact-checking portal, since 2017.",
    },
  );

export default function AboutPage({ lang }: { lang: Lang }) {
  return (
    <>
      <a className="skip" href="#utama">{pick(lang, "Terus ke kandungan", "Skip to content")}</a>
      <Header current="about" />
      <main id="utama">
        <div className="ui-scope about-page">
          <SmoothScroll />
          <AboutUs />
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
