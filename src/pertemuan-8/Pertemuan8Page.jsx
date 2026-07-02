const navItems = ['Dashboard', 'Projects', 'Tasks', 'Messages', 'Settings']

const metrics = [
  { label: 'Active Projects', value: '24', tone: 'bg-cyan-400/10 text-cyan-200' },
  { label: 'Pending Tasks', value: '8', tone: 'bg-amber-400/10 text-amber-200' },
  { label: 'Team Online', value: '12', tone: 'bg-emerald-400/10 text-emerald-200' },
]

const tasks = [
  { title: 'Wireframe Review', status: 'In Progress', color: 'bg-amber-400/15 text-amber-200' },
  { title: 'Design System QA', status: 'Review', color: 'bg-cyan-400/15 text-cyan-200' },
  { title: 'Launch Checklist', status: 'Done', color: 'bg-emerald-400/15 text-emerald-200' },
]

export function Pertemuan8Page() {
  return (
    <div className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur">
      <div className="space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">Pertemuan 8</p>
        <h2 className="text-3xl font-semibold text-white">Implementasi Design System Planix</h2>
        <p className="max-w-3xl text-base leading-7 text-slate-300">
          Tampilan berikut mencontohkan bagaimana auth layout, member layout, dan dashboard modern diterapkan dengan warna biru, whitespace luas, serta komponen yang konsisten.
        </p>
      </div>

      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[1.75rem] border border-slate-700 bg-slate-950/70 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Auth Layout</p>
              <h3 className="mt-2 text-xl font-semibold text-white">Centered Login Experience</h3>
            </div>
            <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100">
              Secure
            </span>
          </div>

          <div className="mt-6 rounded-[1.5rem] border border-cyan-400/20 bg-[linear-gradient(135deg,_#1E305A_0%,_#4165B7_100%)] p-5">
            <div className="mx-auto max-w-sm rounded-[1.25rem] bg-white p-6 text-slate-900 shadow-2xl shadow-slate-950/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-600">Planix</p>
                  <h4 className="mt-1 text-2xl font-semibold text-slate-900">Welcome back</h4>
                </div>
                <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">Sign in</div>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">Email</label>
                  <input className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none ring-0" placeholder="name@planix.com" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">Password</label>
                  <input className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none ring-0" type="password" placeholder="••••••••" />
                </div>
              </div>

              <button className="mt-6 w-full rounded-2xl bg-[#1E305A] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#16274a]">
                Login
              </button>
              <p className="mt-4 text-center text-sm text-slate-500">Belum punya akun? <span className="font-semibold text-cyan-600">Daftar sekarang</span></p>
            </div>
          </div>
        </div>

        <div className="rounded-[1.75rem] border border-slate-700 bg-slate-950/70 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Member Layout</p>
              <h3 className="mt-2 text-xl font-semibold text-white">Dashboard + Sidebar + Navbar</h3>
            </div>
            <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-100">
              Live
            </span>
          </div>

          <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-slate-800 bg-slate-900/80">
            <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/80 px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-white">Project Dashboard</p>
                <p className="text-xs text-slate-400">Monday, 09:30</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">8 notifications</div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan-500/20 text-sm font-semibold text-cyan-200">AD</div>
              </div>
            </div>

            <div className="grid gap-4 p-4 lg:grid-cols-[200px_1fr]">
              <aside className="rounded-[1.25rem] border border-slate-800 bg-slate-950/70 p-4">
                <div className="mb-4 text-sm font-semibold text-white">Planix</div>
                <div className="space-y-2">
                  {navItems.map((item, index) => (
                    <div key={item} className={`rounded-2xl px-3 py-2 text-sm ${index === 0 ? 'bg-cyan-500/15 text-cyan-200' : 'text-slate-400'}`}>
                      {item}
                    </div>
                  ))}
                </div>
              </aside>

              <div className="space-y-4">
                <div className="grid gap-3 md:grid-cols-3">
                  {metrics.map((metric) => (
                    <div key={metric.label} className="rounded-[1.25rem] border border-slate-800 bg-slate-950/70 p-4">
                      <p className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${metric.tone}`}>{metric.label}</p>
                      <p className="mt-3 text-2xl font-semibold text-white">{metric.value}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-[1.25rem] border border-slate-800 bg-slate-950/70 p-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-semibold text-white">Today Tasks</h4>
                    <button className="rounded-full bg-cyan-500/15 px-3 py-1 text-sm font-medium text-cyan-200">+ Add</button>
                  </div>
                  <div className="mt-4 space-y-3">
                    {tasks.map((task) => (
                      <div key={task.title} className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3">
                        <div>
                          <p className="font-medium text-white">{task.title}</p>
                          <p className="text-sm text-slate-400">Assigned to UI Team</p>
                        </div>
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${task.color}`}>{task.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-[1.75rem] border border-slate-700 bg-slate-950/70 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Design System Component</p>
            <h3 className="mt-2 text-xl font-semibold text-white">Button, Card, Badge, dan Modal</h3>
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <div className="rounded-[1.25rem] border border-slate-800 bg-slate-900/70 p-4">
            <div className="flex items-center gap-3">
              <button className="rounded-full bg-[#1E305A] px-4 py-2 text-sm font-semibold text-white">Primary</button>
              <button className="rounded-full border border-[#4165B7] px-4 py-2 text-sm font-semibold text-[#4165B7]">Outline</button>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-400">Button utama memakai warna primer dan radius pill untuk visual yang modern.</p>
          </div>

          <div className="rounded-[1.25rem] border border-slate-800 bg-slate-900/70 p-4">
            <div className="rounded-[1rem] border border-slate-800 bg-white p-4 text-slate-900">
              <p className="text-sm font-semibold">Pricing Card</p>
              <p className="mt-2 text-sm text-slate-500">Modern card dengan padding lega dan shadow tipis.</p>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-400">Card digunakan untuk pricing, modal, task detail, dan widget dashboard.</p>
          </div>

          <div className="rounded-[1.25rem] border border-slate-800 bg-slate-900/70 p-4">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-200">In Progress</span>
              <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-200">Approved</span>
              <span className="rounded-full bg-cyan-400/15 px-3 py-1 text-xs font-semibold text-cyan-200">New</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-400">Badge status membantu pengguna membaca informasi secara cepat tanpa mengganggu fokus.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
