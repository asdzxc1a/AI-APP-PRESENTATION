import { CampaignRow } from "@cook-clone/contracts";

export function CampaignTable({
  rows
}: Readonly<{
  rows: CampaignRow[];
}>) {
  return (
    <section className="table-shell">
      <div className="section-header">
        <h2 className="section-title">Manage Campaigns</h2>
        <span className="muted">Media table parity target</span>
      </div>
      <table>
        <thead>
          <tr>
            <th>Campaign</th>
            <th>Budget</th>
            <th>Spent</th>
            <th>Impressions</th>
            <th>Clicks</th>
            <th>CTR</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name}>
              <td>{row.name}</td>
              <td>{row.budget}</td>
              <td>{row.spent}</td>
              <td>{row.impressions}</td>
              <td>{row.clicks}</td>
              <td>{row.ctr}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

