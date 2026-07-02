export function MeetingCard({ item, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group rounded-3xl border border-white/10 bg-slate-900/70 p-6 text-left shadow-lg shadow-slate-950/30 transition hover:-translate-y-1 hover:border-cyan-400/70"
    >
      <div className={`mb-4 inline-flex rounded-full bg-gradient-to-r ${item.accent} px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white`}>
        {item.badge}
      </div>
      <h3 className="text-xl font-semibold text-white">{item.title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-300">{item.description}</p>
      <span className="mt-4 inline-flex items-center text-sm font-medium text-cyan-300 transition group-hover:translate-x-1">
        Lihat pembahasan →
      </span>
    </button>
  )
}
