"use client";

import { useLang } from "@/lib/useLang";
import { Icon } from "./Icon";

type Props = {
  labels: string[];
  current: number;
  held: boolean;
  onPick: (index: number) => void;
  /** The current line is full: time for the next slide. */
  onDone: () => void;
};

export function SlideProgress({ labels, current, held, onPick, onDone }: Props) {
  const { t } = useLang();
  return (
    <ol className={`slide-progress${held ? " is-held" : ""}`} aria-label={t("Pilih slaid", "Choose a slide")}>
      {labels.map((label, i) => (
        <li key={label}>
          <button
            type="button"
            className="slide-progress__segment"
            aria-label={t(`Slaid ${i + 1} daripada ${labels.length}: ${label}`, `Slide ${i + 1} of ${labels.length}: ${label}`)}
            aria-current={i === current || undefined}
            data-past={i < current || undefined}
            onClick={() => i !== current && onPick(i)}
            onAnimationEnd={onDone}
          />
        </li>
      ))}
    </ol>
  );
}

export function SlidePause({ paused, onClick }: { paused: boolean; onClick: () => void }) {
  const { t } = useLang();
  return (
    <button className="slide-pause" type="button" aria-label={paused ? t("Mainkan karusel", "Play carousel") : t("Jeda karusel", "Pause carousel")} onClick={onClick}>
      <Icon name={paused ? "play" : "pause"} />
    </button>
  );
}
