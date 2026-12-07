import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, PackageSearch, Search, SlidersHorizontal, Star, X } from 'lucide-react'
import { categories, products } from '../data/products'
import ProductCard from '../components/ProductCard'
import { PageBanner } from '../components/ui'

const PER_PAGE = 12

const priceRanges = [
  { id: 'p1', label: 'Di bawah Rp50.000', min: 0, max: 49999 },
  { id: 'p2', label: 'Rp50.000 – Rp100.000', min: 50000, max: 100000 },
  { id: 'p3', label: 'Rp100.000 – Rp250.000', min: 100001, max: 250000 },
  { id: 'p4', label: 'Rp250.000 – Rp500.000', min: 250001, max: 500000 },
  { id: 'p5', label: 'Di atas Rp500.000', min: 500001, max: Infinity },
]

const ratingOptions = [5, 4.8, 4.7, 4.5]

const sorts = [
  { id: 'populer', label: 'Terpopuler' },
  { id: 'rating', label: 'Rating Tertinggi' },
  { id: 'termurah', label: 'Harga Terendah' },
  { id: 'termahal', label: 'Harga Tertinggi' },
]

function Checkbox({ checked, onChange, children }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 rounded-lg py-1.5 text-sm text-ink hover:text-olive-700">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="size-[18px] rounded border-cream-400 accent-olive-600"
      />
      {children}
    </label>
  )
}

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const [showFilter, setShowFilter] = useState(false)

  const q = params.get('q') || ''
  const selCats = params.getAll('kategori')
  const selPrices = params.getAll('harga')
  const minRating = params.get('rating') ? Number(params.get('rating')) : null
  const sort = params.get('urut') || 'populer'
  const page = Number(params.get('hal') || 1)

  // Helper untuk memperbarui query URL (filter bisa dibagikan lewat link)
  const update = (fn) => {
    const next = new URLSearchParams(params)
    fn(next)
    next.delete('hal')
    setParams(next, { replace: true })
  }
  const toggleMulti = (key, value) =>
    update((n) => {
      const vals = n.getAll(key)
      n.delete(key)
      ;(vals.includes(value) ? vals.filter((v) => v !== value) : [...vals, value]).forEach((v) => n.append(key, v))
    })

  // Filter + urutkan (data kecil, cukup dihitung setiap render)
  const sorters = {
    populer: (a, b) => b.sold - a.sold,
    rating: (a, b) => b.rating - a.rating,
    termurah: (a, b) => a.price - b.price,
    termahal: (a, b) => b.price - a.price,
  }
  const filtered = products
    .filter((p) => {
      if (q && !`${p.name} ${p.short} ${p.category}`.toLowerCase().includes(q.toLowerCase())) return false
      if (selCats.length && !selCats.includes(p.category)) return false
      if (selPrices.length) {
        const ok = selPrices.some((id) => {
          const r = priceRanges.find((x) => x.id === id)
          return r && p.price >= r.min && p.price <= r.max
        })
        if (!ok) return false
      }
      if (minRating && p.rating < minRating) return false
      return true
    })
    .sort(sorters[sort] || sorters.populer)

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const current = Math.min(page, totalPages)
  const shown = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE)
  const activeCount = selCats.length + selPrices.length + (minRating ? 1 : 0)

  const goPage = (n) => {
    const next = new URLSearchParams(params)
    next.set('hal', n)
    setParams(next)
    window.scrollTo({ top: 300, behavior: 'smooth' })
  }

  const resetFilters = () => setParams(q ? { q } : {}, { replace: true })

  const filters = (
    <div className="space-y-7">
      <div>
        <h3 className="mb-2 font-serif text-lg font-semibold">Kategori</h3>
        {categories.map((c) => (
          <Checkbox key={c.slug} checked={selCats.includes(c.slug)} onChange={() => toggleMulti('kategori', c.slug)}>
            {c.name}
          </Checkbox>
        ))}
      </div>
      <div>
        <h3 className="mb-2 font-serif text-lg font-semibold">Harga</h3>
        {priceRanges.map((r) => (
          <Checkbox key={r.id} checked={selPrices.includes(r.id)} onChange={() => toggleMulti('harga', r.id)}>
            {r.label}
          </Checkbox>
        ))}
      </div>
      <div>
        <h3 className="mb-2 font-serif text-lg font-semibold">Rating</h3>
        {ratingOptions.map((r) => (
          <Checkbox
            key={r}
            checked={minRating === r}
            onChange={() => update((n) => (minRating === r ? n.delete('rating') : n.set('rating', r)))}
          >
            <span className="flex items-center gap-1">
              <Star className="size-4 fill-terracotta-400 text-terracotta-400" strokeWidth={1.5} />
              {r === 5 ? '5.0' : `${r} ke atas`}
            </span>
          </Checkbox>
        ))}
      </div>
      {activeCount > 0 && (
        <button onClick={resetFilters} className="btn-ghost w-full border border-cream-300">
          Hapus semua filter
        </button>
      )}
    </div>
  )

  return (
    <>
      <PageBanner
        eyebrow="Shop"
        title="Katalog Kerajinan Tangan"
        subtitle="Setiap produk dibuat satu per satu oleh pengrajin lokal. Gunakan filter untuk menemukan karya yang paling cocok untukmu."
      />

      <div className="container-page py-10">
        {/* Search bar */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="relative -mt-16 mb-10 rounded-2xl bg-cream-50 p-2 shadow-card-hover"
          role="search"
        >
          <Search className="pointer-events-none absolute top-1/2 left-6 size-5 -translate-y-1/2 text-muted" strokeWidth={1.5} />
          <input
            type="search"
            value={q}
            onChange={(e) => update((n) => (e.target.value ? n.set('q', e.target.value) : n.delete('q')))}
            placeholder="Cari tas rajut, keranjang rotan, syal tenun…"
            className="w-full rounded-xl bg-transparent py-3.5 pr-4 pl-12 text-base outline-none placeholder:text-muted/70"
            aria-label="Cari produk"
          />
        </form>

        <div className="grid gap-10 lg:grid-cols-[230px_1fr]">
          {/* Sidebar filter (F-pattern: kiri atas) */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">{filters}</div>
          </aside>

          <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted">
                Menampilkan <span className="font-semibold text-ink">{filtered.length}</span> produk
                {q && (
                  <>
                    {' '}untuk “<span className="font-semibold text-ink">{q}</span>”
                  </>
                )}
              </p>
              <div className="flex items-center gap-2">
                <button onClick={() => setShowFilter(true)} className="btn-ghost border border-cream-300 px-4 py-2 lg:hidden">
                  <SlidersHorizontal className="size-4" strokeWidth={1.5} /> Filter
                  {activeCount > 0 && <span className="rounded-full bg-terracotta-500 px-2 text-xs text-white">{activeCount}</span>}
                </button>
                <label className="sr-only" htmlFor="urut">Urutkan</label>
                <select
                  id="urut"
                  value={sort}
                  onChange={(e) => update((n) => n.set('urut', e.target.value))}
                  className="rounded-full border border-cream-300 bg-cream-50 px-4 py-2 text-sm outline-none focus:border-olive-500"
                >
                  {sorts.map((s) => (
                    <option key={s.id} value={s.id}>
                      Urutkan: {s.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {shown.length ? (
              <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 xl:grid-cols-4">
                {shown.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            ) : (
              <div className="card flex flex-col items-center px-6 py-16 text-center">
                <PackageSearch className="size-12 text-olive-500" strokeWidth={1.2} />
                <h3 className="mt-4 font-serif text-xl font-semibold">Produk tidak ditemukan</h3>
                <p className="mt-2 max-w-sm text-sm text-muted">
                  Coba kata kunci lain atau kurangi filter. Tidak menemukan yang kamu cari? Ajukan lewat Request Design.
                </p>
                <button onClick={() => setParams({})} className="btn-outline mt-6">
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
                    className={`size-11 rounded-full text-sm font-semibold transition ${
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
        </div>
      </div>

      {/* Drawer filter untuk mobile */}
      {showFilter && (
        <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="Filter produk">
          <div className="absolute inset-0 bg-ink/40" onClick={() => setShowFilter(false)} />
          <div className="absolute inset-y-0 left-0 w-[85%] max-w-sm overflow-y-auto bg-cream-100 p-6 shadow-card-hover">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-serif text-2xl font-semibold">Filter</h2>
              <button onClick={() => setShowFilter(false)} className="rounded-full p-2 hover:bg-cream-200" aria-label="Tutup filter">
                <X className="size-5" strokeWidth={1.5} />
              </button>
            </div>
            {filters}
            <button onClick={() => setShowFilter(false)} className="btn-secondary mt-8 w-full">
              Tampilkan {filtered.length} produk
            </button>
          </div>
        </div>
      )}
    </>
  )
}
