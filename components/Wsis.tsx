"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { asset } from "@/lib/asset";
import { gallery } from "@/lib/content";
import { useAutoplay } from "@/lib/useAutoplay";
import { SlidePause, SlideProgress } from "./SlideProgress";

const N = gallery.length;

export function Wsis() {
  // `from` is the slide on its way out, `dir` the side the new one comes from.
  const [{ at, from, dir }, setSlide] = useState({ at: 0, from: -1, dir: 1 });
  const photo = useRef<HTMLDivElement>(null);
  const thumbs = useRef<HTMLUListElement>(null);
  const swipe = useRef(0);
  const { paused, togglePause, held, holdProps } = useAutoplay(photo);

  const show = (to: number, dir: number) => setSlide((s) => (s.at === to ? s : { at: to, from: s.at, dir }));
  const step = (dir: 1 | -1) => show((at + dir + N) % N, dir);
  const pick = (i: number) => show(i, i > at ? 1 : -1);

  useEffect(() => {
    const list = thumbs.current!;
    const thumb = list.querySelector<HTMLElement>("[aria-current]")?.parentElement;
    list.scrollTo({ left: thumb ? thumb.offsetLeft - (list.clientWidth - thumb.offsetWidth) / 2 : 0, behavior: "smooth" });
  }, [at]);

  return (
    <section className="wsis" aria-labelledby="wsis-h">
      <div className="wrap wsis-in">
        <div
          ref={photo}
          className="wsis-photo"
          role="group"
          aria-roledescription="karusel"
          aria-label="Galeri pencapaian"
          {...holdProps}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
          onPointerDown={(e) => { swipe.current = e.clientX; }}
          onPointerUp={(e) => {
            const dx = e.clientX - swipe.current;
            if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
          }}
          onDragStart={(e) => e.preventDefault()}
        >
          {gallery.map((slide, i) => (
            <div
              key={slide.image}
              className={`wsis-slide${i === at ? " on" : i === from ? " off" : ""}${slide.poster ? " poster" : ""}`}
              style={{ "--dir": dir } as CSSProperties}
              aria-hidden={i !== at}
            >
              <img src={asset(`img/${slide.image}`)} alt={slide.alt} loading="lazy" />
              {i === 0 && (
                <div className="wsis-cap" aria-hidden="true"><p>WSIS Prizes 2026, Geneva</p><p className="wsis-cap-t">Sebenarnya.my diiktiraf di WSIS Prizes 2026</p></div>
              )}
            </div>
          ))}
          <SlidePause paused={paused} onClick={togglePause} />
          <SlideProgress labels={gallery.map((s) => s.alt)} current={at} held={held} onPick={pick} onDone={() => step(1)} />
        </div>
        <div className="wsis-text">
          <p className="small">WSIS Prizes 2026, Geneva</p>
          <h2 id="wsis-h">Sebenarnya.my diiktiraf <br />di WSIS Prizes 2026</h2>
          <p>Sebenarnya.my, portal semakan fakta rasmi Malaysia yang dibangunkan oleh MCMC, dinamakan <strong>Champion Project di WSIS Prizes 2026</strong> bagi kategori Media (Action Line C9) di Geneva, Switzerland pada Julai 2026.</p>
          <p>Pengiktirafan ini mencerminkan komitmen berterusan MCMC dalam memperkukuh kepercayaan digital melalui maklumat sahih, semakan fakta yang berwibawa dan kerjasama dengan agensi kerajaan.</p>
          <ul className="thumbs" ref={thumbs} aria-label="Galeri">
            {gallery.slice(1).map((slide, i) => (
              <li key={slide.image}>
                <button type="button" aria-label={`Tunjuk: ${slide.alt}`} aria-current={at === i + 1 || undefined} onClick={() => pick(i + 1)}>
                  <img src={asset(`img/${slide.image}`)} alt="" loading="lazy" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
