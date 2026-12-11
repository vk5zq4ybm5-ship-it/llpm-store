import BagContents from "../components/BagContents.jsx"
import { useTitle } from "../useTitle.js"

export default function Cart() {
  useTitle("Your bag")
  return (
    <div className="wrap page">
      <div className="page-intro">
        <p className="section-label">Bag</p>
        <h1 className="page-title">Your bag</h1>
      </div>
      <BagContents />
    </div>
  )
}
