import Link from "next/link";
import Image from "next/image";
import SolarCalculator from "./SolarCalculator";

function SunIcon({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="5" fill="currentColor" />
      <path d="M16 2v5M16 25v5M2 16h5M25 16h5M6.1 6.1l3.5 3.5M22.4 22.4l3.5 3.5M25.9 6.1l-3.5 3.5M9.6 22.4l-3.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M3.75 9h10.5M10 4.75 14.25 9 10 13.25" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m13.5 2-8 11h6l-1 9 8-12h-6l1-8Z" fill="currentColor" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3 4.5 6v5.4c0 4.7 3.2 8.1 7.5 9.6 4.3-1.5 7.5-4.9 7.5-9.6V6L12 3Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="m8.5 12 2.2 2.2 4.8-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SolarVisual() {
  return (
    <div className="solar-visual">
      <Image src="/suncom-rooftop.jpg" alt="Blue rooftop solar panels on a modern home" fill preload sizes="(max-width: 900px) 100vw, 50vw" />
      <div className="visual-badge">
        <span className="badge-icon"><BoltIcon /></span>
        <span><small>Estimated savings</small><strong>₦420k / year</strong></span>
      </div>
    </div>
  );
}

const products = [
  { type: "SOLAR PANEL", name: "550W Monocrystalline Panel", detail: "High-efficiency Tier 1 panel", price: "₦185,000", tone: "panel-card" },
  { type: "BATTERY", name: "5kWh Lithium Battery", detail: "10-year performance warranty", price: "₦1,250,000", tone: "battery-card" },
  { type: "INVERTER", name: "5kVA Hybrid Inverter", detail: "Pure sine wave · 48V system", price: "₦890,000", tone: "inverter-card" },
];

export default function Home() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <Link className="brand" href="/" aria-label="SunCom home">
          <span className="brand-mark"><SunIcon size={24} /></span>
          <span>SunCom</span>
        </Link>
        <nav className="nav-links" aria-label="Main navigation">
          <Link href="/products">Products</Link>
          <Link href="/calculator">Solar Calculator</Link>
          <Link href="/services">Services</Link>
          <Link href="/company">For Companies</Link>
        </nav>
        <div className="nav-actions">
          <Link className="login-link" href="/login">Log in</Link>
          <Link className="primary-button small" href="/calculator">Get a quote <ArrowIcon /></Link>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span /> POWERING NIGERIA&apos;S FUTURE</div>
            <h1>Better solar.<br /><span>Smarter living.</span></h1>
            <p>Reliable solar systems, quality equipment, and expert installation — designed around how you live and work.</p>
            <div className="hero-actions">
              <Link className="primary-button" href="#calculator">Calculate my solar needs <ArrowIcon /></Link>
              <Link className="text-button" href="#services">Explore solutions <ArrowIcon /></Link>
            </div>
            <div className="trust-row">
              <div className="trust-avatars">
                <span>AO</span><span>KM</span><span>JU</span>
              </div>
              <div><strong>4.9/5</strong><small>Trusted by 2,000+ customers</small></div>
            </div>
          </div>
          <SolarVisual />
        </section>

        <SolarCalculator />

        <section className="products-section" id="products">
          <div className="section-heading">
            <div>
              <span className="section-kicker">FEATURED PRODUCTS</span>
              <h2>Built for Nigerian homes</h2>
            </div>
            <Link className="text-button" href="/products">View all equipment <ArrowIcon /></Link>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.name}>
                <div className={`product-image ${product.tone}`}>
                  <span className="product-type">{product.type}</span>
                  {product.tone === "panel-card" && <Image src="/solar-panel.svg" alt={product.name} fill sizes="(max-width: 600px) 100vw, 33vw" />}
                  {product.tone === "battery-card" && <Image src="/solar-battery.svg" alt={product.name} fill sizes="(max-width: 600px) 100vw, 33vw" />}
                  {product.tone === "inverter-card" && <Image src="/solar-inverter.svg" alt={product.name} fill sizes="(max-width: 600px) 100vw, 33vw" />}
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p>{product.detail}</p>
                  <div><strong>{product.price}</strong><button aria-label={`Add ${product.name} to cart`}>+</button></div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="service-section" id="services">
          <div className="service-copy">
            <span className="section-kicker">WHY SUNCOM</span>
            <h2>One partner.<br />Every step covered.</h2>
          </div>
          <div className="service-grid">
            <article><span><BoltIcon /></span><h3>Right-sized systems</h3><p>Solutions matched to your actual power needs and usage.</p></article>
            <article><span><ShieldIcon /></span><h3>Quality guaranteed</h3><p>Trusted equipment with dependable warranties and support.</p></article>
            <article><span className="service-number">03</span><h3>Expert installation</h3><p>Professional design, fitting, and ongoing maintenance.</p></article>
          </div>
        </section>
      </main>
    </div>
  );
}
