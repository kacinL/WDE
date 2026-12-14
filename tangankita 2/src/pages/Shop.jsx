import { useSearchParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, PackageSearch, Search } from 'lucide-react'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import { PageBanner } from '../components/ui'

const PER_PAGE = 12

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const page = Number(params.get('hal') || 1)

  // Pencarian berdasarkan nama & deskripsi produk
  const found = q
    ? products.filter((p) => `${p.name} ${p.short}`.toLowerCase().includes(q.toLowerCase()))
    : products

  const totalPages = Math.max(1, Math.ceil(found.length / PER_PAGE))
  const current = Math.min(page, totalPages)
  const shown = found.slice((current - 1) * PER_PAGE, current * PER_PAGE)

  const setQuery = (value) => setParams(value ? { q: value } : {}, { replace: true })

  const goPage = (n) => {
    const next = new URLSearchParams(params)
    next.set('hal', n)
    setParams(next)
    window.scrollTo({ top: 300 })
  }

  return (
    <>
      <PageBanner
        eyebrow="Shop"
        title="Katalog Kerajinan Tangan"
        subtitle="Setiap produk dibuat satu per satu oleh pengrajin lokal. Cari karya yang paling cocok untukmu."
      />

      <div className="container-page py-10">
        {/* Search bar (F-pattern: kiri atas) */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="relative -mt-16 mb-10 rounded-2xl bg-cream-50 p-2 shadow-card-hover"
          role="search"
        >
          <Search className="pointer-events-none absolute top-1/2 left-6 size-5 -translate-y-1/2 text-muted" strokeWidth={1.5} />
          <input
            type="search"
            value={q}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari tas rajut, keranjang rotan, syal tenun…"
            className="w-full rounded-xl bg-transparent py-3.5 pr-4 pl-12 text-base outline-none placeholder:text-muted/70"
            aria-label="Cari produk"
          />
        </form>

        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="section-title">Semua Produk</h2>
          <p className="text-sm text-muted">
            <span className="font-semibold text-ink">{found.length}</span> produk
            {q && (
              <>
                {' '}untuk “<span className="font-semibold text-ink">{q}</span>”
              </>
            )}
          </p>
        </div>

        {shown.length ? (
          // Grid 4 kolom (sesuai keputusan desain)
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {shown.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="card flex flex-col items-center px-6 py-16 text-center">
            <PackageSearch className="size-12 text-olive-500" strokeWidth={1.2} />
            <h3 className="mt-4 font-serif text-xl font-semibold">Produk tidak ditemukan</h3>
            <p className="mt-2 max-w-sm text-sm text-muted">
              Coba kata kunci lain. Tidak menemukan yang kamu cari? Ajukan lewat Request Design.
            </p>
            <button onClick={() => setQuery('')} className="btn-outline mt-6">
              Reset pencarian
            </button>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav className="mt-12 flex items-center justify-center gap-2" aria-label="Halaman">
            <button
              onClick={() => goPage(current - 1)}
              disabled={current === 1}
              className="flex size-11 items-center justify-center rounded-full border border-cream-300 hover:bg-cream-200 disabled:opacity-40"
              aria-label="Halaman sebelumnya"
            >
              <ChevronLeft className="size-4" strokeWidth={1.5} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                onClick={() => goPage(n)}
                aria-current={n === current ? 'page' : undefined}
                className={`size-11 rounded-full text-sm font-semibold ${
                  n === current ? 'bg-olive-600 text-cream-50' : 'border border-cream-300 hover:bg-cream-200'
                }`}
              >
                {n}
              </button>
            ))}
            <button
              onClick={() => goPage(current + 1)}
              disabled={current === totalPages}
              className="flex size-11 items-center justify-center rounded-full border border-cream-300 hover:bg-cream-200 disabled:opacity-40"
              aria-label="Halaman berikutnya"
            >
              <ChevronRight className="size-4" strokeWidth={1.5} />
            </button>
          </nav>
        )}
      </div>
    </>
  )
}
