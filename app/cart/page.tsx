import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import { naira, products } from "../data";

export default function CartPage() {
  const items = [products[0], products[2]];
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="inner-page cart-page">
        <div className="page-heading"><div><span className="section-kicker">APPROVED COMPANY CART</span><h1>Your cart</h1></div></div>
        <div className="cart-layout">
          <section className="dashboard-panel cart-items">
            {items.map((item) => (
              <article className="cart-row" key={item.id}>
                <div className={`cart-thumb ${item.tone}`} />
                <div><strong>{item.name}</strong><span>{item.capacity}</span></div>
                <div className="quantity"><button>-</button><span>1</span><button>+</button></div>
                <b>{naira(item.price)}</b>
                <button className="remove-button" aria-label={`Remove ${item.name}`}>×</button>
              </article>
            ))}
          </section>
          <aside className="recommendation-card cart-summary">
            <span className="section-kicker">ORDER SUMMARY</span>
            <dl><div><dt>Subtotal</dt><dd>{naira(total)}</dd></div><div><dt>Delivery</dt><dd>Calculated next</dd></div></dl>
            <div className="cart-total"><span>Total</span><strong>{naira(total)}</strong></div>
            <Link className="dark-button" href="/checkout">Continue to checkout</Link>
          </aside>
        </div>
      </main>
    </div>
  );
}
