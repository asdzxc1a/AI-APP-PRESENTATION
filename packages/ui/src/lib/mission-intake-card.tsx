import { MissionQuestion } from "@cook-clone/contracts";

export function MissionIntakeCard({
  description,
  questions,
  title
}: Readonly<{
  description: string;
  questions: MissionQuestion[];
  title: string;
}>) {
  return (
    <section className="mission-card">
      <div className="section-header">
        <div>
          <p className="eyebrow">Mission Intake</p>
          <h1 className="section-title">{title}</h1>
        </div>
        <span className="status-pill">5 / 5 steps</span>
      </div>
      <p className="muted">{description}</p>
      <form className="mission-form">
        {questions.map((question) => (
          <label key={question.label}>
            {question.label}
            {question.kind === "textarea" ? (
              <textarea defaultValue={question.value} placeholder={question.placeholder} rows={4} />
            ) : (
              <input defaultValue={question.value} placeholder={question.placeholder} />
            )}
          </label>
        ))}
      </form>
    </section>
  );
}

