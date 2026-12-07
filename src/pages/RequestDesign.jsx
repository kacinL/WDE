import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CircleCheck, Hammer, ImagePlus, MessageCircle, PencilRuler, Truck, X } from 'lucide-react'
import { categories } from '../data/products'
import { Field, PageBanner } from '../components/ui'
import { CategoryIcon } from '../components/Icons'
import { useAuth } from '../context/AuthContext'
import { inputClass, isEmail, isPhone } from '../utils/format'

const steps = [
  { Icon: PencilRuler, title: 'Ceritakan idemu', text: 'Isi formulir: jenis kerajinan, ukuran, warna, dan referensi gambar.' },
  { Icon: MessageCircle, title: 'Diskusi & penawaran', text: 'Pengrajin menghubungimu dalam 1×24 jam dengan sketsa dan estimasi harga.' },
  { Icon: Hammer, title: 'Dibuat dengan tangan', text: 'Setelah DP 50%, karya mulai dikerjakan. Kamu dapat update progres foto.' },
  { Icon: Truck, title: 'Dikirim ke rumah', text: 'Pelunasan, lalu karya dikemas rapi dan dikirim ke alamatmu.' },
]

const budgets = ['< Rp100.000', 'Rp100.000 – Rp250.000', 'Rp250.000 – Rp500.000', 'Rp500.000 – Rp1.000.000', '> Rp1.000.000']

