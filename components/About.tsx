import { asset } from "@/lib/asset";
import { SourceLogos } from "./SourceLogos";

export function About() {
  return (
    <section className="about" id="tentang" aria-labelledby="about-h">
      <div className="wrap">
        <div className="about-card">
          <div className="about-intro">
            <h2 id="about-h">Sebenarnya.my ialah pilihan rakyat Malaysia</h2>
            <p>Pusat semakan fakta MCMC sejak 2017. Menjadi platform semakan fakta yang dipercayai dan rujukan utama rakyat Malaysia untuk maklumat yang sahih dan tepat.</p>
          </div>
          <picture className="about-photo">
            <source media="(max-width:899px)" srcSet={asset("img/tentang-mobile.jpg")} />
            <img src={asset("img/galeri-2.jpg")} alt="" loading="lazy" />
          </picture>
          <dl className="stats">
            <div><dt>456+ <small>juta</small></dt><dd>Lawatan sebulan sejak pelancaran pada Mac 2017.</dd></div>
            <div><dt>4,135</dt><dd>Artikel diterbitkan sejak Mac 2017 sehingga 15 Nov 2026.</dd></div>
            <div><dt>253,493</dt><dd>Mesej diproses oleh AIFA Chatbot setakat 15 Nov 2026.</dd></div>
            <div><dt>20+</dt><dd>Bersama lebih dari 20 agensi kerajaan</dd></div>
          </dl>
        </div>
      </div>
      <SourceLogos />
    </section>
  );
}
