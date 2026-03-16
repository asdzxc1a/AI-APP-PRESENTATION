import type {
  ArtifactSummary,
  CampaignRow,
  LandingSection,
  Metric,
  MissionQuestion,
  NavItem,
  StageCardData
} from "@cook-clone/contracts";

export const mainNavigation: NavItem[] = [
  { label: "Home", href: "/workspaces/demo-cook/truth", active: true },
  { label: "Research", href: "/workspaces/demo-cook/truth" },
  { label: "Reports", href: "/workspaces/demo-cook/offer" },
  { label: "Offers", href: "/workspaces/demo-cook/offer", badge: "saved" },
  { label: "Insights", href: "/workspaces/demo-cook/attention" },
  { label: "Business Setup", href: "/workspaces/demo-cook/launch" },
  { label: "White Label", href: "/workspaces/demo-cook/launch/white-label" },
  { label: "Content & Ads", href: "/workspaces/demo-cook/launch/campaigns" },
  { label: "Missions", href: "/workspaces/demo-cook/launch/missions", badge: "new" }
];

export const recentResearch = [
  "AI Realtor Leads",
  "AI Voice Markets",
  "AI Scaling Blueprint"
];

export const workspaceSummary = {
  title: "Cook Demo Workspace",
  subtitle: "Persistent memory · artifacts · stage progression",
  body: "This workspace simulates the high-confidence Cook.ai shell with durable state concepts: workspaces, artifacts, runs, and missions."
};

export const stageCards: StageCardData[] = [
  { slug: "truth", title: "Truth", subtitle: "Research and demand validation", status: "active" },
  { slug: "offer", title: "Offer", subtitle: "Pain, pricing, and validation", status: "ready" },
  { slug: "attention", title: "Attention", subtitle: "Assets and landing pages", status: "ready" },
  { slug: "launch", title: "Launch / Ops", subtitle: "White label, analytics, missions", status: "ready" }
];

export const truthQuickPrompts = [
  "For a sales call with client",
  "General deep dive",
  "Curious about new opportunities",
  "Competitive analysis",
  "Validate a market idea"
];

export const truthArtifacts: ArtifactSummary[] = [
  {
    title: "Market Validation",
    kind: "Research report",
    summary: "Demand curves, competitor signals, and objections gathered into one persistent artifact."
  },
  {
    title: "Explore Markets Recommendation",
    kind: "Recommendation",
    summary: "AI automation for local service businesses with evidence-backed positioning angles."
  }
];

export const offerHighlights = [
  {
    title: "Pain Finder",
    body: "PAIN POINT #5: Staffing Chaos & Operational Overwhelm"
  },
  {
    title: "Solution Builder",
    body: "Implant Patient Acquisition System and Lead Magnet Funnel mechanisms."
  },
  {
    title: "Pricing Expert",
    body: "Optimal price calculation grounded in margins, CPL benchmarks, and positioning."
  },
  {
    title: "Validation Score",
    body: "Strong offer, ready to launch with optimization notes."
  }
];

export const offerArtifacts: ArtifactSummary[] = [
  {
    title: "Offer Doc",
    kind: "Persistent artifact",
    summary: "The reusable offer playbook that downstream agents and screens can reference."
  },
  {
    title: "Pricing Report",
    kind: "Analysis",
    summary: "Benchmark-driven recommendation tied to the workspace context."
  }
];

export const landingPageSections: LandingSection[] = [
  {
    title: "Why it works",
    body: "Research-backed direct-response copy framed around high-value dental cases instead of low-ticket cleanings."
  },
  {
    title: "Old way vs new way",
    body: "Replace low-quality lead volume with qualified appointment generation and stronger pre-call positioning."
  },
  {
    title: "Next steps",
    body: "Add your video, connect booking, deploy to a domain, run ads, and track conversions."
  }
];

export const attentionArtifacts: ArtifactSummary[] = [
  {
    title: "Generated landing page",
    kind: "Preview",
    summary: "Direct-response headline, subheadline, CTA, and proof-driven section blocks."
  },
  {
    title: "Generated assets",
    kind: "Creative",
    summary: "Logo and ad sample placeholders aligned to the offer and workspace."
  }
];

export const whiteLabelTiles = [
  {
    title: "Theme & Branding",
    body: "Custom colors, type treatment, and client-facing brand controls."
  },
  {
    title: "Flow Editor",
    body: "Adjust visible stage flow for client-facing onboarding and delivery."
  },
  {
    title: "API Keys",
    body: "Guarded secret storage for model or integration credentials."
  },
  {
    title: "Custom Domain",
    body: "Domain attachment for white-labeled surfaces and generated pages."
  }
];

export const campaignMetrics: Metric[] = [
  { label: "Total Spent", value: "CA$44,114.30" },
  { label: "Impressions", value: "682,454" },
  { label: "Clicks", value: "29,734" },
  { label: "Avg CTR", value: "4.86%" }
];

export const campaigns: CampaignRow[] = [
  {
    name: "TOF | Truth Engine Launch Event",
    budget: "CA$240/day",
    spent: "CA$34,060.60",
    impressions: "234,759",
    clicks: "14,241",
    ctr: "6.07%"
  },
  {
    name: "Webby | Truth Engine Scaling Focus",
    budget: "CA$90/day",
    spent: "CA$1,235.09",
    impressions: "37,260",
    clicks: "1,776",
    ctr: "3.40%"
  },
  {
    name: "Trycook.ai | Retargeting",
    budget: "CA$50/day",
    spent: "CA$805.00",
    impressions: "17,064",
    clicks: "701",
    ctr: "4.10%"
  }
];

export const missionQuestions: MissionQuestion[] = [
  {
    label: "What job should this mission automate?",
    placeholder: "Review all closer sales calls and create a training report every morning.",
    value: "Review all closer sales calls and generate a training report every morning.",
    kind: "textarea"
  },
  {
    label: "Primary data source",
    placeholder: "HubSpot",
    value: "HubSpot"
  },
  {
    label: "Schedule",
    placeholder: "7:00 a.m. Eastern",
    value: "7:00 a.m. Eastern"
  }
];

