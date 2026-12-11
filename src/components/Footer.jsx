import { Link } from "react-router-dom"
import EmailSignup from "./EmailSignup.jsx"

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Link className="logo" to="/">
            LLPM
          </Link>
          <p>Live fully. Live generously. Live like Patrick.</p>
          <p>In memory of Patrick Moore.</p>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <Link to="/shop">Shop</Link>
          <Link to="/about">About Patrick</Link>
          <Link to="/mission">Mission</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/designs">Designs</Link>
        </nav>
        <EmailSignup />
      </div>
      <div className="wrap footer-end">
        <p>
          A portion of proceeds is intended for the preservation and restoration of the Golden
          Gate National Parks. The share is still to be set.
        </p>
      </div>
    </footer>
  )
}
