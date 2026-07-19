type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: string;
  light?: boolean;
};

export function SectionHeading({ index, eyebrow, title, light = false }: SectionHeadingProps) {
  return (
    <header className={`section-heading${light ? " section-heading--light" : ""}`}>
      <div className="section-heading__meta">
        <span>{index}</span>
        <span>{eyebrow}</span>
      </div>
      <h2>{title}</h2>
    </header>
  );
}
