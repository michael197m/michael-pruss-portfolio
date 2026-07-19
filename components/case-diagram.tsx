import type { CaseStudy } from "@/data/portfolio";

const labels = {
  tenancy: ["Tenant A", "Control plane", "Tenant B", "Device fleet"],
  workflow: ["Intent", "Validate", "Orchestrate", "Apply"],
  async: ["Publish", "Queue", "Workers", "Observe"],
} as const;

export function CaseDiagram({ variant }: { variant: CaseStudy["diagram"] }) {
  const steps = labels[variant];
  return (
    <div className={`case-diagram case-diagram--${variant}`} role="img" aria-label={`${steps.join(" to ")} system flow`}>
      <div className="case-diagram__rail" aria-hidden="true" />
      {steps.map((step, index) => (
        <div className="case-diagram__node" key={step}>
          <span className="case-diagram__index">0{index + 1}</span>
          <span>{step}</span>
        </div>
      ))}
    </div>
  );
}
