export default function StatsBar({ postsAnalysed, trendsFound }) {
  const stats = [
    { label: "Posts Analysed", value: postsAnalysed },
    { label: "Trends Found",   value: trendsFound },
    { label: "Content Types",  value: 5 },
    { label: "Model",          value: "Llama 3" },
  ]
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-6 py-4 border-b border-white/10">
      {stats.map(s => (
        <div key={s.label} className="glass rounded-xl px-4 py-3">
          <p className="text-xs text-slate-400 mb-1">{s.label}</p>
          <p className="text-xl font-semibold text-white">{s.value}</p>
        </div>
      ))}
    </div>
  )
}