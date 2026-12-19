interface SectionHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  centered?: boolean;
}

export function SectionHeader({ title, subtitle, centered = false }: SectionHeaderProps) {
  if (centered) {
    return (
      <div className="section-header" data-reveal>
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="section-desc">{subtitle}</p>}
      </div>
    );
  }

  return (
    <div className="section__header" data-reveal>
      <h2 className="section__title">{title}</h2>
      {subtitle && <p className="section__subtitle">{subtitle}</p>}
    </div>
  );
}
