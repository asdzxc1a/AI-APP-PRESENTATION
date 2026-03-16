import { StageCardData } from "@cook-clone/contracts";

export function StageCard({ title, subtitle, status }: Readonly<StageCardData>) {
  return (
    <article className={`stage-card${status === "active" ? " active" : ""}`}>
      <div className="eyebrow">{status === "active" ? "Current stage" : "Ready"}</div>
      <h3 style={{ marginBottom: 8 }}>{title}</h3>
      <p className="muted" style={{ margin: 0 }}>{subtitle}</p>
    </article>
  );
}

