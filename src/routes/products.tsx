import { createFileRoute, Link } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";
import { ProductPreview } from "@/components/ProductPreview";
import { RequestDialog } from "@/components/RequestDialog";
import { SiteFooter } from "@/components/SiteFooter";
import { POLISHER_APPLICATIONS, POLISHER_DETAILS, POLISHER_VARIANTS } from "@/lib/polisher-details";

export const Route = createFileRoute("/products")({
  head: () => ({ meta: [{ title: "Fine & Medium Spiral Polishers — OTO" }, { name: "description", content: "Explore OTO spiral polishers in Fine and Medium variants." }] }),
  component: Products,
});

function Products() {
  return <div className="products-page">
    <header className="products-header">
      <Link to="/" aria-label="OTO home"><Logo /></Link>
      <nav aria-label="Main"><Link to="/products" aria-current="page">Products</Link><a href="#ph-foot">Contact</a></nav>
    </header>
    <main className="products-main">
      <div className="products-intro">
        <nav className="products-breadcrumb eyebrow" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Products</span>
        </nav>
        <h1>Two shades.<br /><span>One brilliant finish.</span></h1>
        <p className="products-lede">Two diamond polishing discs for composite. Flexible spiral fins reach into embrasures and contact points.</p>
      </div>
      <div className="product-grid">
        {POLISHER_VARIANTS.map((variant) => <article className="product-card" key={variant}>
          <ProductPreview variant={variant} />
          <div className="product-details">
            <div>
              <h2>{variant}</h2>
              <p className="product-purpose">{POLISHER_DETAILS[variant].title}</p>
              <ul className="product-benefits">
                {POLISHER_DETAILS[variant].benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
              </ul>
            </div>
            <RequestDialog model={variant} />
          </div>
        </article>)}
      </div>
      <section className="product-applications" aria-labelledby="product-applications-title">
        <h2 id="product-applications-title">Applications</h2>
        <ul>
          {POLISHER_APPLICATIONS.map(({ image, title }) => (
            <li key={image}>
              <img src={`/applications/${image}.png`} alt="" width="184" height="185" loading="lazy" />
              <h3>{title}</h3>
            </li>
          ))}
        </ul>
      </section>
    </main>
    <SiteFooter showRequest={false} />
  </div>;
}
