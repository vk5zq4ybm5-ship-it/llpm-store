import { Link } from "react-router-dom"
import { mission } from "../data/content.js"
import { useTitle } from "../useTitle.js"

export default function Mission() {
  useTitle("Mission")
  return (
    <div className="wrap page">
      <div className="page-intro prose">
        <p className="section-label">Mission</p>
        <h1 className="page-title">{mission.title}</h1>
        <p>{mission.statement}</p>
        <p>
          {mission.body}{" "}
          <a href={mission.conservancyUrl}>{mission.conservancyName}</a>.
        </p>
        <h2>The portion</h2>
        <p className="note">{mission.percentage}</p>
        <p className="note">{mission.confirm}</p>
        <p>
          <Link className="button" to="/shop">
            Shop the collection
          </Link>
        </p>
      </div>
    </div>
  )
}
