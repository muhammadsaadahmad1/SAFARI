import { LayoutDashboard } from 'lucide-react'

function RoleWorkspace({ title, subtitle, items, loading, error }) {
  return (
    <main className="mx-auto min-h-[calc(100vh-73px)] w-full max-w-6xl px-6 py-10 sm:px-8">
      <div className="max-w-2xl">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#bd6849]">SAFARI workspace</p>
        <h1 className="text-3xl font-bold text-[#183c32] sm:text-4xl">{title}</h1>
        <p className="mt-3 text-sm leading-6 text-[#718078]">{subtitle}</p>
      </div>
      {error ? (
        <p className="mt-8 rounded-xl border border-[#e8c8be] bg-white p-5 text-sm text-[#9b4d36]" role="alert">
          {error}
        </p>
      ) : loading ? (
        <p className="mt-8 text-sm text-[#718078]" role="status">Loading workspace...</p>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <section key={item.title} className="min-h-36 rounded-xl border border-[#e2e9e5] bg-white p-5">
              <LayoutDashboard size={19} className="text-[#c66345]" aria-hidden="true" />
              <h2 className="mt-5 text-base font-bold text-[#29483c]">{item.title}</h2>
              <p className="mt-1 text-sm text-[#87938c]">{item.description}</p>
            </section>
          ))}
        </div>
      )}
    </main>
  )
}

export default RoleWorkspace