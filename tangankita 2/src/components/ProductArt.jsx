import { useId } from 'react'
import { shade } from '../utils/format'

/**
 * Ilustrasi produk SVG (pengganti foto selama foto asli belum tersedia).
 * - Motif tekstur mengikuti kategori kerajinan (rajut, anyaman, tenun, dst.)
 * - Bentuk objek mengikuti jenis produk (tas, vas, bantal, dst.)
 * - Warna mengikuti pilihan warna produk
 * - `variant` 0..3 dipakai untuk thumbnail galeri (sudut pandang berbeda)
 */

const BG = ['#efe5d2', '#f4e6dc', '#f7f1e5', '#e3e6d3']

function Motif({ category, base }) {
  const dark = shade(base, -0.38)
  const light = shade(base, 0.38)
  switch (category) {
    case 'crochet':
      return (
        <>
          <rect width="36" height="36" fill={base} />
          <circle cx="18" cy="18" r="11" fill={light} stroke={dark} strokeWidth="2.5" />
          <circle cx="18" cy="18" r="4" fill={dark} />
          <circle cx="0" cy="0" r="3" fill={dark} />
          <circle cx="36" cy="0" r="3" fill={dark} />
          <circle cx="0" cy="36" r="3" fill={dark} />
          <circle cx="36" cy="36" r="3" fill={dark} />
        </>
      )
    case 'rotan':
      return (
        <>
          <rect width="36" height="36" fill={dark} />
          <path d="M0 9h36M0 27h36" stroke={light} strokeWidth="8" />
          <path d="M9 0v36M27 0v36" stroke={base} strokeWidth="7" strokeDasharray="9 9" />
          <path d="M27 9v36" stroke={base} strokeWidth="7" strokeDasharray="9 9" strokeDashoffset="9" />
        </>
      )
    case 'jahit':
      return (
        <>
          <rect width="36" height="36" fill={base} />
          <path d="M0 10h36" stroke={light} strokeWidth="2" strokeDasharray="5 4" />
          <path d="M6 20l6 6M12 20l-6 6M24 20l6 6M30 20l-6 6" stroke={dark} strokeWidth="2" strokeLinecap="round" />
          <circle cx="18" cy="31" r="1.6" fill={light} />
        </>
      )
    case 'felting':
      return (
        <>
          <rect width="36" height="36" fill={base} />
          <circle cx="9" cy="10" r="7" fill={light} opacity=".45" />
          <circle cx="27" cy="25" r="9" fill={light} opacity=".35" />
          <path d="M20 6c2 1 3 3 2 5M6 28c2-1 4 0 5 2M29 9c-1 2 0 4 2 4" stroke={dark} strokeWidth="1.2" fill="none" opacity=".6" />
        </>
      )
    case 'tenun':
      return (
        <>
          <rect width="36" height="36" fill={base} />
          <rect y="0" width="36" height="5" fill={dark} />
          <rect y="31" width="36" height="5" fill={dark} />
          <path d="M0 18l6-6 6 6 6-6 6 6 6-6 6 6" stroke={light} strokeWidth="3" fill="none" />
          <path d="M18 22l3 3-3 3-3-3z" fill={light} />
        </>
      )
    case 'macrame':
      return (
        <>
          <rect width="36" height="36" fill={light} />
          <path d="M18 2 34 18 18 34 2 18z" stroke={base} strokeWidth="3.5" fill="none" />
          <circle cx="18" cy="18" r="4" fill={dark} />
          <circle cx="0" cy="0" r="3" fill={dark} />
          <circle cx="36" cy="36" r="3" fill={dark} />
          <circle cx="36" cy="0" r="3" fill={dark} />
          <circle cx="0" cy="36" r="3" fill={dark} />
        </>
      )
    case 'printmaking':
      return (
        <>
          <rect width="36" height="36" fill={shade(base, 0.75)} />
          <ellipse cx="12" cy="13" rx="9" ry="4.5" transform="rotate(-35 12 13)" fill={base} />
          <path d="M5 19 19 7" stroke={shade(base, 0.75)} strokeWidth="1.2" />
          <ellipse cx="27" cy="27" rx="7" ry="3.5" transform="rotate(30 27 27)" fill={dark} />
        </>
      )
    case 'gerabah':
    default:
      return (
        <>
          <rect width="36" height="36" fill={base} />
          <path d="M0 14q9-7 18 0t18 0" stroke={dark} strokeWidth="2.2" fill="none" />
          <path d="M0 28h36" stroke={light} strokeWidth="2" opacity=".7" />
        </>
      )
  }
}

