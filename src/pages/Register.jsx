import { useState } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import AuthShell, { SocialButtons } from '../components/AuthShell'
import { Field } from '../components/ui'
import { useAuth } from '../context/AuthContext'
import { inputClass, isEmail, isPhone } from '../utils/format'

export default function Register() {
  const { user, register, socialLogin } = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const redirect = params.get('redirect') || '/profil'

  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', agree: false })
  const [errors, setErrors] = useState({})
  const [showPw, setShowPw] = useState(false)
  const [serverError, setServerError] = useState('')

  if (user) return <Navigate to={redirect} replace />

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const err = {}
    if (form.name.trim().length < 3) err.name = 'Nama minimal 3 karakter.'
    if (!isEmail(form.email)) err.email = 'Format email belum benar.'
    if (!isPhone(form.phone)) err.phone = 'Nomor HP tidak valid (contoh: 081234567890).'
    if (form.password.length < 8) err.password = 'Password minimal 8 karakter.'
    if (!form.agree) err.agree = 'Kamu perlu menyetujui syarat & ketentuan.'
    setErrors(err)
    if (Object.keys(err).length) return
    const res = register(form)
    if (!res.ok) return setServerError(res.message)
    navigate(redirect, { replace: true })
  }

  const strength = Math.min(4, [/.{8,}/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter((r) => r.test(form.password)).length)

  return (
    <AuthShell
      title="Daftar Akun"
      subtitle="Bergabung dengan kami dan nikmati pengalaman belanja yang lebih mudah."
      footer={
        <>
          Sudah punya akun?{' '}
          <Link to="/login" className="font-semibold text-terracotta-600 hover:underline">
            Login di sini
          </Link>
        </>
      }
    >
      {serverError && (
        <p className="mb-5 rounded-xl bg-terracotta-300/20 px-4 py-3 text-sm text-terracotta-700">{serverError}</p>
      )}
      <form onSubmit={submit} className="space-y-5" noValidate>
        <Field label="Nama Lengkap" htmlFor="name" error={errors.name}>
          <input id="name" value={form.name} onChange={set('name')} placeholder="Nama sesuai KTP" autoComplete="name" className={inputClass(errors.name)} />
        </Field>
        <Field label="Email" htmlFor="email" error={errors.email}>
          <input id="email" type="email" value={form.email} onChange={set('email')} placeholder="nama@email.com" autoComplete="email" className={inputClass(errors.email)} />
        </Field>
        <Field label="No Telp" htmlFor="phone" error={errors.phone} hint="Dipakai untuk info pesanan & pengiriman.">
          <input id="phone" type="tel" value={form.phone} onChange={set('phone')} placeholder="081234567890" autoComplete="tel" className={inputClass(errors.phone)} />
        </Field>
        <Field label="Password" htmlFor="password" error={errors.password}>
          <div className="relative">
            <input
              id="password"
              type={showPw ? 'text' : 'password'}
              value={form.password}
              onChange={set('password')}
              placeholder="Minimal 8 karakter"
              autoComplete="new-password"
              className={inputClass(errors.password, 'pr-12')}
            />
            <button
              type="button"
              onClick={() => setShowPw((s) => !s)}
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1.5 text-muted hover:text-ink"
              aria-label={showPw ? 'Sembunyikan password' : 'Tampilkan password'}
            >
              {showPw ? <EyeOff className="size-[18px]" strokeWidth={1.5} /> : <Eye className="size-[18px]" strokeWidth={1.5} />}
            </button>
          </div>
          {form.password && (
            <div className="mt-2 flex gap-1.5" aria-hidden="true">
              {[1, 2, 3, 4].map((i) => (
                <span key={i} className={`h-1.5 flex-1 rounded-full ${i <= strength ? (strength >= 3 ? 'bg-olive-500' : 'bg-terracotta-400') : 'bg-cream-300'}`} />
              ))}
            </div>
          )}
        </Field>
        <div>
          <label className="flex cursor-pointer items-start gap-2 text-sm text-muted">
            <input type="checkbox" checked={form.agree} onChange={set('agree')} className="mt-0.5 size-4 accent-olive-600" />
            Saya setuju dengan syarat & ketentuan serta kebijakan privasi TanganKita.
          </label>
          {errors.agree && <p className="error-text">{errors.agree}</p>}
        </div>
        <button type="submit" className="btn-primary w-full py-4 text-base">
          Daftar
        </button>
      </form>

      <SocialButtons
        label="atau daftar dengan"
        onSelect={(p) => {
          socialLogin(p)
          navigate(redirect, { replace: true })
        }}
      />
    </AuthShell>
  )
}
