import { designs } from "../data/designs.js"
import { useTitle } from "../useTitle.js"

export default function Designs() {
  useTitle("Designs")
  return (
    <div className="wrap page">
      <div className="page-intro">
        <p className="section-label">Working marks</p>
        <h1 className="page-title">Designs</h1>
        <p className="lede">
          These are starter marks, traced from Harley’s lighthouse drawing, for him to revise,
          redraw, or set aside. The shop photos are the studio pictures. This gallery is the
          editable artwork behind them.
        </p>
      </div>
      <div className="design-grid">
        {designs.map((design) => (
          <article className="design-card" key={design.id}>
            <div className={`design-preview ${design.ground}`}>
              <img src={design.image} alt={design.name} />
            </div>
            <h2>{design.name}</h2>
            <p className="meta">{design.usedOn}</p>
            <p>{design.note}</p>
            <p className="file-name">{design.file}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
