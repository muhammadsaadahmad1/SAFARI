import { CarFront } from 'lucide-react'
import { Link } from 'react-router-dom'

function AuthShell({ title, subtitle, children, footer }) {
  return (
    <main className="min-h-screen bg-[#f2f6f3] px-4 py-8 sm:grid sm:place-items-center sm:px-6">
      <div className="mx-auto w-full max-w-md">
        <Link to="/sign-in" className="mb-6 flex items-center justify-center gap-3" aria-label="SAFARI sign in">
          <span className="grid size-11 place-items-center rounded-xl bg-[#183c32] text-[#f4c96b]">
            <CarFront size={23} aria-hidden="true" />
          </span>
          <span className="text-xl font-extrabold tracking-[0.08em] text-[#183c32]">SAFARI</span>
        </Link>
        <section className="rounded-2xl border border-[#e2e9e5] bg-white p-6 shadow-sm shadow-[#183c32]/5 sm:p-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#bd6849]">Peshawar, Pakistan</p>
          <h1 className="text-2xl font-bold text-[#183c32]">{title}</h1>
          <p className="mt-2 text-sm leading-6 text-[#718078]">{subtitle}</p>
          <div className="mt-6">{children}</div>
          {footer && <div className="mt-6 border-t border-[#e8eeea] pt-5">{footer}</div>}
        </section>
      </div>
    </main>
  )
}

export default AuthShell