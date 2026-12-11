import { publicAsset } from "../publicAsset.js"
import { useState } from "react"
import { Link } from "react-router-dom"
import { formatPrice } from "../data/products.js"

export default function ProductCard({ product }) {
  const color = product.colors[0]
  const [view, setView] = useState("front")
  const hasBack = Boolean(color.back)

  return (
    <article className={`card ${view === "back" ? "show-back" : ""}`}>
      <div className="card-image">
        <Link className="card-photo" to={`/shop/${product.slug}`} aria-label={product.name}>
          <img className="front" src={publicAsset(color.front)} alt="" />
          {hasBack && <img className="back" src={publicAsset(color.back)} alt="" />}
        </Link>
        {hasBack && (
          <div className="view-toggle" role="group" aria-label={`${product.name} front or back`}>
            <button type="button" aria-pressed={view === "front"} onClick={() => setView("front")}>
              Front
            </button>
            <button type="button" aria-pressed={view === "back"} onClick={() => setView("back")}>
              Back
            </button>
          </div>
        )}
      </div>
      <h3>
        <Link to={`/shop/${product.slug}`}>{product.name}</Link>
      </h3>
      <p className="price">{formatPrice(product.price)}</p>
      <div className="swatch-row" aria-hidden="true">
        {product.colors.map((item) => (
          <span key={item.id} className="dot" style={{ background: item.swatch || item.hex }} />
        ))}
      </div>
    </article>
  )
}
