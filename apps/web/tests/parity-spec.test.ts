import { describe, expect, test } from "vitest";
import {
  campaignMetrics,
  mainNavigation,
  missionQuestions,
  stageCards,
  truthQuickPrompts,
  whiteLabelTiles
} from "@cook-clone/parity-spec";

describe("parity fixtures", () => {
  test("preserves the four-stage workflow order", () => {
    expect(stageCards.map((card) => card.title)).toEqual([
      "Truth",
      "Offer",
      "Attention",
      "Launch / Ops"
    ]);
  });

  test("keeps the high-confidence launch surfaces in navigation", () => {
    expect(mainNavigation.map((item) => item.label)).toEqual(
      expect.arrayContaining(["Research", "White Label", "Content & Ads", "Missions"])
    );
  });

  test("includes truth quick prompts, white-label settings, campaign metrics, and mission intake", () => {
    expect(truthQuickPrompts.length).toBeGreaterThanOrEqual(5);
    expect(whiteLabelTiles.map((tile) => tile.title)).toEqual(
      expect.arrayContaining(["Theme & Branding", "Flow Editor", "API Keys", "Custom Domain"])
    );
    expect(campaignMetrics.map((metric) => metric.label)).toEqual(
      expect.arrayContaining(["Total Spent", "Impressions", "Clicks", "Avg CTR"])
    );
    expect(missionQuestions).toHaveLength(3);
  });
});

