import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import DashboardGate from "../components/DashboardGate";

export default function HomeownerPage() {
  return (
    <div className="site-shell">
      <SiteHeader />
      <DashboardGate expectedAccountType="HOMEOWNER">
      <main className="dashboard-page">
        <aside className="dashboard-sidebar"><strong>My SunCom</strong><nav><a className="active" href="#overview">Overview</a><a href="#projects">My projects</a><a href="#calculations">Calculations</a><a href="#support">Support</a></nav></aside>
        <section className="dashboard-content">
          <div className="dashboard-heading"><div><span className="section-kicker">HOMEOWNER ACCOUNT</span><h1>Welcome, James</h1></div><Link className="primary-button small" href="/calculator">New calculation</Link></div>
          <div className="stat-grid"><article><small>Active request</small><strong>1</strong><span>Quotation review</span></article><article><small>Calculations saved</small><strong>3</strong><span>Latest: Lagos</span></article><article><small>Installation progress</small><strong>60%</strong><span>Equipment allocated</span></article><article><small>Support tickets</small><strong>0</strong><span>All resolved</span></article></div>
          <div className="dashboard-columns">
            <section className="dashboard-panel"><div className="panel-heading"><h2>Latest installation</h2><Link href="/installation-request">View request</Link></div><div className="project-progress"><strong>6kWp hybrid installation</strong><div className="progress-track"><span /></div><div className="progress-steps"><b>Survey</b><b>Quote</b><b>Install</b><b>Live</b></div></div></section>
            <section className="dashboard-panel"><div className="panel-heading"><h2>Next step</h2></div><div className="next-step"><span>02</span><div><strong>Approve quotation</strong><p>Review pricing and installation scope.</p><Link className="text-button" href="/installation-request">Review →</Link></div></div></section>
          </div>
        </section>
      </main>
      </DashboardGate>
    </div>
  );
}
