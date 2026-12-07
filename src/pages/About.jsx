import { Link } from 'react-router-dom'
import { ArrowRight, HandHeart, Leaf, ShieldCheck, Store, TrendingDown, Users } from 'lucide-react'
import { PageBanner } from '../components/ui'
import { ProductImage } from '../components/ProductArt'
import { products } from '../data/products'
import { initials } from '../utils/format'

const values = [
  { Icon: HandHeart, title: 'Personal & bermakna', text: 'Setiap karya dibuat satu per satu, sehingga cocok menjadi kado yang tak pasaran.' },
  { Icon: ShieldCheck, title: 'Transparan & terpercaya', text: 'Foto, bahan, ukuran, harga, dan estimasi pengiriman ditampilkan dengan jelas. Transaksi tercatat di website.' },
  { Icon: Leaf, title: 'Lokal & berkelanjutan', text: 'Bahan alami dan pengrajin lokal — setiap pembelian ikut menjaga budaya kerajinan Nusantara.' },
]

const team = ['Delson Giovan Gori', 'Raynn Shawn Sukirman', 'Ricky Lau Sudirman', 'Vegen Fendianto']

export default function About() {
  return (
    <>
      <PageBanner
        eyebrow="About Us"
        title="Menghubungkan tangan pengrajin dengan hati pembeli"
        subtitle="TanganKita lahir dari keinginan sederhana: membuat kerajinan tangan lokal lebih mudah ditemukan, dipercaya, dan dicintai generasi muda."
      />

      {/* Cerita */}
      <section className="container-page grid items-center gap-12 pt-16 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <div className="aspect-[3/4] overflow-hidden rounded-3xl shadow-card">
            <ProductImage product={products[12]} className="h-full w-full" />
          </div>
          <div className="mt-12 aspect-[3/4] overflow-hidden rounded-3xl shadow-card">
            <ProductImage product={products[3]} variant={1} className="h-full w-full" />
          </div>
        </div>
        <div>
          <h2 className="section-title">Cerita Kami</h2>
          <div className="mt-5 space-y-4 leading-relaxed text-muted">
            <p>
              Banyak pengrajin tradisional membuat karya luar biasa, tetapi kesulitan menjangkau pasar yang lebih luas.
              Toko fisik jangkauannya terbatas, sementara penjualan di media sosial sangat bergantung pada algoritma,
              jumlah follower, dan viralitas.
            </p>
            <p>
              Karena itu kami memadukan keduanya: <b className="text-ink">media sosial</b> untuk konten kreatif yang
              menarik pembeli, dan <b className="text-ink">website TanganKita</b> sebagai tempat transaksi yang tercatat,
              rapi, dan dapat dipercaya — lengkap dengan katalog yang profesional.
            </p>
          </div>
        </div>
      </section>

      {/* Masalah & solusi */}
      <section className="container-page pt-16">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="card p-7">
            <TrendingDown className="size-8 text-terracotta-500" strokeWidth={1.5} />
            <p className="mt-4 font-serif text-4xl font-semibold">28%</p>
            <p className="mt-2 text-sm text-muted">Penurunan ekspor kerajinan nasional pada 2023 menurut HIMKI.</p>
          </div>
          <div className="card p-7">
            <Store className="size-8 text-terracotta-500" strokeWidth={1.5} />
            <p className="mt-4 font-serif text-xl font-semibold">Akses pasar terbatas</p>
            <p className="mt-2 text-sm text-muted">Produk handmade sulit ditemukan di satu tempat dan kalah harga dengan produk pabrikan.</p>
          </div>
          <div className="card bg-olive-600 p-7 text-cream-50">
            <Users className="size-8 text-olive-300" strokeWidth={1.5} />
            <p className="mt-4 font-serif text-xl font-semibold text-cream-50">Solusi kami</p>
            <p className="mt-2 text-sm text-cream-200/90">
              Satu platform untuk mahasiswa, anak muda, dan pencari kado unik menemukan karya bernilai tinggi dengan harga
              terjangkau.
            </p>
          </div>
        </div>
      </section>

      {/* Nilai */}
      <section className="container-page pt-16">
        <h2 className="section-title text-center">Yang Kami Pegang</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {values.map(({ Icon, title, text }) => (
            <div key={title} className="text-center">
              <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-cream-50 text-olive-700 shadow-card">
                <Icon className="size-7" strokeWidth={1.5} />
              </span>
              <h3 className="mt-5 font-serif text-xl font-semibold">{title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tim */}
      <section className="container-page pt-16">
        <div className="rounded-3xl bg-cream-200 px-6 py-12 sm:px-12">
          <h2 className="section-title text-center">Tim di Balik TanganKita</h2>
          <p className="mt-2 text-center text-sm text-muted">Kelompok 10 (LB11) — Web Design Essentials</p>
          <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
            {team.map((name) => (
              <div key={name} className="text-center">
                <span className="mx-auto flex size-20 items-center justify-center rounded-full bg-olive-600 font-serif text-2xl font-semibold text-cream-50">
                  {initials(name)}
                </span>
                <p className="mt-3 font-semibold">{name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page pt-16 text-center">
        <h2 className="section-title">Siap menemukan karya favoritmu?</h2>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/shop" className="btn-primary">
            Belanja Sekarang <ArrowRight className="size-4" strokeWidth={1.5} />
          </Link>
          <Link to="/request-design" className="btn-outline">
            Request Desain
          </Link>
        </div>
      </section>
    </>
  )
}
