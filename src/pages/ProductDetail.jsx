import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Clock, HandHeart, MapPin, Ruler, ShoppingBag, Truck, Palette as PaletteIcon, Layers } from 'lucide-react'
import { getCategory, getProduct, products, sampleReviews } from '../data/products'
import { ProductImage } from '../components/ProductArt'
import ProductCard from '../components/ProductCard'
import { Breadcrumb, QuantityStepper, SectionHeader, StarRating } from '../components/ui'
import { formatRupiah, initials } from '../utils/format'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import NotFound from './NotFound'

const tabs = [
  { id: 'deskripsi', label: 'Deskripsi' },
  { id: 'detail', label: 'Detail Produk' },
  { id: 'ulasan', label: 'Ulasan' },
]

export default function ProductDetail() {
  const { slug } = useParams()
  const product = getProduct(slug)
  if (!product) return <NotFound />
  // key = slug agar state (warna, jumlah, gambar) ter-reset saat pindah produk
  return <ProductView key={slug} product={product} />
}

function ProductView({ product }) {
  const navigate = useNavigate()
  const { addItem } = useCart()
  const notify = useToast()
  const [color, setColor] = useState(product.colors[0])
  const [qty, setQty] = useState(1)
  const [view, setView] = useState(0)
  const [tab, setTab] = useState('deskripsi')

  const category = getCategory(product.category)
  const related = products.filter((p) => p.category === product.category && p.id !== product.id)
  const more = products.filter((p) => p.category !== product.category && p.featured)
  const similar = [...related, ...more].slice(0, 4)

  const addToCart = () => {
    addItem(product.id, color.name, qty)
    notify(`${qty} × ${product.name} ditambahkan ke keranjang`)
  }
  const buyNow = () => {
    addItem(product.id, color.name, qty)
    navigate('/keranjang')
  }

  return (
    <div className="container-page py-8">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Shop', to: '/shop' },
          { label: category.name, to: `/shop?kategori=${category.slug}` },
          { label: product.name },
        ]}
      />

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Galeri: thumbnail di kiri, gambar utama di kanan */}
        <div className="flex flex-col-reverse gap-4 sm:flex-row">
          <div className="flex gap-3 sm:flex-col">
            {[0, 1, 2, 3].map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`size-20 shrink-0 overflow-hidden rounded-xl transition sm:size-24 ${
                  view === v ? 'ring-2 ring-olive-600 ring-offset-2 ring-offset-cream-100' : 'opacity-70 hover:opacity-100'
                }`}
                aria-label={`Lihat gambar ${v + 1}`}
              >
                <ProductImage product={product} color={color.hex} variant={v} className="h-full w-full" />
              </button>
            ))}
          </div>
          <div className="aspect-square flex-1 overflow-hidden rounded-3xl shadow-card">
            <ProductImage product={product} color={color.hex} variant={view} className="h-full w-full" />
          </div>
        </div>

        {/* Info produk */}
        <div>
          <p className="text-sm font-semibold tracking-wide text-olive-600 uppercase">{category.name}</p>
          <h1 className="mt-2 font-serif text-4xl leading-tight font-semibold sm:text-5xl">{product.name}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
            <StarRating value={product.rating} showValue />
            <button onClick={() => setTab('ulasan')} className="underline-offset-4 hover:text-olive-700 hover:underline">
              {product.reviews} ulasan
            </button>
            <span>•</span>
            <span>{product.sold} terjual</span>
          </div>

          <p className="price mt-6 text-3xl">{formatRupiah(product.price)}</p>
          <p className="mt-5 leading-relaxed text-muted">{product.short}</p>

          <div className="mt-5 flex items-center gap-2 text-sm text-muted">
            <MapPin className="size-4 text-olive-600" strokeWidth={1.5} />
            Dibuat oleh <span className="font-semibold text-ink">{product.artisan}</span>
          </div>

          {/* Pilih Warna */}
          <div className="mt-8">
            <p className="label">
              Pilih Warna: <span className="font-normal text-muted">{color.name}</span>
            </p>
            <div className="mt-2 flex gap-3">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setColor(c)}
                  className={`size-11 rounded-full border border-ink/10 transition ${
                    color.name === c.name ? 'ring-2 ring-olive-600 ring-offset-2 ring-offset-cream-100' : 'hover:scale-110'
                  }`}
                  style={{ backgroundColor: c.hex }}
                  aria-label={`Warna ${c.name}`}
                  aria-pressed={color.name === c.name}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          {/* Jumlah */}
          <div className="mt-6">
            <p className="label">Jumlah</p>
            <QuantityStepper value={qty} onChange={setQty} />
          </div>

          {/* Tombol aksi (warna aksen terakota) */}
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <button onClick={addToCart} className="btn-primary py-4 text-base">
              <ShoppingBag className="size-5" strokeWidth={1.5} /> Tambah ke Keranjang
            </button>
            <button onClick={buyNow} className="btn-outline py-4 text-base">
              Beli Sekarang
            </button>
          </div>

          <div className="mt-8 grid gap-3 rounded-2xl bg-cream-50 p-5 text-sm shadow-card sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <Truck className="mt-0.5 size-5 shrink-0 text-olive-600" strokeWidth={1.5} />
              <div>
                <p className="font-semibold">Estimasi pengiriman</p>
                <p className="text-muted">2–5 hari kerja setelah dikemas</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 size-5 shrink-0 text-olive-600" strokeWidth={1.5} />
              <div>
                <p className="font-semibold">Waktu pembuatan</p>
                <p className="text-muted">{product.details.waktu}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Deskripsi / Detail Produk / Ulasan */}
      <section className="mt-16">
        <div className="flex gap-2 overflow-x-auto border-b border-cream-300" role="tablist">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`-mb-px border-b-2 px-5 py-3 font-serif text-lg whitespace-nowrap transition ${
                tab === t.id ? 'border-terracotta-500 font-semibold text-ink' : 'border-transparent text-muted hover:text-ink'
              }`}
            >
              {t.label}
              {t.id === 'ulasan' && ` (${product.reviews})`}
            </button>
          ))}
        </div>

        <div className="max-w-3xl py-8" role="tabpanel">
          {tab === 'deskripsi' && (
            <div className="space-y-4 leading-relaxed text-muted">
              <p>{product.short}</p>
              <p>{product.description}</p>
              <ul className="list-disc space-y-1 pl-5 text-ink">
                <li>Ukuran: {product.details.ukuran}</li>
                <li>Bahan: {product.details.bahan}</li>
                <li>Warna: {product.colors.map((c) => c.name).join(', ')}</li>
                <li>Handmade dengan cinta</li>
              </ul>
            </div>
          )}

          {tab === 'detail' && (
            <dl className="grid gap-4 sm:grid-cols-2">
              {[
                { Icon: Ruler, k: 'Ukuran', v: product.details.ukuran },
                { Icon: Layers, k: 'Bahan', v: product.details.bahan },
                { Icon: PaletteIcon, k: 'Pilihan warna', v: product.colors.map((c) => c.name).join(', ') },
                { Icon: Clock, k: 'Waktu pembuatan', v: product.details.waktu },
                { Icon: MapPin, k: 'Pengrajin', v: product.artisan },
                { Icon: HandHeart, k: 'Teknik', v: `${category.name} — 100% buatan tangan` },
              ].map(({ Icon, k, v }) => (
                <div key={k} className="flex items-start gap-3 rounded-2xl bg-cream-50 p-4 shadow-card">
                  <Icon className="mt-0.5 size-5 shrink-0 text-olive-600" strokeWidth={1.5} />
                  <div>
                    <dt className="text-xs tracking-wide text-muted uppercase">{k}</dt>
                    <dd className="mt-0.5 font-medium">{v}</dd>
                  </div>
                </div>
              ))}
            </dl>
          )}

          {tab === 'ulasan' && (
            <div>
              <div className="mb-6 flex items-center gap-6 rounded-2xl bg-cream-50 p-5 shadow-card">
                <p className="font-serif text-5xl font-semibold">{product.rating.toFixed(1)}</p>
                <div>
                  <StarRating value={product.rating} size="size-5" />
                  <p className="mt-1 text-sm text-muted">Berdasarkan {product.reviews} ulasan pembeli</p>
                </div>
              </div>
              <ul className="space-y-5">
                {sampleReviews.map((r) => (
                  <li key={r.name} className="border-b border-cream-300 pb-5">
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 items-center justify-center rounded-full bg-olive-600 text-sm font-semibold text-cream-50">
                        {initials(r.name)}
                      </span>
                      <div>
                        <p className="text-sm font-semibold">{r.name}</p>
                        <p className="text-xs text-muted">{r.date}</p>
                      </div>
                    </div>
                    <div className="mt-3">
                      <StarRating value={r.rating} size="size-3.5" />
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{r.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Produk serupa */}
      <section className="mt-8">
        <SectionHeader title="Kamu Mungkin Juga Suka" linkTo={`/shop?kategori=${category.slug}`} />
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {similar.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <p className="mt-10 text-center text-sm text-muted">
        Ingin versi custom dari produk ini?{' '}
        <Link to="/request-design" className="font-semibold text-terracotta-600 hover:underline">
          Ajukan Request Design
        </Link>
      </p>
    </div>
  )
}
