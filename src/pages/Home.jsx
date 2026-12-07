import { Link } from 'react-router-dom'
import { ArrowRight, HandHeart, PencilRuler, ShieldCheck, Truck } from 'lucide-react'
import { categories, featuredProducts, products } from '../data/products'
import ProductCard from '../components/ProductCard'
import { ProductImage } from '../components/ProductArt'
import { CategoryIcon } from '../components/Icons'
import { BannerPattern, SectionHeader } from '../components/ui'

// Ganti dengan path foto hero asli, mis. '/images/hero.jpg' (simpan di public/images)
const HERO_IMAGE = null

const perks = [
  { Icon: HandHeart, title: '100% Handmade', text: 'Dibuat tangan oleh pengrajin lokal' },
  { Icon: ShieldCheck, title: 'Harga Transparan', text: 'Bahan, ukuran & harga jelas' },
  { Icon: Truck, title: 'Kirim ke Seluruh Indonesia', text: 'Estimasi pengiriman tertera' },
]

export default function Home() {
  const collage = [products[15], products[4], products[0]]

  return (
    <>
      {/* ---------- Banner / Hero ---------- */}
      <section className="relative overflow-hidden bg-olive-600 text-cream-50">
        <BannerPattern />
        <div className="container-page relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-olive-700/60 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-olive-300 uppercase">
              Kerajinan Lokal Indonesia
            </p>
            <h1 className="font-serif text-5xl leading-[1.05] font-semibold text-cream-50 sm:text-6xl lg:text-7xl">
              Karya Tangan,
              <br />
              <span className="text-terracotta-300 italic">Penuh Cerita.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-cream-200/90 sm:text-lg">
              Temukan crochet, anyaman rotan, tenun, macrame, dan kerajinan unik lainnya — dibuat dengan tangan oleh
              pengrajin Nusantara. Cocok untuk dipakai sendiri maupun jadi kado berkesan.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/shop" className="btn-primary px-8 py-3.5 text-base">
                Belanja Sekarang <ArrowRight className="size-4" strokeWidth={1.5} />
              </Link>
              <Link
                to="/request-design"
                className="btn border border-cream-200/50 px-8 py-3.5 text-base text-cream-50 hover:bg-cream-50 hover:text-olive-700"
              >
                Request Desain
              </Link>
            </div>
          </div>

          {/* Kolase foto produk */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            {HERO_IMAGE ? (
              <img src={HERO_IMAGE} alt="Produk kerajinan tangan TanganKita" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-card-hover" />
            ) : (
              <div className="grid grid-cols-5 grid-rows-6 gap-4" style={{ aspectRatio: '5 / 4.4' }}>
                <div className="col-span-3 row-span-6 overflow-hidden rounded-3xl shadow-card-hover">
                  <ProductImage product={collage[0]} className="h-full w-full" />
                </div>
                <div className="col-span-2 row-span-3 overflow-hidden rounded-3xl shadow-card-hover">
                  <ProductImage product={collage[1]} className="h-full w-full" />
                </div>
                <div className="col-span-2 row-span-3 overflow-hidden rounded-3xl shadow-card-hover">
                  <ProductImage product={collage[2]} variant={1} className="h-full w-full" />
                </div>
              </div>
            )}
            <div className="absolute -bottom-5 left-4 hidden rounded-2xl bg-cream-50 px-5 py-3 text-ink shadow-card-hover sm:block">
              <p className="font-serif text-lg font-semibold text-olive-700">Dibuat satu per satu</p>
              <p className="text-xs text-muted">tidak ada dua yang persis sama</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Keunggulan ---------- */}
      <section className="border-b border-cream-300/70 bg-cream-50">
        <div className="container-page grid gap-6 py-6 sm:grid-cols-3">
          {perks.map(({ Icon, title, text }) => (
            <div key={title} className="flex items-center gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-cream-200 text-olive-700">
                <Icon className="size-5" strokeWidth={1.5} />
              </span>
              <div>
                <p className="text-sm font-semibold">{title}</p>
                <p className="text-xs text-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Kategori ---------- */}
      <section className="container-page pt-16">
        <SectionHeader title="Kategori" subtitle="Jelajahi kerajinan berdasarkan tekniknya" linkTo="/shop" />
        <div className="grid grid-cols-4 gap-x-4 gap-y-6 sm:grid-cols-8">
          {categories.map((c) => (
            <Link key={c.slug} to={`/shop?kategori=${c.slug}`} className="group flex flex-col items-center gap-3 text-center">
              <span className="flex size-16 items-center justify-center rounded-full bg-cream-50 text-olive-700 shadow-card transition duration-300 group-hover:-translate-y-1 group-hover:bg-olive-600 group-hover:text-cream-50 sm:size-20">
                <CategoryIcon slug={c.slug} className="size-7 sm:size-8" />
              </span>
              <span className="text-xs font-medium text-ink sm:text-sm">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- Produk Unggulan (grid 4 kolom) ---------- */}
      <section className="container-page pt-16">
        <SectionHeader title="Produk Unggulan" subtitle="Paling disukai pembeli bulan ini" linkTo="/shop" />
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {featuredProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* ---------- Request Your Own Design ---------- */}
      <section className="container-page pt-16">
        <div className="relative overflow-hidden rounded-3xl bg-cream-200 px-6 py-10 sm:px-12 sm:py-14">
          <div className="absolute -top-16 -right-16 size-64 rounded-full bg-terracotta-300/25" aria-hidden="true" />
          <div className="absolute -bottom-20 right-40 size-48 rounded-full bg-olive-300/30" aria-hidden="true" />
          <div className="relative flex flex-col items-start gap-8 sm:flex-row sm:items-center">
            <span className="flex size-24 shrink-0 items-center justify-center rounded-full bg-olive-600 text-cream-50 shadow-card sm:size-32">
              <PencilRuler className="size-10 sm:size-14" strokeWidth={1.2} />
            </span>
            <div className="max-w-xl">
              <h2 className="font-serif text-3xl font-semibold sm:text-4xl">Request Your Own Design</h2>
              <p className="mt-3 text-muted">
                Punya ide kado personal? Ceritakan konsepmu — warna, ukuran, inisial nama, atau foto referensi — dan
                pengrajin kami akan mewujudkannya khusus untukmu.
              </p>
              <Link to="/request-design" className="btn-primary mt-6">
                Ajukan Desain <ArrowRight className="size-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
