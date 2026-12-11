import { publicAsset } from "../publicAsset.js"
import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { getProduct, formatPrice, colorViews } from "../data/products.js"
import { getBuyUrl } from "../commerce/checkout.js"
import { useCart } from "../commerce/cart-context.jsx"
import { useTitle } from "../useTitle.js"

export default function Product() {
  const { slug } = useParams()
  const product = getProduct(slug)
  useTitle(product ? product.name : "Not found")
  const { addItem } = useCart()
  const [colorId, setColorId] = useState(product?.colors[0].id)
  const [size, setSize] = useState(product?.sizes[0])
  const [view, setView] = useState("front")
  const [added, setAdded] = useState(false)

  useEffect(() => {
    if (!product) return
    setColorId(product.colors[0].id)
    setSize(product.sizes[0])
    setView("front")
    setAdded(false)
  }, [slug])

  if (!product) {
    return (
      <div className="wrap page">
        <h1 className="page-title">That piece isn’t here</h1>
        <p>
          <Link to="/shop">Back to the shop</Link>
        </p>
      </div>
    )
  }

  const buyUrl = getBuyUrl(product)
  const color = product.colors.find((item) => item.id === colorId) ?? product.colors[0]
  const views = colorViews(color)
  const current = views.find((item) => item.id === view) ?? views[0]

  function chooseColor(nextId) {
    const next = product.colors.find((item) => item.id === nextId)
    setColorId(nextId)
    if (view === "back" && !next?.back) setView("front")
    setAdded(false)
  }

  function onAdd() {
    addItem({ productId: product.id, colorId: color.id, size, qty: 1 })
    setAdded(true)
  }

  return (
    <div className="wrap page">
      <div className="product-layout">
        <div className="product-gallery">
          <div className="product-stage">
            <img src={publicAsset(current.src)} alt={`${product.name} in ${color.name}, ${current.label.toLowerCase()}`} />
          </div>
          {views.length > 1 && (
            <div className="thumbs" role="group" aria-label="Front or back">
              {views.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={item.id === current.id}
                  onClick={() => setView(item.id)}
                >
                  <img src={publicAsset(item.src)} alt="" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="product-copy">
          <p className="section-label">LLPM</p>
          <h1>{product.name}</h1>
          <p className="price">{formatPrice(product.price)}</p>
          <p>{product.description}</p>

          <fieldset className="field">
            <legend>Color</legend>
            <div className="choices">
              {product.colors.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className="swatch"
                  aria-pressed={option.id === color.id}
                  aria-label={option.name}
                  onClick={() => chooseColor(option.id)}
                >
                  <span style={{ background: option.swatch || option.hex }} />
                </button>
              ))}
            </div>
            <p className="choice-name">{color.name}</p>
          </fieldset>

          {buyUrl ? (
            <>
              <div className="hero-actions">
                <a className="button" href={buyUrl}>Buy Now</a>
              </div>
              <p className="meta">Choose available options at the seller’s store.</p>
            </>
          ) : (
            <>
              <fieldset className="field">
                <legend>Size</legend>
                <div className="choices">
                  {product.sizes.map((option) => (
                    <button
                      key={option}
                      type="button"
                      className="size"
                      aria-pressed={option === size}
                      onClick={() => {
                        setSize(option)
                        setAdded(false)
                      }}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="hero-actions">
                <button className="button" type="button" onClick={onAdd}>
                  Add to bag
                </button>
              </div>
            </>
          )}
          {!buyUrl && added && (
            <p className="added" role="status">
              Added to your bag. <Link to="/cart">View bag</Link>
            </p>
          )}
          <p className="meta">
            Fit notes are still being written. See the <Link to="/contact">questions</Link>.
          </p>
        </div>
      </div>
    </div>
  )
}
