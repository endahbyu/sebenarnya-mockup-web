"use client";

import { asset } from "@/lib/asset";
import { useLang } from "@/lib/useLang";
import { SourceLogos } from "./SourceLogos";

export function About() {
  const { t } = useLang();
  return (
    <section className="about" id="tentang" aria-labelledby="about-h">
      <div className="wrap">
        <div className="about-card">
          <div className="about-intro">
            <h2 id="about-h">{t("Sebenarnya.my ialah pilihan rakyat Malaysia", "Sebenarnya.my is the choice of Malaysians")}</h2>
            <p>{t(
              "Pusat semakan fakta MCMC sejak 2017. Menjadi platform semakan fakta yang dipercayai dan rujukan utama rakyat Malaysia untuk maklumat yang sahih dan tepat.",
              "MCMC's fact-checking centre since 2017. A trusted fact-checking platform and the main reference for Malaysians for verified, accurate information.",
            )}</p>
          </div>
          <picture className="about-photo">
            <source media="(max-width:899px)" srcSet={asset("img/tentang-mobile.jpg")} />
            <img src={asset("img/galeri-2.jpg")} alt="" loading="lazy" />
          </picture>
          <dl className="stats">
            <div><dt>456+ <small>{t("juta", "million")}</small></dt><dd>{t("Lawatan sebulan sejak pelancaran pada Mac 2017.", "Monthly visits since the launch in March 2017.")}</dd></div>
            <div><dt>4,135</dt><dd>{t("Artikel diterbitkan sejak Mac 2017 sehingga 15 Nov 2026.", "Articles published from March 2017 to 15 Nov 2026.")}</dd></div>
            <div><dt>253,493</dt><dd>{t("Mesej diproses oleh AIFA Chatbot setakat 15 Nov 2026.", "Messages processed by the AIFA Chatbot as of 15 Nov 2026.")}</dd></div>
            <div><dt>20+</dt><dd>{t("Bersama lebih dari 20 agensi kerajaan", "Working with more than 20 government agencies")}</dd></div>
          </dl>
        </div>
      </div>
      <SourceLogos />
    </section>
  );
}
