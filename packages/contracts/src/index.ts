export type NavItem = {
  label: string;
  href: string;
  active?: boolean;
  badge?: string;
};

export type StageCardData = {
  slug: string;
  title: string;
  subtitle: string;
  status: "active" | "ready";
};

export type ArtifactSummary = {
  title: string;
  kind: string;
  summary: string;
};

export type Metric = {
  label: string;
  value: string;
};

export type CampaignRow = {
  name: string;
  budget: string;
  spent: string;
  impressions: string;
  clicks: string;
  ctr: string;
};

export type MissionQuestion = {
  label: string;
  placeholder: string;
  value: string;
  kind?: "textarea" | "input";
};

export type LandingSection = {
  title: string;
  body: string;
};

