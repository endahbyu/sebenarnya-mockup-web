"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { flushSync } from "react-dom";
import { asset } from "@/lib/asset";
import { slides } from "@/lib/content";
import { useAutoplay } from "@/lib/useAutoplay";
import { Icon } from "./Icon";
import { SlidePause, SlideProgress } from "./SlideProgress";
import { TodoLink } from "./TodoLink";

const N = slides.length;
// Three copies of the slides make the loop endless: we live in the middle copy
// and silently return to it whenever a move ends in one of the outer copies.
const loop = [...slides, ...slides, ...slides];
const toMiddle = (at: number) => (at % N) + N;

type Position = { at: number; still: boolean };

export function HeroCarousel() {
  const [position, setPosition] = useState<Position>({ at: N + 1, still: true });
  const [dragging, setDragging] = useState(false);
  const hero = useRef<HTMLElement>(null);
  const { paused, togglePause, held, holdProps } = useAutoplay(hero);
  const track = useRef<HTMLDivElement>(null);
  const now = useRef(position);
  const drag = useRef({ x: 0, dx: 0, moved: false });
  const { at, still } = position;
  const current = at % N;

  const place = useCallback((next: Position) => {
    now.current = next;
    setPosition(next);
  }, []);

  const move = useCallback((by: number) => {
    const { at } = now.current;
    const start = toMiddle(at);
    if (start !== at) {
      flushSync(() => place({ at: start, still: true }));
      void track.current?.offsetWidth; // commit the jump before animating from it
    }
    place({ at: start + by, still: false });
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

  return (
    <section
      ref={hero}
      className="hero"
      aria-roledescription="karusel"
      aria-label="Semakan pilihan"
      {...holdProps}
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
          if (e.target === e.currentTarget && at !== toMiddle(at)) place({ at: toMiddle(at), still: true });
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
        <SlidePause paused={paused} onClick={togglePause} />
        <SlideProgress
          labels={slides.map((s) => s.title.join(" "))}
          current={current}
          held={held || dragging}
          onPick={(i) => move(i - current)}
          onDone={() => move(1)}
        />
      </div>
    </section>
  );
}
