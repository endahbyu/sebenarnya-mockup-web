"use client";

import { useRef, useState } from "react";
import { categories } from "@/lib/content";
import { Icon } from "./Icon";

export function CategoryNav() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);

  const pick = (i: number) => {
    setActive(i);
    const chip = list.current!.children[i] as HTMLElement;
    list.current!.scrollTo({ left: chip.offsetLeft - 60, behavior: "smooth" });
  };

  const next = () => {
    const i = (active + 1) % categories.length;
    pick(i);
    document.getElementById(`berita-${categories[i].id}`)?.scrollIntoView();
  };

  return (
    <nav className="cats" aria-label="Kategori berita">
      <div className="cats-in">
        <ul ref={list}>
          {categories.map((c, i) => (
            <li key={c.id}>
              <a href={`#berita-${c.id}`} aria-current={i === active || undefined} onClick={() => pick(i)}>{c.name}</a>
            </li>
          ))}
        </ul>
        <button className="cats-next" type="button" aria-label="Kategori seterusnya" onClick={next}>
          <Icon name="chevron-right" />
        </button>
      </div>
    </nav>
  );
}
