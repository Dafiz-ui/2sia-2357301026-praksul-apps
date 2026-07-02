import { useMemo, useState } from 'react'
import { NumberInputField } from '../components/NumberInputField'

export function Pertemuan3Page() {
  const [alas, setAlas] = useState('')
  const [tinggi, setTinggi] = useState('')
  const [hasil, setHasil] = useState(null)

  const handleSubmit = (event) => {
    event.preventDefault()

    const alasNumber = Number(alas)
    const tinggiNumber = Number(tinggi)

    if (!alas || !tinggi || alasNumber <= 0 || tinggiNumber <= 0) {
      setHasil(null)
      return
    }

    const luas = 0.5 * alasNumber * tinggiNumber
    setHasil(luas)
  }

  const infoText = useMemo(() => {
    if (hasil === null) {
      return 'Silahkan isi alas & tinggi'
    }

    return `Luas segitiga: ${hasil.toFixed(2)}`
  }, [hasil])

  return (
    <div className="space-y-6 rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-xl shadow-slate-950/40">
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">Pertemuan 3</p>
        <h2 className="text-3xl font-semibold text-white">Tailwind, Reusable Component, State, dan Conditional Rendering</h2>
        <p className="max-w-3xl text-base leading-7 text-slate-300">
          Pada pertemuan ini dibahas penggunaan TailwindCSS untuk styling, reusable component untuk input form, React form dengan state, dan conditional rendering untuk menampilkan pesan berdasarkan kondisi submit.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <form onSubmit={handleSubmit} className="rounded-3xl border border-emerald-400/20 bg-slate-950/70 p-6 shadow-inner shadow-emerald-500/10">
          <h3 className="text-xl font-semibold text-white">Form Perhitungan Luas Segitiga</h3>
          <p className="mt-2 text-sm text-slate-400">Isi alas dan tinggi lalu klik tombol hitung.</p>

          <div className="mt-6 space-y-4">
            <NumberInputField
              label="Alas"
              id="alas"
              value={alas}
              onChange={(event) => setAlas(event.target.value)}
              placeholder="Contoh: 10"
            />
            <NumberInputField
              label="Tinggi"
              id="tinggi"
              value={tinggi}
              onChange={(event) => setTinggi(event.target.value)}
              placeholder="Contoh: 8"
            />
          </div>

          <button
            type="submit"
            className="mt-6 rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Hitung Luas
          </button>
        </form>

        <div className="space-y-4">
          <div className="rounded-3xl border border-slate-700 bg-slate-950/70 p-6">
            <h3 className="text-lg font-semibold text-white">Hasil</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">{infoText}</p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-700 bg-slate-950/70">
            <table className="min-w-full text-left text-sm text-slate-300">
              <thead className="bg-slate-800 text-slate-100">
                <tr>
                  <th className="px-4 py-3">Topik</th>
                  <th className="px-4 py-3">Pembahasan</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-800">
                  <td className="px-4 py-3 font-medium text-white">TailwindCSS</td>
                  <td className="px-4 py-3">Styling form secara keseluruhan</td>
                </tr>
                <tr className="border-t border-slate-800">
                  <td className="px-4 py-3 font-medium text-white">Reusable Component</td>
                  <td className="px-4 py-3">Form input alas & tinggi dibuat reusable</td>
                </tr>
                <tr className="border-t border-slate-800">
                  <td className="px-4 py-3 font-medium text-white">React Form dengan State</td>
                  <td className="px-4 py-3">State untuk menyimpan alas & tinggi</td>
                </tr>
                <tr className="border-t border-slate-800">
                  <td className="px-4 py-3 font-medium text-white">Conditional Rendering</td>
                  <td className="px-4 py-3">Kondisi jika belum ada aksi submit maka info “Silahkan isi alas & tinggi” akan tampil</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
