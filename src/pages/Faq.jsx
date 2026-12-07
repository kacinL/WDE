import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, MessageCircle } from 'lucide-react'
import { PageBanner } from '../components/ui'

const groups = [
  {
    title: 'Produk',
    items: [
      { q: 'Apakah semua produk benar-benar buatan tangan?', a: 'Ya. Setiap produk dibuat oleh pengrajin lokal mitra TanganKita. Karena dibuat manual, warna dan ukuran bisa sedikit berbeda (±1–2 cm) — itulah keunikan karya handmade.' },
      { q: 'Bagaimana jika produk asli berbeda dengan foto?', a: 'Kami menampilkan foto, bahan, dan ukuran sedetail mungkin. Jika barang yang diterima berbeda jauh dari deskripsi, kamu bisa mengajukan retur dalam 3 hari setelah barang diterima.' },
      { q: 'Bagaimana cara merawat produk rajut dan tenun?', a: 'Cuci dengan tangan menggunakan air dingin dan sabun lembut, jangan diperas kuat, lalu keringkan di tempat teduh agar warna tetap awet.' },
    ],
  },
  {
    title: 'Pemesanan & Pembayaran',
    items: [
      { q: 'Metode pembayaran apa saja yang tersedia?', a: 'Transfer bank (BCA, Mandiri, BNI, BRI), e-wallet (GoPay, OVO, DANA, ShopeePay), QRIS, dan bayar di tempat (COD) untuk area tertentu.' },
      { q: 'Apakah saya harus punya akun untuk berbelanja?', a: 'Ya, akun diperlukan saat checkout agar pesananmu tercatat dan bisa dilacak di halaman Profil.' },
      { q: 'Bisa minta dibungkus kado?', a: 'Bisa! Tulis permintaanmu di kolom catatan untuk pengrajin saat checkout, termasuk isi kartu ucapan.' },
    ],
  },
  {
    title: 'Request Design',
    items: [
      { q: 'Berapa lama pengerjaan desain custom?', a: 'Umumnya 7–21 hari tergantung tingkat kesulitan dan jenis kerajinan. Estimasi pasti diberikan pengrajin saat penawaran.' },
      { q: 'Kapan saya membayar untuk request design?', a: 'Konsultasi gratis. Setelah kamu setuju dengan sketsa dan harga, kamu membayar DP 50% dan sisanya saat karya selesai.' },
    ],
  },
]

function Item({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-cream-300">
      <button onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between gap-4 py-5 text-left" aria-expanded={open}>
        <span className="font-medium">{q}</span>
        <ChevronDown className={`size-5 shrink-0 text-olive-600 transition ${open ? 'rotate-180' : ''}`} strokeWidth={1.5} />
      </button>
      {open && <p className="pb-5 text-sm leading-relaxed text-muted">{a}</p>}
    </div>
  )
}

export default function Faq() {
  return (
    <>
      <PageBanner eyebrow="FAQ" title="Pertanyaan yang Sering Diajukan" subtitle="Jawaban singkat seputar produk, pemesanan, dan request design." />
      <div className="container-page grid gap-10 pt-14 lg:grid-cols-[1fr_320px]">
        <div className="space-y-10">
          {groups.map((g) => (
            <section key={g.title}>
              <h2 className="font-serif text-2xl font-semibold">{g.title}</h2>
              <div className="mt-2">
                {g.items.map((it) => (
                  <Item key={it.q} {...it} />
                ))}
              </div>
            </section>
          ))}
        </div>
        <aside className="card h-fit p-6 lg:sticky lg:top-24">
          <MessageCircle className="size-8 text-olive-600" strokeWidth={1.5} />
          <h3 className="mt-4 font-serif text-xl font-semibold">Masih ada pertanyaan?</h3>
          <p className="mt-2 text-sm text-muted">Tim kami siap membantu setiap hari pukul 09.00–20.00 WIB.</p>
          <a href="https://wa.me/6281234567890" target="_blank" rel="noreferrer" className="btn-secondary mt-5 w-full">
            Chat WhatsApp
          </a>
          <Link to="/pengiriman" className="mt-3 block text-center text-sm font-medium text-olive-700 hover:text-terracotta-600">
            Info pengiriman →
          </Link>
        </aside>
      </div>
    </>
  )
}
