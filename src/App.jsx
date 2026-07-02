import { useMemo, useState } from 'react'
import { MeetingCard } from './components/MeetingCard'
import { pertemuanData } from './data/pertemuanData'
import { Pertemuan3Page } from './pertemuan-3/Pertemuan3Page'
import { Pertemuan8Page } from './pertemuan-8/Pertemuan8Page'

function App() {
  const [activeMeeting, setActiveMeeting] = useState(null)

  const activePage = useMemo(() => {
    switch (activeMeeting) {
      case 8:
        return <Pertemuan8Page />
      case 3:
      default:
        return <Pertemuan3Page />
    }
  }, [activeMeeting])

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.24),_transparent_32%),linear-gradient(135deg,_#020617_0%,_#111827_50%,_#0f172a_100%)] px-4 py-8 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <header className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">Praksul Apps</p>
              <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">Portal Pertemuan React</h1>
              <p className="mt-4 text-base leading-7 text-slate-300">
                Pilih salah satu pertemuan untuk melihat penjelasan lengkap dalam halaman khusus yang lebih lebar dan nyaman dibaca.
              </p>
            </div>
            <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 text-sm text-cyan-100">
              Project: 2sia-2357301026-praksul-apps
            </div>
          </div>
        </header>

        {activeMeeting === null ? (
          <main className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <section className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold text-white">Daftar Pertemuan</h2>
                <span className="rounded-full border border-white/10 px-3 py-1 text-sm text-slate-300">{pertemuanData.length} topik</span>
              </div>

              <div className="mt-6 grid gap-4">
                {pertemuanData.map((item) => (
                  <MeetingCard
                    key={item.id}
                    item={item}
                    onClick={() => setActiveMeeting(item.id)}
                  />
                ))}
              </div>
            </section>

            <section className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">Preview</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Halaman khusus untuk setiap pertemuan</h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
                Setelah memilih salah satu kartu, aplikasi akan membuka halaman detail yang lebih luas dan fokus untuk memudahkan pembacaan materi.
              </p>
              <div className="mt-8 rounded-[1.5rem] border border-cyan-400/20 bg-cyan-400/10 p-5 text-sm leading-7 text-cyan-50">
                <p className="font-semibold text-cyan-100">Tips</p>
                <p className="mt-2">Gunakan tombol kembali untuk melihat daftar pertemuan lagi kapan pun Anda butuhkan.</p>
              </div>
            </section>
          </main>
        ) : (
          <div className="space-y-6">
            <button
              type="button"
              onClick={() => setActiveMeeting(null)}
              className="inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-400/20"
            >
              ← Kembali ke daftar pertemuan
            </button>

            <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-4 shadow-2xl shadow-slate-950/40 backdrop-blur sm:p-6 lg:p-8">
              {activePage}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
