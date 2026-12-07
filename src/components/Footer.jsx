import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from './Icons'
import { Logo } from './Navbar'
import { BannerPattern } from './ui'

const menu = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/tentang-kami', label: 'About Us' },
]
const layanan = [
  { to: '/faq', label: 'FAQ' },
  { to: '/pengiriman', label: 'Delivery' },
  { to: '/request-design', label: 'Request' },
]
const socials = [
  { href: 'https://instagram.com', label: 'Instagram', Icon: InstagramIcon },
  { href: 'https://wa.me/6281234567890', label: 'WhatsApp', Icon: WhatsAppIcon },
  { href: 'https://tiktok.com', label: 'TikTok', Icon: TikTokIcon },
]

// Footer tampil di semua halaman (warna sekunder: hijau zaitun)
export default function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden bg-olive-700 text-cream-100">
      <BannerPattern opacity={0.06} />
      <div className="container-page relative grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream-200/80">
            Karya tangan, penuh cerita. Marketplace kerajinan tangan lokal yang menghubungkan pengrajin Nusantara dengan
            pembeli yang menghargai keunikan.
          </p>
        </div>

        <div>
          <h3 className="font-serif text-lg font-semibold text-cream-50">Menu</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {menu.map((m) => (
              <li key={m.to}>
                <Link to={m.to} className="text-cream-200/85 transition hover:text-terracotta-300">
                  {m.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-lg font-semibold text-cream-50">Layanan</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {layanan.map((m) => (
              <li key={m.to}>
                <Link to={m.to} className="text-cream-200/85 transition hover:text-terracotta-300">
                  {m.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-lg font-semibold text-cream-50">Hubungi Kami</h3>
          <div className="mt-4 flex gap-3">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex size-11 items-center justify-center rounded-full border border-cream-200/30 text-cream-100 transition hover:border-terracotta-400 hover:bg-terracotta-500"
              >
                <Icon className="size-5" />
              </a>
            ))}
          </div>
          <ul className="mt-5 space-y-2 text-sm text-cream-200/85">
            <li className="flex items-center gap-2">
              <Mail className="size-4 shrink-0" strokeWidth={1.5} /> halo@tangankita.id
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 shrink-0" strokeWidth={1.5} /> +62 812-3456-7890
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-4 shrink-0" strokeWidth={1.5} /> Jakarta Barat, Indonesia
            </li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-cream-200/15">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-cream-200/70 sm:flex-row">
          <p>© 2026 TanganKita. Dibuat oleh Kelompok 10 (LB11) — Web Design Essentials.</p>
          <p>Setiap pembelian mendukung pengrajin lokal.</p>
        </div>
      </div>
    </footer>
  )
}
