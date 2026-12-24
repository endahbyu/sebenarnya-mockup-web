import type { Metadata } from "next";
import AboutUs from "@/components/about/AboutUs";
import PageEnter from "@/components/PageEnter";
import SmoothScroll from "@/components/SmoothScroll";
import { CtaBanner } from "@/components/CtaBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./about.css";
import "../ui.css";
import ClaimForm from "@/components/claim/ClaimForm";
import Chatbot from "@/components/aifa/Chatbot";

export const metadata: Metadata = {
  title: "Tentang Kami | Sebenarnya.my",
  description: "Portal semakan fakta rasmi Malaysia, sejak 2017.",
};

export default function AboutPage() {
  return (
    <>
      <a className="skip" href="#utama">Terus ke kandungan</a>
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
