import { LandingSection } from "@cook-clone/contracts";

export function LandingPagePreview({
  eyebrow,
  headline,
  subheadline,
  sections
}: Readonly<{
  eyebrow: string;
  headline: string;
  subheadline: string;
  sections: LandingSection[];
}>) {
  return (
    <section className="preview-panel">
      <div className="landing-preview">
        <div className="landing-preview-hero">
          <span className="eyebrow">{eyebrow}</span>
          <h2 style={{ marginBottom: 10 }}>{headline}</h2>
          <p className="muted" style={{ fontSize: 17, lineHeight: 1.6 }}>
            {subheadline}
          </p>
          <div className="cta-row" style={{ marginTop: 18 }}>
            <span className="button-primary">Deploy now</span>
            <span className="button-secondary">Edit first</span>
          </div>
        </div>
        {sections.map((section) => (
          <article className="surface-card" key={section.title}>
            <h3 style={{ marginTop: 0 }}>{section.title}</h3>
            <p className="muted" style={{ marginBottom: 0 }}>{section.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

