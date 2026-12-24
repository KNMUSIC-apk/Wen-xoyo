import { QUICK_FACTS } from '../data/content';

export function QuickFacts() {
  return (
    <section className="quick-facts" aria-label="Thông tin nhanh">
      <div className="container facts-grid">
        {QUICK_FACTS.map((fact) => (
          <dl key={fact.label} className="fact">
            <dt>{fact.label}</dt>
            <dd className="fact-value">{fact.value}</dd>
            <dd className="fact-detail">{fact.detail}</dd>
          </dl>
        ))}
      </div>
    </section>
  );
}
