import { Minus, Plus, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

// ---------- Rating bintang ----------
export function StarRating({ value, size = 'size-4', showValue = false, count }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex" aria-label={`Rating ${value} dari 5`}>
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            strokeWidth={1.5}
            className={`${size} ${i <= Math.round(value) ? 'fill-terracotta-400 text-terracotta-400' : 'text-cream-400'}`}
          />
        ))}
      </div>
      {showValue && <span className="text-sm font-semibold text-ink">{value.toFixed(1)}</span>}
      {count !== undefined && <span className="text-xs text-muted">({count})</span>}
    </div>
  )
}

// ---------- Pengatur jumlah ( - 1 + ) ----------
export function QuantityStepper({ value, onChange, min = 1, max = 99, size = 'md' }) {
  const btn = size === 'sm' ? 'size-8' : 'size-11'
  return (
    <div className="inline-flex items-center rounded-full border border-cream-300 bg-white">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className={`${btn} flex items-center justify-center rounded-full text-olive-700 transition hover:bg-cream-200 disabled:opacity-40`}
        aria-label="Kurangi jumlah"
      >
        <Minus className="size-4" strokeWidth={1.5} />
      </button>
      <span className={`${size === 'sm' ? 'w-8 text-sm' : 'w-10'} text-center font-semibold`} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className={`${btn} flex items-center justify-center rounded-full text-olive-700 transition hover:bg-cream-200 disabled:opacity-40`}
        aria-label="Tambah jumlah"
      >
        <Plus className="size-4" strokeWidth={1.5} />
      </button>
    </div>
  )
}

// ---------- Banner halaman (warna sekunder: hijau zaitun) ----------
export function PageBanner({ eyebrow, title, subtitle, children }) {
  return (
    <section className="relative overflow-hidden bg-olive-600 text-cream-50">
      <BannerPattern />
      <div className="container-page relative py-14 sm:py-20">
        {eyebrow && <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-olive-300 uppercase">{eyebrow}</p>}
        <h1 className="max-w-2xl font-serif text-4xl font-semibold text-cream-50 sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-xl text-base text-cream-200/90">{subtitle}</p>}
        {children}
      </div>
    </section>
  )
}

// Motif anyaman halus untuk latar banner
export function BannerPattern({ opacity = 0.12 }) {
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" style={{ opacity }}>
      <defs>
        <pattern id="banner-weave" width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M0 12h48M0 36h48" stroke="#f7f1e5" strokeWidth="1" />
          <path d="M12 0v48M36 0v48" stroke="#f7f1e5" strokeWidth="1" strokeDasharray="12 12" />
          <path d="M36 12v48" stroke="#f7f1e5" strokeWidth="1" strokeDasharray="12 12" strokeDashoffset="12" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#banner-weave)" />
    </svg>
  )
}

// ---------- Breadcrumb ----------
export function Breadcrumb({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-muted">
      {items.map((it, i) => (
        <span key={i} className="flex items-center gap-1">
          {i > 0 && <ChevronRight className="size-3.5" strokeWidth={1.5} />}
          {it.to ? (
            <Link to={it.to} className="hover:text-olive-700">
              {it.label}
            </Link>
          ) : (
            <span className="text-ink">{it.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}

// ---------- Judul section dengan link "Lihat Semua" ----------
export function SectionHeader({ title, subtitle, linkTo, linkLabel = 'Lihat Semua' }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
      </div>
      {linkTo && (
        <Link to={linkTo} className="shrink-0 text-sm font-semibold text-olive-700 hover:text-terracotta-600">
          {linkLabel} →
        </Link>
      )}
    </div>
  )
}

// ---------- Field form dengan label & pesan error ----------
export function Field({ label, error, hint, children, htmlFor }) {
  return (
    <div>
      {label && (
        <label htmlFor={htmlFor} className="label">
          {label}
        </label>
      )}
      {children}
      {error ? <p className="error-text">{error}</p> : hint ? <p className="mt-1 text-xs text-muted">{hint}</p> : null}
    </div>
  )
}
