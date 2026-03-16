import Link from "next/link";

export default function NewWorkspacePage() {
  return (
    <main className="landing-page">
      <section className="landing-card">
        <span className="eyebrow">Workspace Creation</span>
        <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", margin: "18px 0 12px" }}>
          Name your workspace
        </h1>
        <p className="muted" style={{ maxWidth: 620, lineHeight: 1.7 }}>
          The first evidence-backed workspace in this clone. In the full app this is
          where the system would ingest website, calls, business knowledge, and
          financial context before moving into Truth.
        </p>
        <div className="surface-card" style={{ marginTop: 24 }}>
          <div className="mission-form">
            <label>
              Workspace name
              <input defaultValue="Cook Demo Workspace" />
            </label>
            <label>
              Business context
              <textarea
                defaultValue="AI business operating system clone based on analyzed Cook.ai demo evidence."
                rows={4}
              />
            </label>
          </div>
          <div className="cta-row" style={{ marginTop: 20 }}>
            <Link className="button-primary" href="/workspaces/demo-cook/truth">
              Continue into Truth
            </Link>
            <Link className="button-secondary" href="/">
              Back
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

