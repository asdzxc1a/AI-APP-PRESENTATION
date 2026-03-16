import Link from "next/link";

const launchTiles = [
  {
    href: "launch/white-label",
    title: "White Label",
    body: "Theme, branding, flow editor, API keys, and custom domain surfaces."
  },
  {
    href: "launch/campaigns",
    title: "Campaigns",
    body: "Read-only analytics view for the first milestone with campaign metrics and a media table."
  },
  {
    href: "launch/missions",
    title: "Missions",
    body: "Mission intake and recurring workflow setup with durable artifact framing."
  }
];

export default async function LaunchPage() {
  return (
    <div className="content-stack">
      <section className="surface-card">
        <div className="section-header">
          <div>
            <p className="eyebrow">Launch / Ops</p>
            <h1 className="section-title">Guarded launch surfaces for Milestone 1</h1>
          </div>
          <span className="status-pill">Read-only and approval-first</span>
        </div>
        <p className="muted">
          The source material shows ambitious launch behaviors. This clone preserves
          the visible launch surfaces first while keeping risky writes guarded.
        </p>
        <div className="screen-grid triple" style={{ marginTop: 18 }}>
          {launchTiles.map((tile) => (
            <Link className="tile-link" href={tile.href} key={tile.title}>
              <strong>{tile.title}</strong>
              <span className="muted">{tile.body}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
