export const formatRupiah = (n) =>
  'Rp' + Math.round(n).toLocaleString('id-ID')

// Kelas input form: border normal (krem) atau error (terakota)
export const inputClass = (error, extra = '') =>
  [
    'input',
    error
      ? 'border-terracotta-500 focus:border-terracotta-500 focus:ring-terracotta-300/30'
      : 'border-cream-300 focus:border-olive-500 focus:ring-olive-300/30',
    extra,
  ].join(' ')

export const initials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('') || 'TK'

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
export const isPhone = (v) => /^(\+62|62|0)8[0-9]{7,12}$/.test(v.replace(/[\s-]/g, ''))

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })

// Mencerahkan / menggelapkan warna hex (amt -1..1)
export const shade = (hex, amt) => {
  const h = hex.replace('#', '')
  const num = parseInt(h, 16)
  let r = (num >> 16) & 255
  let g = (num >> 8) & 255
  let b = num & 255
  const t = amt < 0 ? 0 : 255
  const a = Math.abs(amt)
  r = Math.round((t - r) * a + r)
  g = Math.round((t - g) * a + g)
  b = Math.round((t - b) * a + b)
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)
}
