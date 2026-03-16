import { ArtifactList } from "../../../../components/artifact-list";
import { RunStatus } from "../../../../components/run-status";
import { offerArtifacts, offerHighlights } from "@cook-clone/parity-spec";

export default async function OfferPage() {
  return (
    <div className="content-stack">
      <section className="screen-grid equal">
        <div className="surface-card">
          <div className="section-header">
            <div>
              <p className="eyebrow">Offer</p>
              <h1 className="section-title">Pain, solution, pricing, validation</h1>
            </div>
            <span className="status-pill">Structured flow preserved</span>
          </div>
          <div className="artifact-list" style={{ marginTop: 18 }}>
            {offerHighlights.map((item) => (
              <article className="artifact-card" key={item.title}>
                <strong>{item.title}</strong>
                <p className="muted" style={{ margin: 0 }}>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="content-stack">
          <RunStatus
            title="Offer generation"
            steps={[
              "Translate pain into sales language",
              "Generate mechanism candidates",
              "Calculate pricing",
              "Score offer readiness"
            ]}
          />
          <ArtifactList title="Offer artifacts" items={offerArtifacts} />
        </div>
      </section>
    </div>
  );
}
