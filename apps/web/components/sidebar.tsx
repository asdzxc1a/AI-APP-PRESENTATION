import Link from "next/link";
import { NavItem } from "@cook-clone/contracts";

export function Sidebar({
  mainNavigation,
  recentResearch,
  workspaceId
}: Readonly<{
  mainNavigation: NavItem[];
  recentResearch: string[];
  workspaceId: string;
}>) {
  return (
    <aside className="sidebar">
      <h1>Cook.ai</h1>
      <p className="muted">High-fidelity clone workspace</p>

      <section className="sidebar-section">
        <div className="sidebar-label">Workspace</div>
        <div className="sidebar-link active">
          <span>{workspaceId}</span>
          <span className="sidebar-badge">live</span>
        </div>
      </section>

      <section className="sidebar-section">
        <div className="sidebar-label">Primary Navigation</div>
        <nav className="sidebar-nav">
          {mainNavigation.map((item) => (
            <Link className={`sidebar-link${item.active ? " active" : ""}`} href={item.href} key={item.label}>
              <span>{item.label}</span>
              {item.badge ? <span className="sidebar-badge">{item.badge}</span> : null}
            </Link>
          ))}
        </nav>
      </section>

      <section className="sidebar-section">
        <div className="sidebar-label">Recent Research</div>
        <div className="sidebar-nav">
          {recentResearch.map((item) => (
            <div className="sidebar-link" key={item}>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>
    </aside>
  );
}

