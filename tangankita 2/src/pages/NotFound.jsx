import { Link } from 'react-router-dom'
import { CategoryIcon } from '../components/Icons'

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-center py-24 text-center">
      <span className="flex size-24 items-center justify-center rounded-full bg-cream-200 text-olive-700">
        <CategoryIcon slug="crochet" className="size-12" />
      </span>
      <p className="mt-8 font-serif text-6xl font-semibold text-olive-700">404</p>
      <h1 className="mt-3 font-serif text-3xl font-semibold">Benangnya kusut…</h1>
      <p className="mt-2 max-w-md text-muted">Halaman yang kamu cari tidak ditemukan. Mungkin sudah dipindah atau alamatnya salah ketik.</p>
      <div className="mt-8 flex gap-3">
        <Link to="/" className="btn-primary">Kembali ke Home</Link>
        <Link to="/shop" className="btn-outline">Lihat Produk</Link>
      </div>
    </div>
  )
}
