import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { ArrowLeft, Building2, Check, CircleCheck, Lock, QrCode, Truck, Wallet, Banknote } from 'lucide-react'
import { ProductImage } from '../components/ProductArt'
import { Field } from '../components/ui'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { formatRupiah, inputClass, isPhone } from '../utils/format'

const couriers = [
  { id: 'reguler', name: 'Reguler', eta: '3–5 hari kerja', extra: 0 },
  { id: 'ekspres', name: 'Ekspres', eta: '1–2 hari kerja', extra: 20000 },
  { id: 'sameday', name: 'Same Day (Jabodetabek)', eta: 'Hari ini', extra: 35000 },
]

const payments = [
  { id: 'transfer', name: 'Transfer Bank', desc: 'BCA, Mandiri, BNI, BRI', Icon: Building2 },
  { id: 'ewallet', name: 'E-Wallet', desc: 'GoPay, OVO, DANA, ShopeePay', Icon: Wallet },
  { id: 'qris', name: 'QRIS', desc: 'Scan dari aplikasi apa pun', Icon: QrCode },
  { id: 'cod', name: 'Bayar di Tempat (COD)', desc: 'Bayar tunai saat barang tiba', Icon: Banknote },
]

function Steps({ step }) {
  const items = ['Keranjang', 'Pengiriman & Pembayaran', 'Selesai']
  return (
    <ol className="mb-10 flex items-center gap-2 text-sm sm:gap-4">
      {items.map((label, i) => {
        const done = i < step
        const active = i === step
        return (
          <li key={label} className="flex flex-1 items-center gap-2 sm:gap-3">
            <span
              className={`flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                done ? 'bg-olive-600 text-cream-50' : active ? 'bg-terracotta-500 text-white' : 'bg-cream-300 text-muted'
              }`}
            >
              {done ? <Check className="size-4" strokeWidth={2} /> : i + 1}
            </span>
            <span className={`hidden sm:inline ${active ? 'font-semibold text-ink' : 'text-muted'}`}>{label}</span>
            {i < items.length - 1 && <span className="h-px flex-1 bg-cream-300" />}
          </li>
        )
      })}
    </ol>
  )
}

