import { useRef, useState, type KeyboardEvent } from 'react';
import { SHOWCASE } from '../data/content';
import { publicPath } from '../config';
import { SectionHead } from './SectionHead';

export function Experience() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const count = SHOWCASE.length;
  const item = SHOWCASE[active];

  const select = (index: number) => {
    setActive(index);
    tabRefs.current[index]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    switch (event.key) {
      case 'ArrowRight':
        event.preventDefault();
        select((index + 1) % count);
        break;
      case 'ArrowLeft':
        event.preventDefault();
        select((index - 1 + count) % count);
        break;
      case 'Home':
        event.preventDefault();
        select(0);
        break;
      case 'End':
        event.preventDefault();
        select(count - 1);
        break;
    }
  };

  return (
    <section id="trai-nghiem" className="section section-alt" aria-labelledby="trai-nghiem-title">
      <div className="container">
        <SectionHead
          id="trai-nghiem-title"
          eyebrow="TRẢI NGHIỆM"
          title="Xem bên trong launcher"
          lead="Ảnh chụp thật từ thiết bị Android. Dùng phím mũi tên để chuyển giữa các khu vực."
        />

        <div className="tabs" role="tablist" aria-label="Khu vực của ứng dụng">
          {SHOWCASE.map((tab, i) => (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`tab-${tab.id}`}
              type="button"
              role="tab"
              className="tab"
              aria-selected={i === active}
              aria-controls="experience-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(event) => onKeyDown(event, i)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <figure
          id="experience-panel"
          className="showcase"
          role="tabpanel"
          aria-labelledby={`tab-${item.id}`}
          tabIndex={0}
        >
          <img
            key={item.id}
            className="showcase-img"
            src={publicPath(item.src)}
            width={1404}
            height={648}
            alt={item.alt}
            loading="lazy"
            decoding="async"
          />
          <figcaption>{item.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
