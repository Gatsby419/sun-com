import SiteHeader from "../components/SiteHeader";

export default function CheckoutPage() {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="inner-page checkout-page">
        <div className="page-heading"><div><span className="section-kicker">SECURE CHECKOUT</span><h1>Delivery and payment</h1></div></div>
        <div className="cart-layout">
          <section className="calculator-form-card">
            <h2>Delivery details</h2>
            <div className="auth-grid"><label>Company name<input defaultValue="ACME Solar Ltd." /></label><label>Recipient<input placeholder="Full name" /></label></div>
            <label>Delivery address<textarea placeholder="Full delivery address" /></label>
            <h2>Payment method</h2>
            <label><input type="radio" name="payment" defaultChecked /> Bank transfer with payment verification</label>
            <label><input type="radio" name="payment" /> Card payment</label>
            <button className="primary-button" type="button">Place order</button>
          </section>
          <aside className="recommendation-card cart-summary"><span className="section-kicker">ORDER</span><h2>2 items</h2><dl><div><dt>Equipment subtotal</dt><dd>₦1,075,000</dd></div><div><dt>VAT</dt><dd>Calculated</dd></div></dl><div className="cart-total"><span>Total</span><strong>₦1,075,000+</strong></div></aside>
        </div>
      </main>
    </div>
  );
}
