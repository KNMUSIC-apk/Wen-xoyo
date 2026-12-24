interface SectionHeadProps {
  id: string;
  title: string;
  lead?: string;
}

export function SectionHead({ id, title, lead }: SectionHeadProps) {
  return (
    <header className="section-head">
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {lead && <p className="section-lead">{lead}</p>}
    </header>
  );
}
