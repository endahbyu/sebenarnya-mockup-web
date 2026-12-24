import { asset } from "@/lib/asset";
import { TodoLink } from "./TodoLink";

export function CtaBanner() {
  return (
    <section className="cta wrap" id="salur" aria-labelledby="cta-h">
      <div className="cta-in">
        <img src={asset("img/cta.jpg")} alt="" loading="lazy" />
        <div className="cta-text">
          <h2 id="cta-h">Tidak pasti?<br />Jangan kongsi.</h2>
          <p>Ragu dengan sesuatu mesej? Hantar kepada kami dan kami semak dengan agensi berkaitan.</p>
        </div>
        <TodoLink className="btn btn-white">Salur Kepada Kami</TodoLink>
      </div>
    </section>
  );
}
