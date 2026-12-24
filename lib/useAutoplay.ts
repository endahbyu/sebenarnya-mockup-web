import { useEffect, useState, type FocusEvent, type PointerEvent, type RefObject } from "react";

/** When a carousel must wait: paused by its button, hovered, focused by keyboard, or off screen. */
export function useAutoplay(root: RefObject<HTMLElement | null>) {
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.3 });
    watch.observe(root.current!);
    return () => watch.disconnect();
  }, [root]);

  return {
    paused,
    togglePause: () => setPaused(!paused),
    held: paused || hover || focus || !seen,
    holdProps: {
      onPointerEnter: (e: PointerEvent) => setHover(e.pointerType === "mouse"),
      onPointerLeave: () => setHover(false),
      onFocus: (e: FocusEvent) => setFocus(e.target.matches(":focus-visible")),
      onBlur: () => setFocus(false),
    },
  };
}
