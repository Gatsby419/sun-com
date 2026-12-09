import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import { products } from "../data";
import DashboardGate from "../components/DashboardGate";

export default function CompanyPage() {
  return (
    <div className="site-shell">
      <SiteHeader />
      <DashboardGate expectedAccountType="INSTALLATION_COMPANY">
      <main className="dashboard-page">
        <aside className="dashboard-sidebar">
          <strong>ACME Solar Ltd.</strong>
          <nav>
            <a className="active" href="#overview">Overview</a>
            <a href="#orders">Orders</a>
            <a href="#projects">Projects</a>
            <a href="#inventory">Inventory</a>
            <a href="#team">Team</a>
          </nav>
        </aside>
        <section className="dashboard-content" id="overview">
          <div className="dashboard-heading">
            <div><span className="section-kicker">COMPANY PORTAL</span><h1>Good morning, James</h1></div>
            <Link className="primary-button small" href="/products">Browse equipment</Link>
          </div>
          <div className="stat-grid">
            <article><small>Open orders</small><strong>12</strong><span>2 ready for fulfilment</span></article>
            <article><small>Active projects</small><strong>8</strong><span>3 at installation stage</span></article>
            <article><small>Equipment spend</small><strong>₦18.4m</strong><span>This month</span></article>
            <article><small>Team members</small><strong>24</strong><span>6 technicians</span></article>
          </div>
          <div className="dashboard-columns">
            <section className="dashboard-panel">
              <div className="panel-heading"><h2>Recent orders</h2><Link href="#orders">View all</Link></div>
              {[["ORD-1048", "₦2,450,000", "Paid"], ["ORD-1041", "₦890,000", "Fulfilled"], ["ORD-1036", "₦4,180,000", "Delivered"]].map((row) => (
                <div className="table-row" key={row[0]}><b>{row[0]}</b><span>{row[1]}</span><em>{row[2]}</em></div>
              ))}
            </section>
            <section className="dashboard-panel">
              <div className="panel-heading"><h2>Low stock alerts</h2><Link href="#inventory">View inventory</Link></div>
              {products.slice(0, 3).map((product) => (
                <div className="stock-row" key={product.id}><span>{product.name}</span><strong>{product.capacity}</strong></div>
              ))}
            </section>
          </div>
        </section>
      </main>
      </DashboardGate>
    </div>
  );
}
