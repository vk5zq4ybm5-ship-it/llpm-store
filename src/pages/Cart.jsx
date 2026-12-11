import { Link } from "react-router-dom"
import { products, formatPrice } from "../data/products.js"
import { useCart } from "../commerce/cart-context.jsx"
import { useTitle } from "../useTitle.js"

function lineDetails(line) {
  const product = products.find((item) => item.id === line.productId)
  if (!product) return null
  const color = product.colors.find((item) => item.id === line.colorId) ?? product.colors[0]
  return { product, color }
}

export default function Cart() {
  useTitle("Your bag")
  const { items, setQty, removeItem } = useCart()
  const lines = items.map((line) => ({ line, ...lineDetails(line) })).filter((entry) => entry.product)
  const subtotal = lines.reduce((sum, entry) => sum + entry.product.price * entry.line.qty, 0)

  return (
    <div className="wrap page">
      <div className="page-intro">
        <p className="section-label">Bag</p>
        <h1 className="page-title">Your bag</h1>
      </div>
      {lines.length === 0 ? (
        <div className="empty">
          <p>Your bag is empty.</p>
          <Link className="button" to="/shop">
            Shop the collection
          </Link>
        </div>
      ) : (
        <div className="bag">
          {lines.map(({ line, product, color }) => (
            <article className="bag-line" key={line.id}>
              <img src={color.front} alt="" />
              <div>
                <h2>
                  <Link to={`/shop/${product.slug}`}>{product.name}</Link>
                </h2>
                <p className="meta">
                  {color.name} · {line.size}
                </p>
                <div className="qty" aria-label={`Quantity for ${product.name}`}>
                  <button type="button" onClick={() => setQty(line.id, line.qty - 1)} aria-label="Decrease quantity">
                    −
                  </button>
                  <span>{line.qty}</span>
                  <button type="button" onClick={() => setQty(line.id, line.qty + 1)} aria-label="Increase quantity">
                    +
                  </button>
                </div>
                <p>
                  <button className="text-button" type="button" onClick={() => removeItem(line.id)}>
                    Remove
                  </button>
                </p>
              </div>
              <p className="line-price">{formatPrice(product.price * line.qty)}</p>
            </article>
          ))}
          <div className="bag-summary">
            <div>
              <p className="meta">Subtotal</p>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <Link className="button" to="/checkout">
              Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
