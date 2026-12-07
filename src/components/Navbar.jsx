import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, ShoppingCart, UserRound, X } from 'lucide-react'
import { LogoMark } from './Icons'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { initials } from '../utils/format'

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/shop', label: 'Shop' },
  { to: '/request-design', label: 'Request Design' },
  { to: '/tentang-kami', label: 'About Us' },
]

export function Logo({ light = false, size = 'size-9' }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="TanganKita — ke beranda">
      <LogoMark className={size} />
      <span className={`font-serif text-xl font-semibold tracking-tight ${light ? 'text-cream-50' : 'text-olive-800'}`}>
        Tangan<span className="text-terracotta-500">Kita</span>
      </span>
    </Link>
  )
}

export default function Navbar() {
  const { count } = useCart()
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // Halaman Login & Register: navbar tanpa Cart/Profile (sesuai wireframe)
  const minimal = pathname === '/login' || pathname === '/daftar'

  const linkCls = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-medium transition ${
      isActive ? 'bg-olive-600 text-cream-50' : 'text-ink hover:bg-cream-200 hover:text-olive-700'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-cream-300/70 bg-cream-100/90 backdrop-blur-md">
      <div className="container-page flex h-[72px] items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkCls}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {!minimal && (
            <>
              <Link
                to="/keranjang"
                className="relative flex size-11 items-center justify-center rounded-full text-ink transition hover:bg-cream-200"
                aria-label={`Keranjang belanja, ${count} barang`}
              >
                <ShoppingCart className="size-[22px]" strokeWidth={1.5} />
                {count > 0 && (
                  <span className="absolute top-1 right-0.5 flex min-w-5 items-center justify-center rounded-full bg-terracotta-500 px-1 text-[11px] leading-5 font-bold text-white">
                    {count > 99 ? '99+' : count}
                  </span>
                )}
              </Link>
              {user ? (
                <Link
                  to="/profil"
                  className="flex size-10 items-center justify-center rounded-full bg-olive-600 text-sm font-semibold text-cream-50 ring-2 ring-cream-50 transition hover:bg-olive-700"
                  aria-label="Profil saya"
                  title={user.name}
                >
                  {initials(user.name)}
                </Link>
              ) : (
                <Link to="/login" className="hidden items-center gap-2 rounded-full border border-olive-600 px-4 py-2 text-sm font-semibold text-olive-700 transition hover:bg-olive-600 hover:text-cream-50 sm:inline-flex">
                  <UserRound className="size-4" strokeWidth={1.5} />
                  Masuk
                </Link>
              )}
            </>
          )}
          <button
            className="flex size-11 items-center justify-center rounded-full hover:bg-cream-200 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
          >
            {open ? <X className="size-6" strokeWidth={1.5} /> : <Menu className="size-6" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {open && (
        <nav className="border-t border-cream-300 bg-cream-100 md:hidden" aria-label="Navigasi mobile">
          <div className="container-page flex flex-col gap-1 py-4">
            {navLinks.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={linkCls} onClick={() => setOpen(false)}>
                {l.label}
              </NavLink>
            ))}
            {!user && (
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Link to="/login" className="btn-outline" onClick={() => setOpen(false)}>Masuk</Link>
                <Link to="/daftar" className="btn-secondary" onClick={() => setOpen(false)}>Daftar</Link>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  )
}
