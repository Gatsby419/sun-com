import SiteHeader from "../components/SiteHeader";
import DashboardGate from "../components/DashboardGate";
import AdminCompanyApprovals from "../components/AdminCompanyApprovals";

export default function AdminPage() {
  return (
    <div className="site-shell">
      <SiteHeader />
      <DashboardGate expectedAccountType="ADMIN">
      <main className="dashboard-page">
        <aside className="dashboard-sidebar"><strong>SunCom Admin</strong><nav><a className="active" href="#overview">Overview</a><a href="#orders">Orders</a><a href="#inventory">Inventory</a><a href="#companies">Companies</a><a href="#projects">Projects</a><a href="#products">Products</a></nav></aside>
        <section className="dashboard-content">
          <div className="dashboard-heading"><div><span className="section-kicker">OPERATIONS CONSOLE</span><h1>Platform overview</h1></div><button className="primary-button small">Add product</button></div>
          <div className="stat-grid"><article><small>Monthly revenue</small><strong>₦42m</strong><span>+18% this month</span></article><article><small>Pending companies</small><strong>7</strong><span>Requires review</span></article><article><small>Open projects</small><strong>31</strong><span>12 near completion</span></article><article><small>Inventory value</small><strong>₦86m</strong><span>Central warehouse</span></article></div>
          <div className="dashboard-columns"><AdminCompanyApprovals /><section className="dashboard-panel"><div className="panel-heading"><h2>Inventory alerts</h2><a href="#inventory">View inventory</a></div>{["550W panels","5kWh batteries","MC4 connectors"].map((item)=><div className="stock-row" key={item}><span>{item}</span><strong>Low</strong></div>)}</section></div>
        </section>
      </main>
      </DashboardGate>
    </div>
  );
}
