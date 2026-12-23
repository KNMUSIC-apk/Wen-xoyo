interface SectionHeadProps {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
}

export function SectionHead({ id, eyebrow, title, lead }: SectionHeadProps) {
  return (
    <header className="section-head">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {lead && <p className="section-lead">{lead}</p>}
    </header>
  );
}