// Bentuk objek produk (viewBox 400 x 400)
function Shape({ art, fill, stroke, base }) {
  const sp = { fill, stroke, strokeWidth: 3, strokeLinejoin: 'round' }
  const line = { stroke, strokeWidth: 3, fill: 'none', strokeLinecap: 'round' }
  switch (art) {
    case 'bag':
      return (
        <>
          <path d="M148 175c0-80 104-80 104 0" stroke={stroke} strokeWidth="11" fill="none" strokeLinecap="round" />
          <path d="M108 172h184l-12 158a10 10 0 0 1-10 9H130a10 10 0 0 1-10-9z" {...sp} />
        </>
      )
    case 'round':
      return <circle cx="200" cy="210" r="112" {...sp} />
    case 'roundbag':
      return (
        <>
          <path d="M112 205C112 50 288 50 288 205" {...line} strokeWidth="6" />
          <circle cx="200" cy="230" r="100" {...sp} />
          <circle cx="200" cy="140" r="9" fill={stroke} />
        </>
      )
    case 'toy':
      return (
        <>
          <ellipse cx="158" cy="92" rx="18" ry="48" transform="rotate(-12 158 92)" {...sp} />
          <ellipse cx="242" cy="92" rx="18" ry="48" transform="rotate(12 242 92)" {...sp} />
          <ellipse cx="200" cy="262" rx="88" ry="80" {...sp} />
          <circle cx="200" cy="162" r="66" {...sp} />
          <circle cx="178" cy="158" r="6" fill="#2e2a24" />
          <circle cx="222" cy="158" r="6" fill="#2e2a24" />
          <path d="M192 180q8 7 16 0" {...line} stroke="#2e2a24" />
        </>
      )
    case 'cushion':
      return (
        <>
          <path d="M100 120Q200 98 300 120Q322 220 300 320Q200 342 100 320Q78 220 100 120Z" {...sp} />
          <path d="M150 200c20-30 80-30 100 0M170 240c15 15 45 15 60 0" {...line} opacity=".5" />
        </>
      )
    case 'pouch':
      return (
        <>
          <rect x="92" y="150" width="216" height="150" rx="26" {...sp} />
          <path d="M112 175h176" {...line} strokeDasharray="7 6" />
          <path d="M282 175v32" {...line} strokeWidth="5" />
          <circle cx="282" cy="212" r="7" fill={stroke} />
        </>
      )
    case 'cloth':
      return (
        <>
          <path d="M130 60h140l-6 270H136z" {...sp} />
          <path d="M175 60c-5 90 5 180-2 270" {...line} opacity=".35" />
          <path d="M140 332v26M152 332v26M164 332v26M176 332v26M188 332v26M200 332v26M212 332v26M224 332v26M236 332v26M248 332v26M260 332v26" {...line} strokeWidth="2.5" />
        </>
      )
    case 'hanging':
      return (
        <>
          <path d="M104 86 200 36l96 50" {...line} strokeWidth="2.5" />
          <path d="M112 96h176v110l-88 92-88-92z" {...sp} />
          <path d="M112 206v120M134 228v112M156 252v104M178 274v92M200 298v72M222 274v92M244 252v104M266 228v112M288 206v120" {...line} strokeWidth="2.5" />
          <path d="M84 90h232" stroke="#9a6b43" strokeWidth="12" strokeLinecap="round" />
        </>
      )
    case 'planter':
      return (
        <>
          <circle cx="200" cy="48" r="13" fill="none" stroke="#9a6b43" strokeWidth="6" />
          <path d="M200 62 138 236M200 62l62 174M200 62v174" {...line} strokeWidth="4" />
          <path d="M160 200c-20-40-10-70 20-80-5 30 0 55-20 80zM240 200c20-40 10-70-20-80 5 30 0 55 20 80zM200 196c-10-40 0-70 0-80 10 20 15 50 0 80z" fill="#6f7c47" />
          <path d="M132 236h136l-16 100a10 10 0 0 1-10 8h-84a10 10 0 0 1-10-8z" {...sp} />
          <path d="M126 236h148" stroke={stroke} strokeWidth="10" strokeLinecap="round" />
        </>
      )
    case 'frame':
      return (
        <>
          <rect x="96" y="64" width="208" height="276" rx="6" fill="#9a6b43" stroke={shade('#9a6b43', -0.3)} strokeWidth="3" />
          <rect x="116" y="84" width="168" height="236" fill="#fdfaf4" />
          <rect x="132" y="100" width="136" height="186" fill={fill} />
          <path d="M150 304h60" stroke={stroke} strokeWidth="2" />
        </>
      )
    case 'cards':
      return (
        <>
          <g transform="rotate(-10 200 210)">
            <rect x="120" y="110" width="160" height="210" rx="8" fill="#fdfaf4" stroke={stroke} strokeWidth="2" />
          </g>
          <g transform="rotate(7 200 210)">
            <rect x="120" y="110" width="160" height="210" rx="8" fill="#fdfaf4" stroke={stroke} strokeWidth="2" />
            <rect x="136" y="126" width="128" height="150" fill={fill} />
          </g>
        </>
      )
    case 'vase':
      return (
        <>
          <path d="M172 72h56c0 34-24 44-16 78 68 24 88 92 58 150-20 40-120 40-140 0-30-58-10-126 58-150 8-34-16-44-16-78z" {...sp} />
          <path d="M150 230h100" {...line} opacity=".45" />
        </>
      )
    case 'cups':
      return (
        <>
          <g transform="translate(60 150)">
            <path d="M128 40c30 0 34 52 0 56" {...line} strokeWidth="8" />
            <path d="M0 0h130l-10 122a14 14 0 0 1-14 12H24a14 14 0 0 1-14-12z" {...sp} />
          </g>
          <g transform="translate(200 190)">
            <path d="M120 34c26 0 30 46 0 50" {...line} strokeWidth="8" />
            <path d="M0 0h120l-9 108a13 13 0 0 1-13 11H22a13 13 0 0 1-13-11z" {...sp} fill={shade(base, 0.25)} />
          </g>
        </>
      )
    case 'pot':
      return (
        <>
          <path d="M70 250h80l-9 80h-62z" {...sp} />
          <path d="M64 250h92" stroke={stroke} strokeWidth="10" strokeLinecap="round" />
          <path d="M150 200h110l-12 130h-86z" {...sp} />
          <path d="M142 200h126" stroke={stroke} strokeWidth="12" strokeLinecap="round" />
          <path d="M262 240h70l-8 90h-54z" {...sp} />
          <path d="M256 240h82" stroke={stroke} strokeWidth="9" strokeLinecap="round" />
          <path d="M205 195c-10-30 5-50 0-60 15 15 15 40 0 60zM105 245c-8-20 2-35 0-42 12 10 12 28 0 42z" fill="#6f7c47" />
        </>
      )
    case 'lamp':
      return (
        <>
          <path d="M200 20v96" stroke="#2e2a24" strokeWidth="3" />
          <ellipse cx="200" cy="300" rx="120" ry="16" fill="#f6d79a" opacity=".55" />
          <path d="M84 262C84 160 136 112 200 112s116 48 116 150z" {...sp} />
          <path d="M84 262h232" stroke={stroke} strokeWidth="8" strokeLinecap="round" />
        </>
      )
    case 'basket':
    default:
      return (
        <>
          <path d="M98 168h204l-24 162a10 10 0 0 1-10 8H132a10 10 0 0 1-10-8z" {...sp} />
          <rect x="88" y="150" width="224" height="22" rx="8" fill={stroke} />
          <path d="M108 200c-26 0-26 40 0 40M292 200c26 0 26 40 0 40" {...line} strokeWidth="7" />
        </>
      )
  }
}

