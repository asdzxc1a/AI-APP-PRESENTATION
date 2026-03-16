import { ArtifactCard } from "@cook-clone/ui";
import { ArtifactSummary } from "@cook-clone/contracts";

export function ArtifactList({
  items,
  title
}: Readonly<{
  items: ArtifactSummary[];
  title: string;
}>) {
  return (
    <section className="surface-card">
      <div className="section-header">
        <h2 className="section-title">{title}</h2>
        <span className="muted">{items.length} saved</span>
      </div>
      <div className="artifact-list" style={{ marginTop: 18 }}>
        {items.map((item) => (
          <ArtifactCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
}

