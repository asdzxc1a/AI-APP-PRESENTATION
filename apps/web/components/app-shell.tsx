import { mainNavigation, recentResearch, stageCards, workspaceSummary } from "@cook-clone/parity-spec";
import { Sidebar } from "./sidebar";
import { StageNav } from "./stage-nav";
import { Topbar } from "./topbar";

export function AppShell({
  children,
  workspaceId
}: Readonly<{
  children: React.ReactNode;
  workspaceId: string;
}>) {
  return (
    <div className="page-shell dashboard-layout">
      <Sidebar
        mainNavigation={mainNavigation}
        recentResearch={recentResearch}
        workspaceId={workspaceId}
      />
      <main className="workspace-main">
        <Topbar workspaceId={workspaceId} />
        <div className="content-stack">
          <section className="surface-card">
            <div className="section-header">
              <div>
                <p className="eyebrow">Workspace Memory</p>
                <h2 className="section-title">{workspaceSummary.title}</h2>
              </div>
              <span className="muted">{workspaceSummary.subtitle}</span>
            </div>
            <p className="muted" style={{ marginBottom: 0 }}>{workspaceSummary.body}</p>
          </section>
          <StageNav cards={stageCards} workspaceId={workspaceId} />
          {children}
        </div>
      </main>
    </div>
  );
}

