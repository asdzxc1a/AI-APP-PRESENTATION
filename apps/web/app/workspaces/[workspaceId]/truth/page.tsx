import { ArtifactList } from "../../../../components/artifact-list";
import { RunStatus } from "../../../../components/run-status";
import { truthArtifacts, truthQuickPrompts } from "@cook-clone/parity-spec";

export default async function TruthPage() {
  return (
    <div className="content-stack">
      <section className="surface-card">
        <div className="section-header">
          <div>
            <p className="eyebrow">Truth Engine</p>
            <h1 className="section-title">What can I research for you today?</h1>
          </div>
          <span className="status-pill">High-confidence parity target</span>
        </div>
        <p className="muted" style={{ maxWidth: 780 }}>
          The research-first entry point is one of the clearest flows in the source
          material. This milestone mirrors the prompt-led start, quick actions, and
          persistent artifact model rather than a blank chatbot.
        </p>
        <div className="chip-row">
          {truthQuickPrompts.map((prompt) => (
            <span className="chip" key={prompt}>
              {prompt}
            </span>
          ))}
        </div>
      </section>

      <section className="screen-grid">
        <div className="surface-card">
          <div className="section-header">
            <h2 className="section-title">Research surface</h2>
            <span className="muted">Prompt, charts, evidence cards</span>
          </div>
          <div className="surface-card" style={{ marginTop: 18 }}>
            <h3 style={{ marginTop: 0 }}>AI Appointment Scheduling Interest</h3>
            <p className="muted">
              Demand-curve panel placeholder for the first parity milestone.
            </p>
            <div
              style={{
                height: 220,
                borderRadius: 20,
                background:
                  "linear-gradient(180deg, rgba(76,241,186,0.12), rgba(76,241,186,0.03))",
                border: "1px solid rgba(76,241,186,0.12)",
                display: "grid",
                placeItems: "center"
              }}
            >
              <span className="muted">Market validation chart region</span>
            </div>
          </div>
          <div className="surface-card" style={{ marginTop: 18 }}>
            <h3 style={{ marginTop: 0 }}>My Recommendation</h3>
            <p className="muted">
              AI automation for local service businesses with a strong bias toward
              evidence-backed pain points and competitor angles.
            </p>
          </div>
        </div>
        <div className="content-stack">
          <RunStatus
            title="Research run"
            steps={[
              "Accept research objective",
              "Ask clarifying questions",
              "Generate demand and competitor evidence",
              "Save research artifact"
            ]}
          />
          <ArtifactList title="Saved truth artifacts" items={truthArtifacts} />
        </div>
      </section>
    </div>
  );
}
