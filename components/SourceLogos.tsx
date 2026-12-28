"use client";

import { asset } from "@/lib/asset";
import { useLang } from "@/lib/useLang";

const logos = [
  { alt: "Kerajaan Malaysia", altEn: "Government of Malaysia", width: 45.953 },
  { alt: "MET Malaysia", altEn: "MET Malaysia", width: 80.672 },
  { alt: "Jabatan Pengangkutan Jalan Malaysia", altEn: "Road Transport Department Malaysia", width: 33.75 },
  { alt: "KTM", altEn: "KTM", width: 110.891 },
  { alt: "Jabatan Agama Islam Selangor", altEn: "Selangor Islamic Religious Department", width: 118.922 },
  { alt: "JPWP Kuala Lumpur", altEn: "Kuala Lumpur Education Department", width: 28.594 },
  { alt: "Jabatan Pendidikan Pulau Pinang", altEn: "Penang State Education Department", width: 26.672 },
  { alt: "Jabatan Pendaftaran Negara", altEn: "National Registration Department", width: 39.844 },
  { alt: "Negeri Pahang", altEn: "State of Pahang", width: 29.891 },
];

/** Agency logos gliding left without end: three equal sets, moved by exactly one set per loop. */
export function SourceLogos() {
  const { t } = useLang();
  return (
    <div className="sources">
      <h3>{t("Sumber kenyataan rasmi daripada agensi kerajaan", "Official statements sourced from government agencies")}</h3>
      <div className="sources-row">
        {[0, 1, 2].map((set) => (
          <ul key={set} aria-hidden={set > 0 || undefined}>
            {logos.map(({ alt, altEn, width }, i) => (
              <li key={alt}><img src={asset(`agency/rasmi-${i + 1}.png`)} alt={set ? "" : t(alt, altEn)} style={{ width }} /></li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
