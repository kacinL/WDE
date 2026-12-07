import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ClipboardList, LogOut, Package, PencilRuler, UserRound } from 'lucide-react'
import { Field } from '../components/ui'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { formatDate, formatRupiah, initials, inputClass, isPhone } from '../utils/format'

const tabs = [
  { id: 'profil', label: 'Profil Saya', Icon: UserRound },
  { id: 'pesanan', label: 'Pesanan Saya', Icon: Package },
  { id: 'request', label: 'Request Desain', Icon: PencilRuler },
]

export default function Profile() {
  const { user, logout, myOrders, myRequests } = useAuth()
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const tab = params.get('tab') || 'profil'

  return (
    <div className="container-page py-10">
      <h1 className="mb-8 font-serif text-4xl font-semibold sm:text-5xl">Akun Saya</h1>
      <div className="grid items-start gap-8 lg:grid-cols-[280px_1fr]">
        {/* Sidebar */}
        <aside className="card overflow-hidden lg:sticky lg:top-24">
          <div className="bg-olive-600 px-6 pt-8 pb-6 text-center text-cream-50">
            <span className="mx-auto flex size-20 items-center justify-center rounded-full bg-cream-100 font-serif text-2xl font-semibold text-olive-700 ring-4 ring-olive-500">
              {initials(user.name)}
            </span>
            <p className="mt-4 font-serif text-xl font-semibold text-cream-50">{user.name}</p>
            <p className="mt-0.5 truncate text-sm text-cream-200/80">{user.email}</p>
          </div>
          <nav className="p-3" aria-label="Menu akun">
            {tabs.map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => setParams({ tab: id })}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  tab === id ? 'bg-cream-200 text-olive-800' : 'text-ink hover:bg-cream-100'
                }`}
              >
                <Icon className="size-[18px]" strokeWidth={1.5} />
                {label}
                {id === 'pesanan' && myOrders.length > 0 && <span className="ml-auto rounded-full bg-olive-600 px-2 text-xs text-cream-50">{myOrders.length}</span>}
                {id === 'request' && myRequests.length > 0 && <span className="ml-auto rounded-full bg-olive-600 px-2 text-xs text-cream-50">{myRequests.length}</span>}
              </button>
            ))}
            <button
              onClick={() => {
                logout()
                navigate('/')
              }}
              className="mt-1 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-terracotta-600 transition hover:bg-terracotta-300/15"
            >
              <LogOut className="size-[18px]" strokeWidth={1.5} /> Keluar
            </button>
          </nav>
        </aside>

        <div>
          {tab === 'profil' && <ProfileForm />}
          {tab === 'pesanan' && <Orders orders={myOrders} />}
          {tab === 'request' && <Requests requests={myRequests} />}
        </div>
      </div>
    </div>
  )
}

function ProfileForm() {
  const { user, updateProfile } = useAuth()
  const notify = useToast()
  const [form, setForm] = useState({
    name: user.name,
    phone: user.phone || '',
    address: user.address || '',
    city: user.city || '',
    postal: user.postal || '',
  })
  const [errors, setErrors] = useState({})
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const err = {}
    if (form.name.trim().length < 3) err.name = 'Nama minimal 3 karakter.'
    if (form.phone && !isPhone(form.phone)) err.phone = 'Nomor HP tidak valid.'
    if (form.postal && !/^\d{5}$/.test(form.postal)) err.postal = 'Kode pos 5 digit.'
    setErrors(err)
    if (Object.keys(err).length) return
    updateProfile(form)
    notify('Profil berhasil disimpan')
  }

  return (
    <form onSubmit={submit} noValidate className="card p-6 sm:p-8">
      <h2 className="font-serif text-2xl font-semibold">Profil Saya</h2>
      <p className="mt-1 text-sm text-muted">Alamat ini akan otomatis terisi saat checkout.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label="Nama Lengkap" htmlFor="name" error={errors.name}>
          <input id="name" value={form.name} onChange={set('name')} className={inputClass(errors.name)} />
        </Field>
        <Field label="Email" htmlFor="email" hint="Email tidak dapat diubah.">
          <input id="email" value={user.email} disabled className={inputClass(false, 'bg-cream-100 text-muted')} />
        </Field>
        <Field label="No Telp" htmlFor="phone" error={errors.phone}>
          <input id="phone" value={form.phone} onChange={set('phone')} placeholder="081234567890" className={inputClass(errors.phone)} />
        </Field>
        <Field label="Kota / Kabupaten" htmlFor="city">
          <input id="city" value={form.city} onChange={set('city')} className={inputClass(false)} />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Alamat Lengkap" htmlFor="address">
            <textarea id="address" rows={3} value={form.address} onChange={set('address')} className={inputClass(false, 'resize-none')} />
          </Field>
        </div>
        <Field label="Kode Pos" htmlFor="postal" error={errors.postal}>
          <input id="postal" inputMode="numeric" maxLength={5} value={form.postal} onChange={set('postal')} className={inputClass(errors.postal)} />
        </Field>
      </div>
      <div className="mt-8 flex justify-end">
        <button type="submit" className="btn-secondary px-8">
          Simpan Perubahan
        </button>
      </div>
    </form>
  )
}

function Empty({ Icon, title, text, to, cta }) {
  return (
    <div className="card flex flex-col items-center px-6 py-16 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-cream-200 text-olive-700">
        <Icon className="size-7" strokeWidth={1.3} />
      </span>
      <h2 className="mt-5 font-serif text-2xl font-semibold">{title}</h2>
      <p className="mt-2 max-w-sm text-sm text-muted">{text}</p>
      <Link to={to} className="btn-primary mt-6">
        {cta}
      </Link>
    </div>
  )
}

function Orders({ orders }) {
  if (!orders.length)
    return <Empty Icon={Package} title="Belum ada pesanan" text="Pesanan yang kamu buat akan muncul di sini beserta statusnya." to="/shop" cta="Mulai Belanja" />
  return (
    <div className="space-y-5">
      <h2 className="font-serif text-2xl font-semibold">Pesanan Saya</h2>
      {orders.map((o) => (
        <article key={o.id} className="card p-6">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-cream-300 pb-4">
            <div>
              <p className="font-semibold">#{o.id}</p>
              <p className="text-xs text-muted">
                {formatDate(o.date)} · {o.payment}
              </p>
            </div>
            <span className="rounded-full bg-olive-600/10 px-3 py-1 text-xs font-semibold text-olive-700">{o.status}</span>
          </div>
          <ul className="mt-4 space-y-2 text-sm">
            {o.items.map((it, i) => (
              <li key={i} className="flex justify-between gap-3">
                <Link to={`/produk/${it.slug}`} className="hover:text-olive-700">
                  {it.qty} × {it.name} <span className="text-muted">({it.color})</span>
                </Link>
                <span className="shrink-0">{formatRupiah(it.price * it.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-cream-300 pt-4 text-sm">
            <span className="text-muted">
              {o.courier} · estimasi {o.eta}
            </span>
            <span>
              Total <b className="price text-base">{formatRupiah(o.total)}</b>
            </span>
          </div>
        </article>
      ))}
    </div>
  )
}

function Requests({ requests }) {
  if (!requests.length)
    return (
      <Empty
        Icon={ClipboardList}
        title="Belum ada request desain"
        text="Ajukan ide kerajinan custom dan pantau statusnya di sini."
        to="/request-design"
        cta="Ajukan Request"
      />
    )
  return (
    <div className="space-y-5">
      <h2 className="font-serif text-2xl font-semibold">Request Desain</h2>
      {requests.map((r) => (
        <article key={r.id} className="card p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-wide text-olive-600 uppercase">{r.categoryName}</p>
              <h3 className="mt-1 font-serif text-xl font-semibold">{r.title}</h3>
              <p className="text-xs text-muted">
                #{r.id} · {formatDate(r.date)}
              </p>
            </div>
            <span className="rounded-full bg-terracotta-300/20 px-3 py-1 text-xs font-semibold text-terracotta-700">{r.status}</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">{r.description}</p>
          <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-xs text-muted">
            {r.size && <div>Ukuran: <b className="text-ink">{r.size}</b></div>}
            {r.colors && <div>Warna: <b className="text-ink">{r.colors}</b></div>}
            <div>Budget: <b className="text-ink">{r.budget}</b></div>
            {r.deadline && <div>Deadline: <b className="text-ink">{formatDate(r.deadline)}</b></div>}
            {r.files.length > 0 && <div>Referensi: <b className="text-ink">{r.files.length} gambar</b></div>}
          </dl>
        </article>
      ))}
    </div>
  )
}
