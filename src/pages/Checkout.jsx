import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { products, formatPrice } from "../data/products.js"
import { useCart } from "../commerce/cart-context.jsx"
import BagContents from "../components/BagContents.jsx"
import { beginCheckout, getBuyUrl } from "../commerce/checkout.js"
import { useTitle } from "../useTitle.js"

export default function Checkout() {
  useTitle("Checkout")
  const { items } = useCart()
  const [result, setResult] = useState(null)

  useEffect(() => {
    let cancelled = false
    beginCheckout(items).then((next) => {
      if (!cancelled) setResult(next)
    })
    return () => {
      cancelled = true
    }
  }, [items])

  const lines = items
    .map((line) => {
      const product = products.find((item) => item.id === line.productId)
      if (!product) return null
      const color = product.colors.find((item) => item.id === line.colorId) ?? product.colors[0]
      return { line, product, color }
    })
    .filter(Boolean)

  if (lines.length && lines.every(({ product }) => getBuyUrl(product))) {
    return (
      <div className="wrap page">
        <div className="page-intro">
          <h1 className="page-title">Checkout</h1>
        </div>
        <BagContents />
      </div>
    )
  }

  const subtotal = lines.reduce((sum, entry) => sum + entry.product.price * entry.line.qty, 0)

  return (
    <div className="wrap page">
      <div className="page-intro">
        <p className="section-label">Checkout</p>
        <h1 className="page-title">Checkout coming soon</h1>
      </div>
      <div className="coming">
        <h2>Nothing will be charged</h2>
        <p>
          The shop can hold a bag, but it can’t take payment yet. Your selections stay on this
          device. Harley is still deciding how the pieces will be made and sold.
        </p>
        {result?.status === "empty" && <p>Your bag is empty, so there is nothing to check out.</p>}
      </div>
      {lines.length > 0 && (
        <div className="bag" style={{ marginTop: "1.5rem" }}>
          {lines.map(({ line, product, color }) => (
            <p key={line.id} className="meta">
              {line.qty} × {product.name}, {color.name}, {line.size} — {formatPrice(product.price * line.qty)}
            </p>
          ))}
          <p>
            <strong>Subtotal {formatPrice(subtotal)}</strong>
          </p>
        </div>
      )}
      <p>
        <Link className="button secondary" to="/cart">
          Back to your bag
        </Link>
      </p>
    </div>
  )
}
