export function MetricCard({
  label,
  value
}: Readonly<{
  label: string;
  value: string;
}>) {
  return (
    <article className="metric-card">
      <div className="muted">{label}</div>
      <strong style={{ display: "block", marginTop: 8, fontSize: 22 }}>{value}</strong>
    </article>
  );
}

