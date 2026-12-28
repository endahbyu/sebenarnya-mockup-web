"use client";

import { asset } from "@/lib/asset";
import { useLang } from "@/lib/useLang";

export function CtaBanner() {
  const { t, href } = useLang();
  return (
    <section className="cta wrap" id="salur" aria-labelledby="cta-h">
      <div className="cta-in">
        <img src={asset("img/cta.jpg")} alt="" loading="lazy" />
        <div className="cta-text">
          <h2 id="cta-h">{t("Tidak pasti", "Not sure?")} <br />{t("Jangan kongsi", "Don't share")}</h2>
          <p>{t("Ragu dengan sesuatu mesej? Hantar kepada kami dan kami semak dengan agensi berkaitan.", "Doubt a message? Send it to us and we will check it with the relevant agency.")}</p>
        </div>
        <a className="btn btn-white" href={href("/submit-claim/")}>{t("Salur Kepada Kami", "Report a Claim")}</a>
      </div>
    </section>
  );
}
