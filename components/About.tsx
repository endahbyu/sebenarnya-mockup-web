import { asset } from "@/lib/asset";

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
      <div className="sources">
        <h3>Sumber kenyataan rasmi daripada agensi kerajaan</h3>
        <ul>
          <li><img src={asset("agency/rasmi-1.png")} alt="Kerajaan Malaysia" style={{ width: 45.953 }} /></li>
          <li><img src={asset("agency/rasmi-2.png")} alt="MET Malaysia" style={{ width: 80.672 }} /></li>
          <li><img src={asset("agency/rasmi-3.png")} alt="Jabatan Pengangkutan Jalan Malaysia" style={{ width: 33.75 }} /></li>
          <li><img src={asset("agency/rasmi-4.png")} alt="KTM" style={{ width: 110.891 }} /></li>
          <li><img src={asset("agency/rasmi-5.png")} alt="Jabatan Agama Islam Selangor" style={{ width: 118.922 }} /></li>
          <li><img src={asset("agency/rasmi-6.png")} alt="JPWP Kuala Lumpur" style={{ width: 28.594 }} /></li>
          <li><img src={asset("agency/rasmi-7.png")} alt="Jabatan Pendidikan Pulau Pinang" style={{ width: 26.672 }} /></li>
          <li><img src={asset("agency/rasmi-8.png")} alt="Jabatan Pendaftaran Negara" style={{ width: 39.844 }} /></li>
          <li><img src={asset("agency/rasmi-9.png")} alt="Caltex" style={{ width: 34.703 }} /></li>
          <li><img src={asset("agency/rasmi-10.png")} alt="Negeri Pahang" style={{ width: 29.891 }} /></li>
        </ul>
      </div>
    </section>
  );
}
