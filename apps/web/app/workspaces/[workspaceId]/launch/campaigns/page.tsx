import { CampaignTable, MetricCard } from "@cook-clone/ui";
import { campaignMetrics, campaigns } from "@cook-clone/parity-spec";

export default async function CampaignsPage() {
  return (
    <div className="content-stack">
      <section className="surface-card">
        <div className="section-header">
          <div>
            <p className="eyebrow">Ads Manager</p>
            <h1 className="section-title">Campaign analytics</h1>
          </div>
          <span className="status-pill">Read-only first milestone</span>
        </div>
        <div className="metric-grid" style={{ marginTop: 18 }}>
          {campaignMetrics.map((metric) => (
            <MetricCard key={metric.label} label={metric.label} value={metric.value} />
          ))}
        </div>
      </section>
      <CampaignTable rows={campaigns} />
    </div>
  );
}
