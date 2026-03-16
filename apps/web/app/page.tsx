import Link from "next/link";

export default function HomePage() {
  return (
    <main className="landing-page">
      <section className="landing-card">
        <span className="eyebrow">First Parity Milestone</span>
        <div className="landing-grid">
          <div>
            <h1 style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", margin: "16px 0 12px" }}>
              Cook clone shell for the exact app rebuild.
            </h1>
            <p className="muted" style={{ fontSize: 18, lineHeight: 1.6 }}>
              This milestone focuses on high-confidence parity first: workspace shell,
              stage navigation, research, offer, landing-page preview, white-label,
              campaign analytics, and mission intake.
            </p>
            <div className="cta-row" style={{ marginTop: 24 }}>
              <Link className="button-primary" href="/workspaces/new">
                Create workspace
              </Link>
              <Link className="button-secondary" href="/workspaces/demo-cook/truth">
                Open demo workspace
              </Link>
            </div>
          </div>
          <div className="surface-card">
            <h2 style={{ marginTop: 0 }}>Milestone includes</h2>
            <div className="two-col-list">
              <span className="chip">Shell</span>
              <span className="chip">Truth</span>
              <span className="chip">Offer</span>
              <span className="chip">Attention</span>
              <span className="chip">White Label</span>
              <span className="chip">Campaigns</span>
              <span className="chip">Missions</span>
              <span className="chip">Artifacts</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

