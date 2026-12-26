"use client";

import { useState } from "react";
import { asset } from "@/lib/asset";
import { Icon } from "./Icon";

const logos = [
  { alt: "Kerajaan Malaysia", width: 45.953 },
  { alt: "MET Malaysia", width: 80.672 },
  { alt: "Jabatan Pengangkutan Jalan Malaysia", width: 33.75 },
  { alt: "KTM", width: 110.891 },
  { alt: "Jabatan Agama Islam Selangor", width: 118.922 },
  { alt: "JPWP Kuala Lumpur", width: 28.594 },
  { alt: "Jabatan Pendidikan Pulau Pinang", width: 26.672 },
  { alt: "Jabatan Pendaftaran Negara", width: 39.844 },
  { alt: "Caltex", width: 34.703 },
  { alt: "Negeri Pahang", width: 29.891 },
];

/** Agency logos gliding left without end: three equal sets, moved by exactly one set per loop. */
export function SourceLogos() {
  const [paused, setPaused] = useState(false);
  return (
    <div className={`sources${paused ? " is-paused" : ""}`}>
      <div className="sources-head">
        <h3>Sumber kenyataan rasmi daripada agensi kerajaan</h3>
        <button type="button" aria-label={paused ? "Gerakkan logo agensi" : "Jeda logo agensi"} onClick={() => setPaused(!paused)}>
          <Icon name={paused ? "play" : "pause"} />
        </button>
      </div>
      <div className="sources-row">
        {[0, 1, 2].map((set) => (
          <ul key={set} aria-hidden={set > 0 || undefined}>
            {logos.map(({ alt, width }, i) => (
              <li key={alt}><img src={asset(`agency/rasmi-${i + 1}.png`)} alt={set ? "" : alt} style={{ width }} /></li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
