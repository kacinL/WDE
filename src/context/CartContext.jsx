import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { products } from '../data/products'
import { storage } from '../utils/storage'
import { SHIPPING_FLAT, FREE_SHIPPING_MIN } from '../data/shop'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => storage.get('cart', []))

  useEffect(() => {
    storage.set('cart', items)
  }, [items])

  const addItem = (productId, color, qty = 1) => {
    const key = `${productId}-${color}`
    setItems((prev) => {
      const found = prev.find((i) => i.key === key)
      if (found) return prev.map((i) => (i.key === key ? { ...i, qty: Math.min(i.qty + qty, 99) } : i))
      return [...prev, { key, productId, color, qty }]
    })
  }

  const updateQty = (key, qty) =>
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, qty: Math.max(1, Math.min(qty, 99)) } : i)))

  const removeItem = (key) => setItems((prev) => prev.filter((i) => i.key !== key))

  const clearCart = () => setItems([])

  // Gabungkan item keranjang dengan data produk
  const detailed = useMemo(
    () =>
      items
        .map((i) => {
          const product = products.find((p) => p.id === i.productId)
          if (!product) return null
          const color = product.colors.find((c) => c.name === i.color) || product.colors[0]
          return { ...i, product, colorObj: color, lineTotal: product.price * i.qty }
        })
        .filter(Boolean),
    [items],
  )

  const count = detailed.reduce((s, i) => s + i.qty, 0)
  const subtotal = detailed.reduce((s, i) => s + i.lineTotal, 0)

  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FLAT

  const value = {
    items: detailed,
    count,
    subtotal,
    shipping,
    total: subtotal + shipping,
    addItem,
    updateQty,
    removeItem,
    clearCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext)