export default function Checkout() {
  const cart = useCart()
  const { user, addOrder } = useAuth()
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: user?.city || '',
    postal: user?.postal || '',
    note: '',
    courier: 'reguler',
    payment: 'transfer',
  })
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(null)
  const [loading, setLoading] = useState(false)

  if (done) return <Success order={done} />
  if (!cart.items.length) return <Navigate to="/keranjang" replace />

  const courier = couriers.find((c) => c.id === form.courier)
  const shippingCost = cart.shipping + courier.extra
  const total = cart.subtotal - cart.discount + shippingCost

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const err = {}
    if (form.name.trim().length < 3) err.name = 'Nama penerima wajib diisi.'
    if (!isPhone(form.phone)) err.phone = 'Nomor HP tidak valid.'
    if (form.address.trim().length < 10) err.address = 'Tulis alamat lengkap (jalan, nomor, RT/RW).'
    if (!form.city.trim()) err.city = 'Kota wajib diisi.'
    if (!/^\d{5}$/.test(form.postal)) err.postal = 'Kode pos 5 digit.'
    setErrors(err)
    if (Object.keys(err).length) {
      document.getElementById(Object.keys(err)[0])?.focus()
      return
    }
    setLoading(true)
    // Simulasi proses pembayaran
    setTimeout(() => {
      const order = {
        id: 'TK' + Date.now().toString().slice(-8),
        date: new Date().toISOString(),
        email: user.email,
        items: cart.items.map((i) => ({ name: i.product.name, slug: i.product.slug, color: i.colorObj.name, qty: i.qty, price: i.product.price })),
        subtotal: cart.subtotal,
        discount: cart.discount,
        shipping: shippingCost,
        total,
        courier: courier.name,
        eta: courier.eta,
        payment: payments.find((p) => p.id === form.payment).name,
        address: `${form.address}, ${form.city} ${form.postal}`,
        receiver: form.name,
        status: form.payment === 'cod' ? 'Diproses' : 'Dibayar',
      }
      addOrder(order)
      cart.clearCart()
      setDone(order)
      setLoading(false)
      window.scrollTo({ top: 0 })
    }, 900)
  }

  return (
    <div className="container-page py-10">
      <Link to="/keranjang" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-olive-700 hover:text-terracotta-600">
        <ArrowLeft className="size-4" strokeWidth={1.5} /> Kembali ke keranjang
      </Link>
      <h1 className="mb-8 font-serif text-4xl font-semibold sm:text-5xl">Pembayaran</h1>
      <Steps step={1} />

      <form onSubmit={submit} noValidate className="grid items-start gap-8 lg:grid-cols-[1fr_400px]">
        <div className="space-y-8">
          {/* Alamat */}
          <section className="card p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold">Alamat Pengiriman</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label="Nama Penerima" htmlFor="name" error={errors.name}>
                <input id="name" value={form.name} onChange={set('name')} className={inputClass(errors.name)} autoComplete="name" />
              </Field>
              <Field label="No HP" htmlFor="phone" error={errors.phone}>
                <input id="phone" type="tel" value={form.phone} onChange={set('phone')} placeholder="081234567890" className={inputClass(errors.phone)} autoComplete="tel" />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Alamat Lengkap" htmlFor="address" error={errors.address}>
                  <textarea id="address" rows={3} value={form.address} onChange={set('address')} placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan, kecamatan" className={inputClass(errors.address, 'resize-none')} autoComplete="street-address" />
                </Field>
              </div>
              <Field label="Kota / Kabupaten" htmlFor="city" error={errors.city}>
                <input id="city" value={form.city} onChange={set('city')} className={inputClass(errors.city)} autoComplete="address-level2" />
              </Field>
              <Field label="Kode Pos" htmlFor="postal" error={errors.postal}>
                <input id="postal" inputMode="numeric" maxLength={5} value={form.postal} onChange={set('postal')} className={inputClass(errors.postal)} autoComplete="postal-code" />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Catatan untuk pengrajin (opsional)" htmlFor="note">
                  <input id="note" value={form.note} onChange={set('note')} placeholder="Mis. tolong dibungkus kado + kartu ucapan" className={inputClass(false)} />
                </Field>
              </div>
            </div>
          </section>

          {/* Kurir */}
          <section className="card p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold">Metode Pengiriman</h2>
            <div className="mt-6 grid gap-3">
              {couriers.map((c) => (
                <label
                  key={c.id}
                  className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-4 transition ${
                    form.courier === c.id ? 'border-olive-600 bg-olive-600/5' : 'border-cream-300 hover:border-olive-400'
                  }`}
                >
                  <input type="radio" name="courier" value={c.id} checked={form.courier === c.id} onChange={set('courier')} className="size-4 accent-olive-600" />
                  <Truck className="size-5 text-olive-600" strokeWidth={1.5} />
                  <div className="flex-1">
                    <p className="font-semibold">{c.name}</p>
                    <p className="text-xs text-muted">Estimasi tiba {c.eta}</p>
                  </div>
                  <p className="text-sm font-semibold">{formatRupiah(cart.shipping + c.extra) === 'Rp0' ? 'Gratis' : formatRupiah(cart.shipping + c.extra)}</p>
                </label>
              ))}
            </div>
          </section>

          {/* Pembayaran */}
          <section className="card p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold">Metode Pembayaran</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {payments.map(({ id, name, desc, Icon }) => (
                <label
                  key={id}
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${
                    form.payment === id ? 'border-olive-600 bg-olive-600/5' : 'border-cream-300 hover:border-olive-400'
                  }`}
                >
                  <input type="radio" name="payment" value={id} checked={form.payment === id} onChange={set('payment')} className="mt-1 size-4 accent-olive-600" />
                  <Icon className="mt-0.5 size-5 shrink-0 text-olive-600" strokeWidth={1.5} />
                  <div>
                    <p className="font-semibold">{name}</p>
                    <p className="text-xs text-muted">{desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </section>
        </div>

        {/* Ringkasan pesanan */}
        <aside className="card p-6 lg:sticky lg:top-24">
          <h2 className="font-serif text-2xl font-semibold">Ringkasan Pesanan</h2>
          <ul className="mt-5 max-h-72 space-y-4 overflow-y-auto pr-1">
            {cart.items.map((i) => (
              <li key={i.key} className="flex gap-3">
                <div className="relative size-16 shrink-0 overflow-hidden rounded-xl">
                  <ProductImage product={i.product} color={i.colorObj.hex} className="h-full w-full" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{i.product.name}</p>
                  <p className="text-xs text-muted">
                    {i.colorObj.name} · {i.qty} barang
                  </p>
                </div>
                <p className="text-sm font-semibold">{formatRupiah(i.lineTotal)}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-6 space-y-3 border-t border-cream-300 pt-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Sub Total</dt>
              <dd className="font-semibold">{formatRupiah(cart.subtotal)}</dd>
            </div>
            {cart.discount > 0 && (
              <div className="flex justify-between text-olive-700">
                <dt>Diskon</dt>
                <dd className="font-semibold">−{formatRupiah(cart.discount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-muted">Ongkos Kirim ({courier.name})</dt>
              <dd className="font-semibold">{shippingCost ? formatRupiah(shippingCost) : 'Gratis'}</dd>
            </div>
          </dl>
          <div className="mt-5 flex items-baseline justify-between border-t border-cream-300 pt-5">
            <span className="font-serif text-xl font-semibold">Total</span>
            <span className="price text-2xl">{formatRupiah(total)}</span>
          </div>
          <button type="submit" disabled={loading} className="btn-primary mt-6 w-full py-4 text-base">
            <Lock className="size-4" strokeWidth={1.5} />
            {loading ? 'Memproses…' : `Bayar ${formatRupiah(total)}`}
          </button>
          <p className="mt-3 text-center text-xs text-muted">Transaksi tercatat & aman. Prototipe — tidak ada pembayaran sungguhan.</p>
        </aside>
      </form>
    </div>
  )
}

function Success({ order }) {
  return (
    <div className="container-page py-10">
      <Steps step={3} />
      <div className="card mx-auto max-w-2xl px-6 py-12 text-center sm:px-12">
        <span className="mx-auto flex size-20 items-center justify-center rounded-full bg-olive-600 text-cream-50">
          <CircleCheck className="size-10" strokeWidth={1.3} />
        </span>
        <h1 className="mt-6 font-serif text-4xl font-semibold">Terima kasih!</h1>
        <p className="mt-3 text-muted">
          Pesanan <b className="text-ink">#{order.id}</b> sudah kami terima dan akan segera dikemas oleh pengrajin.
        </p>
        <dl className="mt-8 grid gap-4 rounded-2xl bg-cream-100 p-6 text-left text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted">Total dibayar</dt>
            <dd className="price text-lg">{formatRupiah(order.total)}</dd>
          </div>
          <div>
            <dt className="text-muted">Metode pembayaran</dt>
            <dd className="font-semibold">{order.payment}</dd>
          </div>
          <div>
            <dt className="text-muted">Pengiriman</dt>
            <dd className="font-semibold">
              {order.courier} · {order.eta}
            </dd>
          </div>
          <div>
            <dt className="text-muted">Dikirim ke</dt>
            <dd className="font-semibold">{order.receiver}</dd>
          </div>
        </dl>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/profil?tab=pesanan" className="btn-secondary">
            Lihat Pesanan Saya
          </Link>
          <Link to="/shop" className="btn-outline">
            Belanja Lagi
          </Link>
        </div>
      </div>
    </div>
  )
}
