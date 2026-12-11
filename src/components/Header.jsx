import { useEffect, useRef, useState } from "react"
import { NavLink, Link, useLocation } from "react-router-dom"
import { useCart } from "../commerce/cart-context.jsx"

import BagDrawer from "./BagDrawer.jsx"

const links = [
  ["Shop", "/shop"],
  ["About Patrick", "/about"],
  ["Mission", "/mission"],
  ["Contact", "/contact"],
]

export default function Header() {
  const { items } = useCart()
  const [open, setOpen] = useState(false)
  const dialogRef = useRef(null)
  const location = useLocation()
  const count = items.reduce((sum, item) => sum + item.qty, 0)

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <header className="header">
      <div className="header-inner">
        <Link className="logo" to="/">
          LLPM
        </Link>
        <nav id="primary-nav" className={open ? "nav open" : "nav"} aria-label="Primary">
          {links.map(([label, to]) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="header-tools">
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <button
            className="bag-link"
            type="button"
            aria-haspopup="dialog"
            aria-controls="bag-drawer"
            onClick={() => {
              setOpen(false)
              dialogRef.current.showModal()
            }}
          >
            Bag
            <span className="bag-count">{count}</span>
          </button>
        </div>
      </div>
      <BagDrawer dialogRef={dialogRef} />
    </header>
  )
}
