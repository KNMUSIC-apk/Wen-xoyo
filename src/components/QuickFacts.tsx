import { QUICK_FACTS } from '../data/content';
import { Reveal } from './Reveal';

export function QuickFacts() {
  return (
    <section className="quick-facts" aria-label="Thông tin nhanh">
      <div className="container facts-grid">
        {QUICK_FACTS.map((fact, i) => (
          <Reveal key={fact.label} delay={i * 70}>
            <dl className="fact">
              <dt>{fact.label}</dt>
              <dd className="fact-value">{fact.value}</dd>
              <dd className="fact-detail">{fact.detail}</dd>
            </dl>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
