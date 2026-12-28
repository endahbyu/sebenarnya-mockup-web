import { Download } from 'lucide-react';
import { aboutContent } from '@/lib/about-content';
import { useLang } from '@/lib/useLang';
import { Button } from '@/components/ui';

// Logo section of Tentang Kami (/about-us/#logo): title and intro with one download for everything,
// the terms of use, then a card per file (preview + its three formats). Header › Tentang Kami › Logo links here.
export default function LogoKit({ headingLevel = 2 }) {
  const { lang, t } = useLang();
  const Title = `h${headingLevel}`;
  const Name = `h${headingLevel + 1}`;
  const { title, intro, zip, terms, items } = aboutContent(lang).logoPage;
  return (
    <section className="logo-kit" id="logo" aria-labelledby="logo-kit-title">
      <div className="logo-kit__head">
        <Title className="logo-kit-title" id="logo-kit-title">{title}</Title>
        <div className="logo-kit__aside">
          <p className="logo-kit-intro">{intro}</p>
          <Button size="sm" href={zip.file} download={zip.filename}>{zip.label}</Button>
        </div>
      </div>

      <div className="logo-kit-grid">
        <div className="logo-terms">
          <Name className="logo-terms__title">{terms.title}</Name>
          <p>{terms.intro}</p>
          <ol className="logo-terms__list">
            {terms.items.map((t) => <li key={t}>{t}</li>)}
          </ol>
        </div>

        {items.map((item) => (
          <article className="logo-card" key={item.name}>
            <div className="logo-card__preview">
              <img src={item.src} alt={`${item.name} Sebenarnya.my`} width={item.width} height={item.height} />
            </div>
            <div className="logo-card__download">
              <Name className="logo-card__title">{item.folderTitle}</Name>
              <div className="logo-card__formats">
                {item.formats.map((f) => (
                  <Button key={f.label} variant="outline" size="sm" iconEnd={Download} href={f.file} download={f.filename} aria-label={t(`Muat turun ${item.name} (${f.label})`, `Download ${item.name} (${f.label})`)}>
                    {f.label}
                  </Button>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
