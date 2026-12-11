import { Link } from "react-router-dom"
import { products } from "../data/products.js"
import { publicAsset } from "../publicAsset.js"
import { useTitle } from "../useTitle.js"

export default function Designs() {
  useTitle("Designs")
  return (
    <div className="wrap page">
      <div className="page-intro">
        <h1 className="page-title">Designs</h1>
        <p className="lede">See how the LLPM lettering and Harley’s lighthouse appear across the six-piece collection.</p>
      </div>
      <div className="design-grid">
        {products.map((product) => {
          const color = product.colors[0]
          return (
            <article className="design-card" key={product.id}>
              <img
                className="design-preview"
                src={publicAsset(color.back ?? color.front)}
                alt={`${product.name} in ${color.name}, ${color.back ? "back" : "front"}`}
              />
              <h2><Link to={`/shop/${product.slug}`}>{product.name}</Link></h2>
            </article>
          )
        })}
      </div>
    </div>
  )
}
