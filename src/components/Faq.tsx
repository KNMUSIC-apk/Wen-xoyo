import { FAQ_ITEMS } from '../data/content';
import { SectionHead } from './SectionHead';

export function Faq() {
  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className="container">
        <SectionHead id="faq-title" title="Câu hỏi thường gặp" />
        <div className="faq-list">
          {FAQ_ITEMS.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
