export function RunStatus({
  steps,
  title
}: Readonly<{
  steps: string[];
  title: string;
}>) {
  return (
    <section className="surface-card">
      <div className="section-header">
        <h2 className="section-title">{title}</h2>
        <span className="muted">durable run framing</span>
      </div>
      <div className="run-status-list" style={{ marginTop: 18 }}>
        {steps.map((step) => (
          <div className="run-step" key={step}>
            <span className="dot" />
            <span>{step}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