export default function RequestDesign() {
  const { user, addRequest } = useAuth()
  const empty = {
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    category: '',
    title: '',
    description: '',
    size: '',
    colors: '',
    budget: '',
    deadline: '',
    gift: false,
  }
  const [form, setForm] = useState(empty)
  const [files, setFiles] = useState([])
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null)
  const [today] = useState(() => new Date().toISOString().split('T')[0])

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const onFiles = (e) => {
    const list = Array.from(e.target.files || [])
      .filter((f) => f.type.startsWith('image/'))
      .slice(0, 4 - files.length)
      .map((f) => ({ name: f.name, url: URL.createObjectURL(f) }))
    setFiles((prev) => [...prev, ...list].slice(0, 4))
    e.target.value = ''
  }

  const submit = (e) => {
    e.preventDefault()
    const err = {}
    if (form.name.trim().length < 3) err.name = 'Nama wajib diisi.'
    if (!isEmail(form.email)) err.email = 'Email belum valid.'
    if (!isPhone(form.phone)) err.phone = 'Nomor WhatsApp belum valid.'
    if (!form.category) err.category = 'Pilih jenis kerajinan.'
    if (form.title.trim().length < 3) err.title = 'Beri judul singkat untuk idemu.'
    if (form.description.trim().length < 20) err.description = 'Jelaskan idemu minimal 20 karakter.'
    if (!form.budget) err.budget = 'Pilih kisaran budget.'
    setErrors(err)
    if (Object.keys(err).length) {
      document.getElementById(Object.keys(err)[0])?.focus()
      return
    }
    const req = {
      id: 'RQ' + Date.now().toString().slice(-6),
      date: new Date().toISOString(),
      ...form,
      categoryName: categories.find((c) => c.slug === form.category)?.name,
      files: files.map((f) => f.name),
      status: 'Menunggu tanggapan pengrajin',
    }
    addRequest(req)
    setSent(req)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }


  return (
    <>
      <PageBanner
        eyebrow="Request Design"
        title="Wujudkan Desain Impianmu"
        subtitle="Punya ide kado yang personal? Pengrajin TanganKita siap membuat karya custom khusus untukmu — dari tas rajut dengan inisial hingga wall hanging sesuai warna kamarmu."
      />

      {/* Alur pemesanan */}
      <section className="container-page pt-14">
        <h2 className="section-title text-center">Bagaimana Caranya?</h2>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ Icon, title, text }, i) => (
            <li key={title} className="card relative p-6">
              <span className="absolute top-5 right-5 font-serif text-4xl font-semibold text-cream-300">{i + 1}</span>
              <span className="flex size-12 items-center justify-center rounded-full bg-olive-600 text-cream-50">
                <Icon className="size-5" strokeWidth={1.5} />
              </span>
              <h3 className="mt-5 font-serif text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-page pt-14" id="form">
        {sent ? (
          <div className="card mx-auto max-w-2xl px-6 py-12 text-center sm:px-12">
            <span className="mx-auto flex size-20 items-center justify-center rounded-full bg-olive-600 text-cream-50">
              <CircleCheck className="size-10" strokeWidth={1.3} />
            </span>
            <h2 className="mt-6 font-serif text-3xl font-semibold">Request terkirim!</h2>
            <p className="mt-3 text-muted">
              Nomor request <b className="text-ink">#{sent.id}</b>. Pengrajin {sent.categoryName} akan menghubungimu lewat
              WhatsApp <b className="text-ink">{sent.phone}</b> dalam 1×24 jam.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {user && (
                <Link to="/profil?tab=request" className="btn-secondary">
                  Lihat Request Saya
                </Link>
              )}
              <button
                onClick={() => {
                  setSent(null)
                  setForm(empty)
                  setFiles([])
                }}
                className="btn-outline"
              >
                Ajukan Request Lain
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="grid items-start gap-8 lg:grid-cols-[1fr_340px]">
            <div className="card space-y-8 p-6 sm:p-10">
              <div>
                <h2 className="font-serif text-2xl font-semibold">Formulir Request Design</h2>
                <p className="mt-1 text-sm text-muted">Kolom bertanda * wajib diisi.</p>
              </div>

              {/* Jenis kerajinan */}
              <fieldset>
                <legend id="category" tabIndex={-1} className="label">
                  Jenis kerajinan *
                </legend>
                <div className="mt-1 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {categories.map((c) => (
                    <label
                      key={c.slug}
                      className={`flex cursor-pointer flex-col items-center gap-2 rounded-2xl border p-4 text-center text-sm transition ${
                        form.category === c.slug ? 'border-olive-600 bg-olive-600 text-cream-50' : 'border-cream-300 bg-white hover:border-olive-400'
                      }`}
                    >
                      <input type="radio" name="category" value={c.slug} checked={form.category === c.slug} onChange={set('category')} className="sr-only" />
                      <CategoryIcon slug={c.slug} className="size-7" />
                      {c.name}
                    </label>
                  ))}
                </div>
                {errors.category && <p className="error-text">{errors.category}</p>}
              </fieldset>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Field label="Judul ide *" htmlFor="title" error={errors.title}>
                    <input id="title" value={form.title} onChange={set('title')} placeholder="Mis. Tas rajut dengan inisial “NA” untuk kado wisuda" className={inputClass(errors.title)} />
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field label="Deskripsi desain *" htmlFor="description" error={errors.description} hint={`${form.description.length}/500 karakter`}>
                    <textarea
                      id="description"
                      rows={5}
                      maxLength={500}
                      value={form.description}
                      onChange={set('description')}
                      placeholder="Ceritakan bentuk, motif, fungsi, dan untuk siapa karya ini dibuat."
                      className={inputClass(errors.description, 'resize-none')}
                    />
                  </Field>
                </div>
                <Field label="Perkiraan ukuran" htmlFor="size">
                  <input id="size" value={form.size} onChange={set('size')} placeholder="Mis. 30 x 25 cm" className={inputClass(false)} />
                </Field>
                <Field label="Warna yang diinginkan" htmlFor="colors">
                  <input id="colors" value={form.colors} onChange={set('colors')} placeholder="Mis. krem & hijau sage" className={inputClass(false)} />
                </Field>
                <Field label="Kisaran budget *" htmlFor="budget" error={errors.budget}>
                  <select id="budget" value={form.budget} onChange={set('budget')} className={inputClass(errors.budget)}>
                    <option value="">Pilih kisaran</option>
                    {budgets.map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Dibutuhkan sebelum" htmlFor="deadline" hint="Pengerjaan umumnya 7–21 hari.">
                  <input id="deadline" type="date" min={today} value={form.deadline} onChange={set('deadline')} className={inputClass(false)} />
                </Field>
              </div>

              {/* Upload referensi */}
              <div>
                <p className="label">Gambar referensi (maks. 4)</p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {files.map((f, i) => (
                    <div key={f.url} className="relative aspect-square overflow-hidden rounded-2xl border border-cream-300">
                      <img src={f.url} alt={f.name} className="h-full w-full object-cover" />
                      <button
                        type="button"
                        onClick={() => setFiles(files.filter((_, j) => j !== i))}
                        className="absolute top-2 right-2 rounded-full bg-ink/60 p-1 text-white hover:bg-ink"
                        aria-label={`Hapus ${f.name}`}
                      >
                        <X className="size-3.5" strokeWidth={2} />
                      </button>
                    </div>
                  ))}
                  {files.length < 4 && (
                    <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-cream-400 bg-white text-center text-xs text-muted transition hover:border-olive-500 hover:text-olive-700">
                      <ImagePlus className="size-7" strokeWidth={1.3} />
                      Unggah gambar
                      <input type="file" accept="image/*" multiple onChange={onFiles} className="sr-only" />
                    </label>
                  )}
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-3 text-sm">
                <input type="checkbox" checked={form.gift} onChange={set('gift')} className="size-4 accent-olive-600" />
                Ini untuk kado — tambahkan kemasan hadiah & kartu ucapan
              </label>
            </div>

            {/* Kontak */}
            <aside className="card space-y-5 p-6 lg:sticky lg:top-24">
              <h2 className="font-serif text-xl font-semibold">Data Kontak</h2>
              <Field label="Nama *" htmlFor="name" error={errors.name}>
                <input id="name" value={form.name} onChange={set('name')} className={inputClass(errors.name)} autoComplete="name" />
              </Field>
              <Field label="Email *" htmlFor="email" error={errors.email}>
                <input id="email" type="email" value={form.email} onChange={set('email')} className={inputClass(errors.email)} autoComplete="email" />
              </Field>
              <Field label="No WhatsApp *" htmlFor="phone" error={errors.phone}>
                <input id="phone" type="tel" value={form.phone} onChange={set('phone')} placeholder="081234567890" className={inputClass(errors.phone)} autoComplete="tel" />
              </Field>
              <button type="submit" className="btn-primary w-full py-4 text-base">
                Kirim Request
              </button>
              <p className="text-xs leading-relaxed text-muted">
                Gratis konsultasi. Kamu baru membayar setelah setuju dengan sketsa & harga dari pengrajin.
              </p>
            </aside>
          </form>
        )}
      </section>
    </>
  )
}
