import { asset } from "@/lib/asset";

export function Wsis() {
  return (
    <section className="wsis" aria-labelledby="wsis-h">
      <div className="wrap wsis-in">
        <div className="wsis-photo">
          <img src={asset("img/wsis.jpg")} alt="Wakil Sebenarnya.my dan penerima lain di pentas WSIS Prizes 2026" loading="lazy" />
          <div className="wsis-cap" aria-hidden="true"><p>WSIS Prizes 2026, Geneva</p><p className="wsis-cap-t">Sebenarnya.my diiktiraf di WSIS Prizes 2026</p></div>
        </div>
        <div className="wsis-text">
          <p className="small">WSIS Prizes 2026, Geneva</p>
          <h2 id="wsis-h">Sebenarnya.my diiktiraf di WSIS Prizes 2026</h2>
          <p>Sebenarnya.my, portal semakan fakta rasmi Malaysia yang dibangunkan oleh MCMC, dinamakan <strong>Champion Project di WSIS Prizes 2026</strong> bagi kategori Media (Action Line C9) di Geneva, Switzerland pada Julai 2026.</p>
          <p>Pengiktirafan ini mencerminkan komitmen berterusan MCMC dalam memperkukuh kepercayaan digital melalui maklumat sahih, semakan fakta yang berwibawa dan kerjasama dengan agensi kerajaan.</p>
          <ul className="thumbs" tabIndex={0} aria-label="Galeri">
            <li><img src={asset("img/galeri-1.jpg")} alt="Poster Apa itu AIFA?" loading="lazy" /></li>
            <li><img src={asset("img/galeri-2.jpg")} alt="Dua orang melihat telefon bersama" loading="lazy" /></li>
            <li><img src={asset("img/galeri-3.jpg")} alt="Poster cara semak maklumat dengan AIFA" loading="lazy" /></li>
            <li><img src={asset("img/galeri-4.jpg")} alt="Seorang lelaki memegang telefon" loading="lazy" /></li>
            <li><img src={asset("img/galeri-5.jpg")} alt="Dua orang melihat tablet bersama" loading="lazy" /></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
