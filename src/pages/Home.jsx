import { publicAsset } from "../publicAsset.js"
import { Link } from "react-router-dom"
import ProductCard from "../components/ProductCard.jsx"
import { products } from "../data/products.js"
import { mission } from "../data/content.js"
import lighthouse from "../../designs/lighthouse-line.png"
import { useTitle } from "../useTitle.js"

export default function Home() {
  useTitle("")
  const featured = products.filter((product) => product.featured)

  return (
    <>
      <div className="wrap hero">
        <div>
          <p className="eyebrow">In memory of Patrick Moore</p>
          <h1 className="wordmark">LLPM</h1>
          <p className="hero-name">LIVE LIKE PATRICK MOORE</p>
          <p className="tagline">Live fully. Live generously. Live like Patrick.</p>
          <p className="lede">
            A small collection made from a lighthouse Harley drew by hand. A portion of proceeds
            supports the preservation and restoration of the Golden Gate National Parks.
          </p>
          <div className="hero-actions">
            <Link className="button" to="/shop">
              Shop the collection
            </Link>
            <Link className="button secondary" to="/mission">
              Read the mission
            </Link>
          </div>
        </div>
        <div className="hero-art">
          <img src={lighthouse} alt="Harley’s ink drawing of a lighthouse, a cottage, and gulls" />
        </div>
      </div>

      <section className="wrap section">
        <div className="section-head">
          <div>
            <p className="section-label">The collection</p>
            <h2>The first pieces</h2>
          </div>
          <Link to="/shop">All pieces</Link>
        </div>
        <div className="product-grid">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="split">
          <figure className="sketch-frame">
            <img src={publicAsset("/images/harley-sketch.jpg")} alt="The original lighthouse drawing on cream paper" />
          </figure>
          <div>
            <p className="section-label">The drawing</p>
            <h2>Drawn by hand</h2>
            <p>
              The lighthouse on every piece started as ink on paper. Harley drew it. It is the
              mark for LLPM.
            </p>
            <p>
              The marks in the shop are traces of that drawing, set in type so they can be
              stitched, printed, or revised.
            </p>
          </div>
        </div>
      </section>

      <section className="mission-band">
        <div className="wrap">
          <p className="section-label" style={{ color: "inherit" }}>
            Why it exists
          </p>
          <h2>In Patrick’s memory</h2>
          <p>{mission.statement}</p>
          <p>
            <Link to="/mission">The mission</Link>
          </p>
        </div>
      </section>
    </>
  )
}
