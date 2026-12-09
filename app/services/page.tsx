import Link from "next/link";
import SiteHeader from "../components/SiteHeader";

export default function ServicesPage() {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="inner-page">
        <div className="page-heading"><div><span className="section-kicker">SUNCOM SERVICES</span><h1>Complete solar support</h1></div><p>From sizing and equipment supply through installation, commissioning, and maintenance.</p></div>
        <section className="service-detail-grid">
          {[
            ["01", "Energy assessment", "Load analysis, appliance profiling, roof review, and solar yield estimates."],
            ["02", "System design", "Right-sized panel, battery, inverter, mounting, protection, and monitoring plans."],
            ["03", "Equipment supply", "Central inventory fulfilment with traceable stock and documented warranties."],
            ["04", "Installation", "Internal SunCom technicians or approved external installation partners."],
            ["05", "Commissioning", "Electrical testing, system setup, customer handover, and documentation."],
            ["06", "Maintenance", "Remote support, inspections, servicing, fault resolution, and warranty records."],
          ].map(([number, title, text]) => (
            <article key={number}><span>{number}</span><h2>{title}</h2><p>{text}</p></article>
          ))}
        </section>
        <div className="service-cta"><div><span className="section-kicker">START A PROJECT</span><h2>Build a system that fits.</h2></div><Link className="primary-button" href="/calculator">Calculate your needs</Link></div>
      </main>
    </div>
  );
}
