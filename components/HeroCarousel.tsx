"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { flushSync } from "react-dom";
import { asset } from "@/lib/asset";
import { slides } from "@/lib/content";
import { Icon } from "./Icon";
import { TodoLink } from "./TodoLink";

const N = slides.length;
// Three copies of the slides make the loop endless: we live in the middle copy
// and silently return to it whenever a move ends in one of the outer copies.
const loop = [...slides, ...slides, ...slides];
const toMiddle = (at: number) => (at % N) + N;

// `turn` counts moves, so the progress fill restarts on a move but not on a silent return.
type Position = { at: number; still: boolean; turn: number };

export function HeroCarousel() {
  const [position, setPosition] = useState<Position>({ at: N + 1, still: true, turn: 0 });
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [dragging, setDragging] = useState(false);
  const hero = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const now = useRef(position);
  const drag = useRef({ x: 0, dx: 0, moved: false });
  const { at, still, turn } = position;
  const current = at % N;

  const place = useCallback((next: Position) => {
    now.current = next;
    setPosition(next);
  }, []);

  const move = useCallback((by: number) => {
    const { at, turn } = now.current;
    const start = toMiddle(at);
    if (start !== at) {
      flushSync(() => place({ at: start, still: true, turn }));
      void track.current?.offsetWidth; // commit the jump before animating from it
    }
    place({ at: start + by, still: false, turn: turn + 1 });
  }, [place]);

  // React's wheel listener is passive; this one has to stop the browser's back/forward swipe.
  useEffect(() => {
    const el = hero.current!;
    let lockedUntil = 0;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (Math.abs(e.deltaX) < 12 || e.timeStamp < lockedUntil) return;
      lockedUntil = e.timeStamp + 700;
      move(e.deltaX > 0 ? 1 : -1);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [move]);

  useEffect(() => {
    if (!dragging) return;
    const el = track.current!;
    const onMove = (e: globalThis.PointerEvent) => {
      const d = drag.current;
      d.dx = e.clientX - d.x;
      if (Math.abs(d.dx) <= 6) return;
      d.moved = true;
      el.style.transition = "none";
      el.style.setProperty("--drag", `${d.dx}px`);
    };
    const onEnd = () => {
      el.style.transition = "";
      el.style.setProperty("--drag", "0px");
      setDragging(false);
      const { dx } = drag.current;
      if (Math.abs(dx) > 60) move(dx < 0 ? 1 : -1);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onEnd);
    window.addEventListener("pointercancel", onEnd);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onEnd);
      window.removeEventListener("pointercancel", onEnd);
    };
  }, [dragging, move]);

  const onPointerDown = (e: PointerEvent) => {
    drag.current = { x: e.clientX, dx: 0, moved: false };
    if (e.button === 0) setDragging(true);
  };

  const held = paused || hover || focus || dragging;

  return (
    <section
      ref={hero}
      className={`hero${held ? " held" : ""}`}
      aria-roledescription="karusel"
      aria-label="Semakan pilihan"
      onPointerEnter={(e) => setHover(e.pointerType === "mouse")}
      onPointerLeave={() => setHover(false)}
      onFocus={(e) => setFocus(e.target.matches(":focus-visible"))}
      onBlur={() => setFocus(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
    >
      <div
        ref={track}
        className={`hero-track${still ? " still" : ""}`}
        style={{ "--i": at } as CSSProperties}
        onPointerDown={onPointerDown}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => {
          if (!drag.current.moved) return;
          drag.current.moved = false;
          e.preventDefault();
          e.stopPropagation();
        }}
        onTransitionEnd={(e) => {
          if (e.target === e.currentTarget && at !== toMiddle(at)) place({ at: toMiddle(at), still: true, turn });
        }}
      >
        {loop.map((slide, k) => {
          const on = k === at;
          return (
            <article
              key={k}
              className={`slide${on ? " on" : ""}`}
              aria-hidden={!on}
              aria-roledescription="slaid"
              aria-label={`${(k % N) + 1} daripada ${N}`}
              onClick={() => !on && move(k - at)}
            >
              <img src={asset(`img/${slide.image}`)} alt="" />
              <div className="slide-c">
                <p className="slide-v">
                  <Icon name={`dot-${slide.kind}-media`} size={10} />
                  <span>{slide.label}</span> <span>· {slide.agency}</span>
                </p>
                <h2>{slide.title[0]} <br />{slide.title[1]}</h2>
                <TodoLink className="btn btn-media" tabIndex={on ? 0 : -1}>
                  {slide.cta} <Icon name="arrow-right" />
                </TodoLink>
              </div>
            </article>
          );
        })}
      </div>

      <div className="hero-controls">
        <button className="slide-pause" type="button" aria-label={paused ? "Mainkan karusel" : "Jeda karusel"} onClick={() => setPaused(!paused)}>
          <Icon name={paused ? "play" : "pause"} />
        </button>
        <div className="slide-p">
          {slides.map((slide, i) => (
            <button
              key={slide.image}
              type="button"
              aria-label={`Slaid ${i + 1}: ${slide.title.join(" ")}`}
              aria-current={i === current}
              onClick={() => i !== current && move(i - current)}
            >
              {i < current && <i className="done" />}
              {i === current && <i key={turn} className="now" onAnimationEnd={() => move(1)} />}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
