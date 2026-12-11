import ProductCard from "../components/ProductCard.jsx"
import { products } from "../data/products.js"
import { useTitle } from "../useTitle.js"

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
    </div>
  )
}
