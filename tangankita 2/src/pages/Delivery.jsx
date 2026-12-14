import { Clock, PackageCheck, RotateCcw, Truck } from 'lucide-react'
import { PageBanner } from '../components/ui'
import { FREE_SHIPPING_MIN, SHIPPING_FLAT } from '../data/shop'
import { formatRupiah } from '../utils/format'

const services = [
  { name: 'Reguler', eta: '3–5 hari kerja', cost: `${formatRupiah(SHIPPING_FLAT)} (flat)`, area: 'Seluruh Indonesia' },
  { name: 'Ekspres', eta: '1–2 hari kerja', cost: `+${formatRupiah(20000)}`, area: 'Pulau Jawa & Bali' },
  { name: 'Same Day', eta: 'Hari yang sama', cost: `+${formatRupiah(35000)}`, area: 'Jabodetabek' },
]

const steps = [
  { Icon: Clock, title: 'Dibuat / disiapkan', text: 'Produk ready stock dikemas 1×24 jam. Produk pre-order mengikuti waktu pembuatan di halaman produk.' },
  { Icon: PackageCheck, title: 'Dikemas aman', text: 'Dibungkus kertas daur ulang & bubble wrap agar karya tidak rusak.' },
  { Icon: Truck, title: 'Dikirim', text: 'Nomor resi dikirim lewat email & WhatsApp, bisa dilacak kapan saja.' },
]

export default function Delivery() {
  return (
    <>
      <PageBanner
        eyebrow="Delivery"
        title="Informasi Pengiriman"
        subtitle={`Kami mengirim ke seluruh Indonesia. Gratis ongkir reguler untuk belanja minimal ${formatRupiah(FREE_SHIPPING_MIN)}.`}
      />

      <section className="container-page pt-14">
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map(({ Icon, title, text }, i) => (
            <div key={title} className="card p-6">
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-full bg-olive-600 text-cream-50">
                  <Icon className="size-5" strokeWidth={1.5} />
                </span>
                <span className="font-serif text-sm text-muted">Langkah {i + 1}</span>
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page pt-14">
        <h2 className="section-title">Layanan & Biaya</h2>
        <div className="card mt-6 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-cream-200 text-xs tracking-wide text-muted uppercase">
              <tr>
                <th className="px-6 py-4 font-semibold">Layanan</th>
                <th className="px-6 py-4 font-semibold">Estimasi tiba</th>
                <th className="px-6 py-4 font-semibold">Biaya</th>
                <th className="px-6 py-4 font-semibold">Area</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-300">
              {services.map((s) => (
                <tr key={s.name}>
                  <td className="px-6 py-4 font-semibold">{s.name}</td>
                  <td className="px-6 py-4">{s.eta}</td>
                  <td className="px-6 py-4">{s.cost}</td>
                  <td className="px-6 py-4 text-muted">{s.area}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted">Biaya Ekspres & Same Day ditambahkan di atas ongkir reguler. Estimasi dihitung sejak paket diserahkan ke kurir.</p>
      </section>

      <section className="container-page pt-14">
        <div className="flex flex-col gap-5 rounded-3xl bg-cream-200 p-8 sm:flex-row sm:items-center">
          <RotateCcw className="size-10 shrink-0 text-terracotta-500" strokeWidth={1.3} />
          <div>
            <h2 className="font-serif text-2xl font-semibold">Garansi retur 3 hari</h2>
            <p className="mt-1 text-sm text-muted">
              Jika produk rusak saat pengiriman atau berbeda jauh dari deskripsi, ajukan retur maksimal 3 hari setelah
              barang diterima dengan menyertakan video unboxing.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
