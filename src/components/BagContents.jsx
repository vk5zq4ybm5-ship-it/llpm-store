import { Link } from "react-router-dom"
import { products, formatPrice } from "../data/products.js"
import { getBuyUrl } from "../commerce/checkout.js"
import { useCart } from "../commerce/cart-context.jsx"
import { publicAsset } from "../publicAsset.js"

function lineDetails(line) {
  const product = products.find((item) => item.id === line.productId)
  if (!product) return null
  const color = product.colors.find((item) => item.id === line.colorId) ?? product.colors[0]
  return { product, color, buyUrl: getBuyUrl(product) }
}

export default function BagContents({ onNavigate }) {
  const { items, setQty, removeItem } = useCart()
  const lines = items.map((line) => ({ line, ...lineDetails(line) })).filter((entry) => entry.product)
  const subtotal = lines.reduce((sum, entry) => sum + entry.product.price * entry.line.qty, 0)

  const hasPrintifyLinks = lines.some(({ buyUrl }) => buyUrl)
  const needsLocalCheckout = lines.some(({ buyUrl }) => !buyUrl)

  return lines.length === 0 ? (
    <div className="empty">
      <p>Your bag is empty.</p>
      <Link className="button" to="/shop" onClick={onNavigate}>
        Shop the collection
      </Link>
    </div>
  ) : (
    <div className="bag">
      {lines.map(({ line, product, color, buyUrl }) => (
        <article className="bag-line" key={line.id}>
          <img src={publicAsset(color.front)} alt="" />
          <div>
            <h2>
              <Link to={`/shop/${product.slug}`} onClick={onNavigate}>{product.name}</Link>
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
            <div className="bag-remove">
              <button className="text-button" type="button" onClick={() => removeItem(line.id)}>
                Remove
              </button>
            </div>
            {buyUrl && (
              <a
                className="button secondary"
                href={buyUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Buy Now — ${product.name}`}
              >
                Buy Now
              </a>
            )}
          </div>
          <p className="line-price">{formatPrice(product.price * line.qty)}</p>
        </article>
      ))}
      <div className="bag-summary">
        <div>
          <p className="meta">Subtotal</p>
          <strong>{formatPrice(subtotal)}</strong>
        </div>
        {needsLocalCheckout && (
          <Link className="button" to="/checkout" onClick={onNavigate}>
            Checkout
          </Link>
        )}
        {hasPrintifyLinks && (
          <p className="meta">Confirm options and quantities for each item on Printify.</p>
        )}
      </div>
    </div>
  )
}
