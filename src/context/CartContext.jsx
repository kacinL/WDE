import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { products } from '../data/products'
import { storage } from '../utils/storage'
import { PROMO_CODES, SHIPPING_FLAT, FREE_SHIPPING_MIN } from '../data/shop'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => storage.get('cart', []))
  const [promo, setPromo] = useState(() => storage.get('promo', null))

  useEffect(() => {
    storage.set('cart', items)
  }, [items])
  useEffect(() => {
    storage.set('promo', promo)
  }, [promo])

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

  const clearCart = () => {
    setItems([])
    setPromo(null)
  }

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

  let discount = 0
  const promoInfo = promo ? PROMO_CODES[promo] : null
  if (promoInfo && (!promoInfo.min || subtotal >= promoInfo.min)) {
    discount = promoInfo.type === 'percent' ? Math.round((subtotal * promoInfo.value) / 100) : promoInfo.value
  }
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FLAT

  const applyPromo = (code) => {
    const c = code.trim().toUpperCase()
    const info = PROMO_CODES[c]
    if (!info) return { ok: false, message: 'Kode promo tidak ditemukan.' }
    if (info.min && subtotal < info.min)
      return { ok: false, message: `Minimal belanja Rp${info.min.toLocaleString('id-ID')} untuk kode ini.` }
    setPromo(c)
    return { ok: true, message: `${info.label} berhasil dipakai.` }
  }

  const value = {
    items: detailed,
    count,
    subtotal,
    discount,
    shipping,
    total: Math.max(0, subtotal - discount + shipping),
    promo,
    promoInfo,
    addItem,
    updateQty,
    removeItem,
    clearCart,
    applyPromo,
    removePromo: () => setPromo(null),
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext)
