import { ArtifactList } from "../../../../components/artifact-list";
import { LandingPagePreview } from "@cook-clone/ui";
import { attentionArtifacts, landingPageSections } from "@cook-clone/parity-spec";

export default async function AttentionPage() {
  return (
    <div className="content-stack">
      <section className="screen-grid">
        <LandingPagePreview
          eyebrow="Attention"
          headline="EXCLUSIVE FOR SOLO & SMALL GROUP DENTAL PRACTICES"
          subheadline="Stop chasing $80 cleanings. Start filling your chairs with high-value implant and cosmetic cases."
          sections={landingPageSections}
        />
        <ArtifactList title="Attention artifacts" items={attentionArtifacts} />
      </section>
    </div>
  );
}
