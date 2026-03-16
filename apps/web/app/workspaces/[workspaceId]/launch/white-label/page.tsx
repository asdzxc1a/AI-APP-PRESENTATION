import { whiteLabelTiles } from "@cook-clone/parity-spec";

export default async function WhiteLabelPage() {
  return (
    <div className="content-stack">
      <section className="surface-card">
        <div className="section-header">
          <div>
            <p className="eyebrow">White Label</p>
            <h1 className="section-title">Onboard your clients under your brand</h1>
          </div>
          <span className="status-pill">High-confidence visual module</span>
        </div>
        <div className="settings-grid" style={{ marginTop: 18 }}>
          {whiteLabelTiles.map((tile) => (
            <article className="settings-tile" key={tile.title}>
              <strong>{tile.title}</strong>
              <p className="muted" style={{ marginBottom: 0 }}>{tile.body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
