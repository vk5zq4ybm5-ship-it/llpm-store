import ProductCard from "../components/ProductCard.jsx"
import { products, bracelets } from "../data/products.js"
import { useTitle } from "../useTitle.js"

function isDirectLink(url) {
  return typeof url === "string" && /^https?:\/\//i.test(url.trim())
}

export default function Shop() {
  useTitle("Shop")
  return (
    <div className="wrap page">
      <div className="page-intro">
        <p className="section-label">Shop</p>
        <h1 className="page-title">The collection</h1>
        <p className="lede">
          A trucker hat, two heavyweight tees, a hoodie, a canvas tote, and an oval sticker. The
          lighthouse is Harley’s drawing. The words are for Patrick.
        </p>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <section className="bracelet-section" aria-labelledby="bracelets-heading">
        <div className="section-head">
          <div>
            <p className="section-label">Outside this shop</p>
            <h2 id="bracelets-heading">Patrick Bracelets</h2>
          </div>
        </div>
        <p className="lede">
          Two green LLPM bracelets, already designed by someone else. They are not part of this
          bag. The photos and the links are still to be added.
        </p>
        <div className="bracelet-grid">
          {bracelets.map((bracelet) => {
            const linked = isDirectLink(bracelet.url)
            return (
              <article className="bracelet-card" key={bracelet.id}>
                {bracelet.photo ? (
                  <img src={bracelet.photo} alt="" />
                ) : (
                  <div className="photo-frame">
                    <strong>Photo to come</strong>
                  </div>
                )}
                <h3>{bracelet.name}</h3>
                <p className="note">{bracelet.note}</p>
                {linked ? (
                  <a className="button" href={bracelet.url.trim()} target="_blank" rel="noopener noreferrer">
                    View Bracelet
                  </a>
                ) : (
                  <button className="button" type="button" disabled>
                    Link coming soon
                  </button>
                )}
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}
