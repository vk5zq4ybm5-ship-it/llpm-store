import { createContext, useContext, useEffect, useMemo, useState } from "react"

const STORAGE_KEY = "llpm-bag"
const CartContext = createContext(null)

function readBag() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (!Array.isArray(saved)) return []
    return saved.filter(
      (item) => item && item.productId && item.colorId && item.size && item.qty > 0,
    )
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readBag)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const api = useMemo(() => {
    function addItem({ productId, colorId, size, qty = 1 }) {
      setItems((current) => {
        const index = current.findIndex(
          (item) =>
            item.productId === productId && item.colorId === colorId && item.size === size,
        )
        if (index === -1) {
          return [...current, { id: crypto.randomUUID(), productId, colorId, size, qty }]
        }
        return current.map((item, i) =>
          i === index ? { ...item, qty: item.qty + qty } : item,
        )
      })
    }

    function setQty(id, qty) {
      setItems((current) => {
        if (qty < 1) return current.filter((item) => item.id !== id)
        return current.map((item) => (item.id === id ? { ...item, qty } : item))
      })
    }

    function removeItem(id) {
      setItems((current) => current.filter((item) => item.id !== id))
    }

    return { items, addItem, setQty, removeItem }
  }, [items])

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>
}

export function useCart() {
  const value = useContext(CartContext)
  if (!value) throw new Error("useCart must be used inside CartProvider")
  return value
}
