import { useState } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { Eye, EyeOff, Info } from 'lucide-react'
import AuthShell, { SocialButtons } from '../components/AuthShell'
import { Field } from '../components/ui'
import { useAuth } from '../context/AuthContext'
import { inputClass } from '../utils/format'

export default function Login() {
  const { user, login, socialLogin } = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const redirect = params.get('redirect') || '/profil'

  const [form, setForm] = useState({ identifier: '', password: '', remember: true })
  const [errors, setErrors] = useState({})
  const [showPw, setShowPw] = useState(false)
  const [serverError, setServerError] = useState('')

  if (user) return <Navigate to={redirect} replace />

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const err = {}
    if (!form.identifier.trim()) err.identifier = 'Email atau nomor HP wajib diisi.'
    if (!form.password) err.password = 'Password wajib diisi.'
    setErrors(err)
    if (Object.keys(err).length) return
    const res = login(form)
    if (!res.ok) return setServerError(res.message)
    navigate(redirect, { replace: true })
  }

  return (
    <AuthShell
      title="Masuk ke Akun Anda"
      subtitle="Selamat datang kembali! Masuk untuk melanjutkan."
      footer={
        <>
          Belum punya akun?{' '}
          <Link to={`/daftar${params.get('redirect') ? `?redirect=${encodeURIComponent(redirect)}` : ''}`} className="font-semibold text-terracotta-600 hover:underline">
            Daftar di sini
          </Link>
        </>
      }
    >
      {params.get('redirect') === '/checkout' && (
        <p className="mb-5 flex items-start gap-2 rounded-xl bg-cream-200 px-4 py-3 text-sm text-olive-800">
          <Info className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
          Masuk dulu supaya pesananmu tercatat dan bisa dilacak.
        </p>
      )}
      {serverError && (
        <p className="mb-5 rounded-xl bg-terracotta-300/20 px-4 py-3 text-sm text-terracotta-700">{serverError}</p>
      )}
      <form onSubmit={submit} className="space-y-5" noValidate>
        <Field label="Email / No HP" htmlFor="identifier" error={errors.identifier}>
          <input
            id="identifier"
            value={form.identifier}
            onChange={set('identifier')}
            placeholder="nama@email.com atau 08xxxxxxxxxx"
            autoComplete="username"
            className={inputClass(errors.identifier)}
          />
        </Field>
        <Field label="Password" htmlFor="password" error={errors.password}>
          <div className="relative">
            <input
              id="password"
              type={showPw ? 'text' : 'password'}
              value={form.password}
              onChange={set('password')}
              placeholder="Masukkan password"
              autoComplete="current-password"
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
        </Field>
        <div className="flex items-center justify-between text-sm">
          <label className="flex cursor-pointer items-center gap-2">
            <input type="checkbox" checked={form.remember} onChange={set('remember')} className="size-4 accent-olive-600" />
            Ingat saya
          </label>
          <button type="button" className="font-medium text-olive-700 hover:text-terracotta-600" onClick={() => setServerError('Fitur reset password akan dikirim ke email kamu (belum aktif di prototipe).')}>
            Lupa password?
          </button>
        </div>
        <button type="submit" className="btn-primary w-full py-4 text-base">
          Masuk
        </button>
      </form>

      <SocialButtons
        label="atau masuk dengan"
        onSelect={(p) => {
          socialLogin(p)
          navigate(redirect, { replace: true })
        }}
      />
    </AuthShell>
  )
}
