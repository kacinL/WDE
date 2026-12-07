import { LogoMark, AppleIcon, FacebookIcon, GoogleIcon } from './Icons'

// Kerangka halaman Login & Register (sesuai wireframe: logo, judul, form, login sosial)
export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="container-page flex justify-center py-12 sm:py-16">
      <div className="w-full max-w-lg">
        <div className="card px-6 py-10 sm:px-10">
          <div className="flex flex-col items-center text-center">
            <LogoMark className="size-14" />
            <h1 className="mt-6 font-serif text-3xl font-semibold sm:text-4xl">{title}</h1>
            <p className="mt-2 text-muted">{subtitle}</p>
          </div>
          <div className="mt-8">{children}</div>
        </div>
        <p className="mt-6 text-center text-sm text-muted">{footer}</p>
      </div>
    </div>
  )
}

export function SocialButtons({ label, onSelect }) {
  const providers = [
    { name: 'Google', Icon: GoogleIcon },
    { name: 'Facebook', Icon: FacebookIcon },
    { name: 'Apple', Icon: AppleIcon },
  ]
  return (
    <div className="mt-8">
      <div className="flex items-center gap-4 text-sm text-muted">
        <span className="h-px flex-1 bg-cream-300" />
        {label}
        <span className="h-px flex-1 bg-cream-300" />
      </div>
      <div className="mt-5 flex justify-center gap-4">
        {providers.map(({ name, Icon }) => (
          <button
            key={name}
            type="button"
            onClick={() => onSelect(name)}
            className="flex size-14 items-center justify-center rounded-full border border-cream-300 bg-white text-ink transition hover:-translate-y-0.5 hover:shadow-card"
            aria-label={`Lanjut dengan ${name}`}
            title={name}
          >
            <Icon className="size-6" />
          </button>
        ))}
      </div>
    </div>
  )
}
