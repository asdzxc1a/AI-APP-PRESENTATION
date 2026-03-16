import { MissionIntakeCard } from "@cook-clone/ui";
import { missionQuestions } from "@cook-clone/parity-spec";

export default async function MissionsPage() {
  return (
    <div className="content-stack">
      <MissionIntakeCard
        title="Let's Automate Your Work"
        description="Mission intake is one of the clearest late-video flows. This parity milestone focuses on the setup surface and durable mission framing."
        questions={missionQuestions}
      />
    </div>
  );
}
