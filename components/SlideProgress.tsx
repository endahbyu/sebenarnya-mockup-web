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
  return (
    <ol className={`slide-progress${held ? " is-held" : ""}`} aria-label="Pilih slaid">
      {labels.map((label, i) => (
        <li key={label}>
          <button
            type="button"
            className="slide-progress__segment"
            aria-label={`Slaid ${i + 1} daripada ${labels.length}: ${label}`}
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
  return (
    <button className="slide-pause" type="button" aria-label={paused ? "Mainkan karusel" : "Jeda karusel"} onClick={onClick}>
      <Icon name={paused ? "play" : "pause"} />
    </button>
  );
}
