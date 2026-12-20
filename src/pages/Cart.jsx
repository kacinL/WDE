import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, ShoppingCart, Trash2 } from 'lucide-react'
import { ProductImage } from '../components/ProductArt'
import { QuantityStepper } from '../components/ui'
import { useCart } from '../context/CartContext'
import { FREE_SHIPPING_MIN } from '../data/shop'
import { useAuth } from '../context/AuthContext'
import { formatRupiah } from '../utils/format'

export default function Cart() {
  const cart = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const checkout = () => navigate(user ? '/checkout' : '/login?redirect=/checkout')

  if (!cart.items.length) {
    return (
      <div className="container-page py-20">
        <div className="card mx-auto flex max-w-lg flex-col items-center px-6 py-16 text-center">
          <span className="flex size-20 items-center justify-center rounded-full bg-cream-200 text-olive-700">
            <ShoppingCart className="size-9" strokeWidth={1.3} />
          </span>
          <h1 className="mt-6 font-serif text-3xl font-semibold">Keranjangmu masih kosong</h1>
          <p className="mt-2 text-muted">Yuk, temukan karya tangan unik dari pengrajin lokal.</p>
          <Link to="/shop" className="btn-primary mt-8">
            Belanja Sekarang <ArrowRight className="size-4" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    )
  }

  const toFree = FREE_SHIPPING_MIN - cart.subtotal

  return (
    <div className="container-page py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-4xl font-semibold sm:text-5xl">Keranjang Belanja</h1>
          <p className="mt-1 text-muted">({cart.count} produk)</p>
        </div>
        <Link to="/shop" className="font-semibold text-olive-700">
          Lanjut Belanja →
        </Link>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[1fr_380px]">
        {/* Daftar barang */}
        <ul className="card divide-y divide-cream-300 p-2 sm:p-4">
          {cart.items.map((item) => (
            <li key={item.key} className="flex gap-4 p-3 sm:gap-6 sm:p-4">
              <Link to={`/produk/${item.product.slug}`} className="size-24 shrink-0 overflow-hidden rounded-xl sm:size-32">
                <ProductImage product={item.product} color={item.colorObj.hex} className="h-full w-full" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Link to={`/produk/${item.product.slug}`} className="font-serif text-lg leading-snug font-semibold sm:text-xl">
                      {item.product.name}
                    </Link>
                    <p className="mt-1 text-sm text-muted">{formatRupiah(item.product.price)}</p>
                  </div>
                  <p className="price shrink-0 text-base sm:text-lg">{formatRupiah(item.lineTotal)}</p>
                </div>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                  <p className="flex items-center gap-2 text-sm text-muted">
                    <span className="size-4 rounded-full border border-ink/10" style={{ backgroundColor: item.colorObj.hex }} />
                    Warna: {item.colorObj.name}
                  </p>
                  <div className="flex items-center gap-2">
                    <QuantityStepper size="sm" value={item.qty} onChange={(v) => cart.updateQty(item.key, v)} />
                    <button
                      onClick={() => cart.removeItem(item.key)}
                      className="rounded-full p-2 text-muted"
                      aria-label={`Hapus ${item.product.name}`}
                    >
                      <Trash2 className="size-[18px]" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="space-y-6 lg:sticky lg:top-24">
          {/* Ringkasan Belanja */}
          <div className="card p-6">
            <h2 className="font-serif text-2xl font-semibold">Ringkasan Belanja</h2>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Sub Total</dt>
                <dd className="font-semibold">{formatRupiah(cart.subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Ongkos Kirim</dt>
                <dd className="font-semibold">{cart.shipping ? formatRupiah(cart.shipping) : 'Gratis'}</dd>
              </div>
            </dl>
            {toFree > 0 && (
              <p className="mt-4 rounded-xl bg-cream-200 px-4 py-2.5 text-xs text-olive-800">
                Tambah {formatRupiah(toFree)} lagi untuk <b>gratis ongkir</b>.
              </p>
            )}
            <div className="mt-5 flex items-baseline justify-between border-t border-cream-300 pt-5">
              <span className="font-serif text-xl font-semibold">Total</span>
              <span className="price text-2xl">{formatRupiah(cart.total)}</span>
            </div>
            <button onClick={checkout} className="btn-primary mt-6 w-full py-4 text-base">
              Checkout <ArrowRight className="size-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
