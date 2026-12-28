"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, type FocusEvent } from "react";
import type { Featured } from "@/lib/content";
import { useLang } from "@/lib/useLang";
import { Icon } from "./Icon";

// The strip never runs out: the checks are repeated, only the second set is read out and reached
// with Tab, and the scroll position returns to that set whenever it comes to rest outside it.
const SETS = 4;
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function FeaturedStrip({ featured }: { featured: Featured[] }) {
  const { t, href } = useLang();
  const count = featured.length;
  const strip = useRef<HTMLUListElement>(null);
  const goal = useRef<number | null>(null); // where a button press is scrolling to

  const measure = useCallback(() => {
    const el = strip.current!;
    const cards = el.children as unknown as HTMLElement[];
    const style = getComputedStyle(cards[0]);
    // Same line the CSS snaps to: the page gutter, or the card's text on a phone
    const inset = parseFloat(getComputedStyle(el).scrollPaddingLeft) + (parseFloat(style.scrollMarginLeft) || 0);
    const size = cards[1].offsetLeft - cards[0].offsetLeft;
    return { el, size, set: size * count, inset };
  }, [count]);

  /** Back to the same card in the second set; the picture does not change. */
  const recentre = useCallback(() => {
    const { el, set, inset } = measure();
    const from = set - inset;
    const at = goal.current ?? el.scrollLeft;
    const shift = Math.floor((at - from + 1) / set) * set;
    if (!shift) return;
    if (goal.current !== null) goal.current -= shift;
    el.scrollTo({ left: el.scrollLeft - shift, behavior: "instant" });
  }, [measure]);

  useBrowserLayoutEffect(() => {
    const { el, set, inset } = measure();
    el.scrollTo({ left: set - inset, behavior: "instant" });
    let rest = 0;
    const onScroll = () => {
      window.clearTimeout(rest);
      rest = window.setTimeout(() => {
        goal.current = null;
        recentre();
      }, 150);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(rest);
      el.removeEventListener("scroll", onScroll);
    };
  }, [measure, recentre]);

  const step = (dir: 1 | -1) => {
    recentre();
    const { el, size } = measure();
    goal.current = (goal.current ?? el.scrollLeft) + dir * size;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: goal.current, behavior: calm ? "instant" : "smooth" });
  };

  // Tab onto a card cut off by the edge: snapping would undo the browser's own small scroll
  const reveal = (e: FocusEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const { left, right } = card.getBoundingClientRect();
    if (!card.matches(":focus-visible") || (left >= 0 && right <= window.innerWidth)) return;
    card.parentElement!.scrollIntoView({ block: "nearest", inline: "start", behavior: "instant" });
  };

  return (
    <section className="featured" aria-labelledby="featured-h">
      <div className="featured-head">
        <h2 id="featured-h">{t("Semakan fakta pilihan", "Featured fact checks")}</h2>
      </div>
      <ul className="featured-strip" ref={strip}>
        {Array.from({ length: SETS }, (_, set) =>
          featured.map((item) => (
            <li key={`${set}-${item.slug}`} aria-hidden={set !== 1 || undefined}>
              <a href={href(`/article/${item.slug}/`)} tabIndex={set === 1 ? undefined : -1} onFocus={reveal}>
                <p className={`featured-v featured-${item.kind}`}><span>{item.label}</span> · {item.agency}</p>
                <h3>{item.title}</h3>
                <p className="featured-t">{item.text}</p>
              </a>
            </li>
          )),
        )}
      </ul>
      <div className="featured-nav row-btns">
        <button className="page-btn" type="button" aria-label={t("Semakan pilihan: sebelumnya", "Featured checks: previous")} onClick={() => step(-1)}><Icon name="chevron-left" /></button>
        <button className="page-btn" type="button" aria-label={t("Semakan pilihan: seterusnya", "Featured checks: next")} onClick={() => step(1)}><Icon name="chevron-right" /></button>
      </div>
    </section>
  );
}