export default function ProductArt({ product, color, variant = 0, className = '' }) {
  const uid = useId().replace(/:/g, '')
  const base = color || product.colors[0].hex
  const stroke = shade(base, -0.45)
  const patId = `pat-${uid}`
  const scale = [1, 2.4, 0.8, 1.1][variant % 4]
  const bg = BG[variant % 4]
  const art = product.slug === 'tas-rotan-bulat-bali' ? 'roundbag' : product.art

  return (
    <svg
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label={product.name}
    >
      <defs>
        <pattern id={patId} width="36" height="36" patternUnits="userSpaceOnUse" patternTransform={`scale(${scale})`}>
          <Motif category={product.category} base={base} />
        </pattern>
        <radialGradient id={`vg-${uid}`} cx="50%" cy="45%" r="70%">
          <stop offset="60%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#2e2a24" stopOpacity=".18" />
        </radialGradient>
      </defs>

      {variant === 1 ? (
        // Close-up tekstur
        <>
          <rect width="400" height="400" fill={`url(#${patId})`} />
          <rect width="400" height="400" fill={`url(#vg-${uid})`} />
        </>
      ) : (
        <>
          <rect width="400" height="400" fill={bg} />
          <circle cx="200" cy="200" r="168" fill={variant === 3 ? '#cfd4b6' : '#e3d5ba'} opacity=".55" />
          {variant === 2 && <rect y="340" width="400" height="60" fill="#d2bf9b" opacity=".5" />}
          <ellipse cx="200" cy="352" rx="130" ry="14" fill="#2e2a24" opacity=".12" />
          <g
            transform={
              variant === 2
                ? 'translate(40 40) scale(.8)'
                : variant === 3
                  ? 'rotate(-6 200 200) translate(10 0) scale(.95)'
                  : undefined
            }
          >
            <Shape art={art} fill={`url(#${patId})`} stroke={stroke} base={base} />
          </g>
        </>
      )}
    </svg>
  )
}

// Komponen gambar produk: memakai foto asli bila tersedia, jika tidak memakai ilustrasi.
export function ProductImage({ product, color, variant = 0, className = '' }) {
  const src = product.images?.[variant] || (variant === 0 ? product.images?.[0] : null)
  if (src) {
    return <img src={src} alt={product.name} className={`object-cover ${className}`} loading="lazy" />
  }
  return <ProductArt product={product} color={color} variant={variant} className={className} />
}
