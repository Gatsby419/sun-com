import SiteHeader from "../components/SiteHeader";

export default function InstallationRequestPage() {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="calculator-page request-page">
        <section className="calculator-form-card">
          <span className="section-kicker">INSTALLATION REQUEST</span>
          <h1>Tell us about your project</h1>
          <p>A SunCom advisor will review your requirements and prepare a quotation.</p>
          <div className="auth-grid">
            <label>Full name<input type="text" placeholder="Your name" /></label>
            <label>Phone number<input type="tel" placeholder="+234" /></label>
          </div>
          <label>Installation address<input type="text" placeholder="Street, city, state" /></label>
          <label>Property type
            <select><option>Residential</option><option>Commercial</option><option>Industrial</option></select>
          </label>
          <label>Project notes<textarea placeholder="Describe your power needs and preferred installation date" /></label>
          <button className="primary-button" type="button">Submit request</button>
        </section>
        <aside className="recommendation-card">
          <span className="section-kicker">WHAT HAPPENS NEXT</span>
          <h2>From request to power</h2>
          <ol className="process-list">
            <li><strong>1</strong><span><b>Review</b>We confirm your location and requirements.</span></li>
            <li><strong>2</strong><span><b>Survey</b>An advisor assesses your site and load profile.</span></li>
            <li><strong>3</strong><span><b>Quotation</b>You approve an equipment and installation quote.</span></li>
            <li><strong>4</strong><span><b>Installation</b>Our team completes and commissions the system.</span></li>
          </ol>
        </aside>
      </main>
    </div>
  );
}
