// Ikon outline tipis (stroke 1.5) agar seragam dengan ikon lucide-react.

const base = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

// ---------- Ikon kategori kerajinan ----------
const categoryPaths = {
  // bola benang + jarum rajut
  crochet: (
    <>
      <circle cx="10.5" cy="13" r="6.5" />
      <path d="M5 10.5c3 .5 7.5 3.5 10.5 7.5M4.5 14c3 0 7 2.5 8.5 5.4M7.5 7.3c2.5 1.7 6.6 6.6 7.4 10.6M11 6.5c2 2 4.6 5.5 5.3 8.5" />
      <path d="M15.5 8 21 2.5M20 2l1.5 1.5" />
    </>
  ),
  // keranjang anyaman
  rotan: (
    <>
      <path d="M3.5 10h17l-2 10h-13z" />
      <path d="M7 6.5c1.2-2 2.8-3 5-3s3.8 1 5 3" />
      <path d="M4.3 14h15.4M5.1 17.5h13.8M9 10l.6 10M15 10l-.6 10M12 10v10" />
    </>
  ),
  // jarum & benang
  jahit: (
    <>
      <path d="M4 20 18.5 5.5" />
      <ellipse cx="19.4" cy="4.6" rx="1.4" ry="2.2" transform="rotate(45 19.4 4.6)" />
      <path d="M17.5 7.5c-2 1-3.5 2.6-3.5 4.5s3 2 3 4-2.5 3.5-5 3.5" strokeDasharray="2 2" />
    </>
  ),
  // domba wol (felting)
  felting: (
    <>
      <path d="M7 16.5a3 3 0 0 1-1.6-5.5 3 3 0 0 1 4-3.5 3.2 3.2 0 0 1 5.4 0 3 3 0 0 1 4 3.5 3 3 0 0 1-1.6 5.5z" />
      <path d="M9 16.5V20M15 16.5V20" />
      <circle cx="12" cy="12" r="1.8" />
    </>
  ),
  // kain tenun
  tenun: (
    <>
      <rect x="4" y="3.5" width="16" height="17" rx="1.5" />
      <path d="M4 8h16M4 16h16" />
      <path d="m4 12 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2" />
    </>
  ),
  // hiasan dinding macrame
  macrame: (
    <>
      <path d="M3 4h18" />
      <path d="M6 4v3l6 6 6-6V4M9 4v3l3 3 3-3V4" />
      <path d="M12 13v2M9 15v6M12 15v6M15 15v6M10.5 13.5 9 15M13.5 13.5 15 15" />
    </>
  ),
  // rol tinta cetak
  printmaking: (
    <>
      <rect x="3" y="3.5" width="14" height="6" rx="2" />
      <path d="M17 6.5h2.5a1 1 0 0 1 1 1V11a1 1 0 0 1-1 1H11v2.5" />
      <rect x="9.5" y="14.5" width="3" height="6" rx="1" />
      <path d="M6 6.5h8" />
    </>
  ),
  // vas gerabah
  gerabah: (
    <>
      <path d="M9 3.5h6M9.8 3.5c0 2-2.8 3-3.8 6.5-1.3 4.5 1 9.5 6 9.5s7.3-5 6-9.5c-1-3.5-3.8-4.5-3.8-6.5" />
      <path d="M6.3 12.5h11.4M7 16h10" />
    </>
  ),
}

export function CategoryIcon({ slug, className = 'size-7' }) {
  return (
    <svg {...base} className={className} aria-hidden="true">
      {categoryPaths[slug] ?? <circle cx="12" cy="12" r="8" />}
    </svg>
  )
}

// ---------- Ikon media sosial (outline) ----------
export function InstagramIcon({ className = 'size-5' }) {
  return (
    <svg {...base} className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
    </svg>
  )
}

export function WhatsAppIcon({ className = 'size-5' }) {
  return (
    <svg {...base} className={className} aria-hidden="true">
      <path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3.2 3.2z" />
      <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .9c-1-.4-2.4-1.8-2.8-2.8l.9-1-1-2z" />
    </svg>
  )
}

export function TikTokIcon({ className = 'size-5' }) {
  return (
    <svg {...base} className={className} aria-hidden="true">
      <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" />
      <path d="M14 3c.4 2.8 2.3 4.6 5 4.8" />
    </svg>
  )
}

// ---------- Ikon tombol masuk cepat (logo penyedia) ----------
export function GoogleIcon({ className = 'size-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#EA4335" d="M12 10.2v3.9h5.4c-.24 1.4-1.66 4.1-5.4 4.1-3.25 0-5.9-2.7-5.9-6s2.65-6 5.9-6c1.85 0 3.1.79 3.8 1.47l2.6-2.5C16.8 3.6 14.6 2.6 12 2.6 6.8 2.6 2.6 6.8 2.6 12s4.2 9.4 9.4 9.4c5.4 0 9-3.8 9-9.2 0-.62-.07-1.1-.15-1.57z" />
    </svg>
  )
}

export function FacebookIcon({ className = 'size-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#1877F2" d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
    </svg>
  )
}

export function AppleIcon({ className = 'size-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="currentColor" d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  )
}

// ---------- Logo TanganKita ----------
export function LogoMark({ className = 'size-9' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="#5e6b3a" />
      <path d="M11 27c2.5-7.5 6-11 9-11s6.5 3.5 9 11" fill="none" stroke="#f7f1e5" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M15 27c1.6-4 3.2-6 5-6s3.4 2 5 6" fill="none" stroke="#f7f1e5" strokeWidth="1.6" strokeLinecap="round" opacity=".7" />
      <circle cx="20" cy="11.5" r="3" fill="#c1633d" />
    </svg>
  )
}
