import { Link } from "react-router-dom"
import { useTitle } from "../useTitle.js"

export default function NotFound() {
  useTitle("Not found")
  return (
    <div className="wrap page">
      <h1 className="page-title">That page isn’t here</h1>
      <p>
        <Link to="/">Return home</Link>
      </p>
    </div>
  )
}
