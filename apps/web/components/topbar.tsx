export function Topbar({
  workspaceId
}: Readonly<{
  workspaceId: string;
}>) {
  return (
    <header className="topbar">
      <div>
        <strong style={{ fontSize: 20 }}>AI Realtor Leads</strong>
        <p className="muted" style={{ margin: "6px 0 0" }}>
          Workspace {workspaceId} · artifact-driven shell parity
        </p>
      </div>
      <div className="topbar-meta">
        <span>SALES</span>
        <span>DEEP DIVE</span>
        <span>OPPORTUNITIES</span>
        <span>VALIDATION</span>
        <span>COMPETITIVE</span>
        <span>PIVOT</span>
      </div>
    </header>
  );
}

