import SiteHeader from "../components/SiteHeader";
import Image from "next/image";
import { naira, products } from "../data";

export default function ProductsPage() {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="inner-page">
        <div className="page-heading">
          <div>
            <span className="section-kicker">SUNCOM STORE</span>
            <h1>Approved solar equipment</h1>
          </div>
          <p>Central inventory, verified specifications, and company purchasing access.</p>
        </div>
        <div className="filter-row">
          <button className="filter-active">All equipment</button>
          <button>Panels</button>
          <button>Batteries</button>
          <button>Inverters</button>
        </div>
        <div className="product-grid catalog-grid">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <div className={`product-image ${product.tone}`}>
                <span className="product-type">{product.category.toUpperCase()}</span>
                <Image
                  src={product.tone === "panel-card" ? "/solar-panel.svg" : product.tone === "battery-card" ? "/solar-battery.svg" : "/solar-inverter.svg"}
                  alt={product.name}
                  fill
                  sizes="(max-width: 600px) 100vw, 33vw"
                />
              </div>
              <div className="product-info">
                <span className="capacity-label">{product.capacity}</span>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div><strong>{naira(product.price)}</strong><button aria-label={`Add ${product.name} to cart`}>+</button></div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
