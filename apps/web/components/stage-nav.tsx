import Link from "next/link";
import { StageCard as StageCardComponent } from "@cook-clone/ui";
import { StageCardData } from "@cook-clone/contracts";

export function StageNav({
  cards,
  workspaceId
}: Readonly<{
  cards: StageCardData[];
  workspaceId: string;
}>) {
  return (
    <section className="stage-nav">
      {cards.map((card) => (
        <Link href={`/workspaces/${workspaceId}/${card.slug}`} key={card.slug}>
          <StageCardComponent {...card} />
        </Link>
      ))}
    </section>
  );
}

