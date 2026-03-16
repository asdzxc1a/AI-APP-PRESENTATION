import { ArtifactSummary } from "@cook-clone/contracts";

export function ArtifactCard({ kind, summary, title }: Readonly<ArtifactSummary>) {
  return (
    <article className="artifact-card">
      <span className="eyebrow">{kind}</span>
      <strong style={{ marginTop: 12 }}>{title}</strong>
      <p className="muted" style={{ marginBottom: 0 }}>{summary}</p>
    </article>
  );
}

