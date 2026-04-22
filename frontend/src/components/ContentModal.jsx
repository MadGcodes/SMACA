import { useState } from "react"

const TYPE_LABELS = {
  reel:     { label: "Reel Script",    icon: "🎬", color: "bg-pink-500/20 text-pink-300 border-pink-500/30" },
  carousel: { label: "Carousel Post",  icon: "📊", color: "bg-blue-500/20 text-blue-300 border-blue-500/30" },
  thread:   { label: "X Thread",       icon: "🧵", color: "bg-sky-500/20 text-sky-300 border-sky-500/30" },
  tutorial: { label: "FAQ Tutorial",   icon: "❓", color: "bg-amber-500/20 text-amber-300 border-amber-500/30" },
  caption:  { label: "IG Caption",     icon: "✍️", color: "bg-purple-500/20 text-purple-300 border-purple-500/30" },
}

export default function ContentModal({ result, onClose }) {
  const [activeTab, setActiveTab] = useState(result.content[0]?.type || "reel")
  const active = result.content.find(c => c.type === activeTab)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
         style={{ background: "rgba(0,0,0,0.8)" }}
         onClick={onClose}>
      <div className="glass rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden"
           onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div>
            <h2 className="text-white font-semibold text-lg capitalize">{result.keyword}</h2>
            <p className="text-slate-400 text-sm">5 content formats ready</p>
          </div>
          <button onClick={onClose}
                  className="text-slate-400 hover:text-white transition-colors text-xl leading-none">
            ×
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 px-6 pt-4 flex-wrap">
          {result.content.map(c => {
            const meta = TYPE_LABELS[c.type] || {}
            return (
              <button key={c.type}
                      onClick={() => setActiveTab(c.type)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all
                        ${activeTab === c.type
                          ? (meta.color || "bg-indigo-500/20 text-indigo-300 border-indigo-500/30")
                          : "border-white/10 text-slate-400 hover:text-white"}`}>
                {meta.icon} {meta.label || c.type}
              </button>
            )
          })}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {active && (
            <pre className="whitespace-pre-wrap text-sm text-slate-200 leading-relaxed font-sans">
              {active.content}
            </pre>
          )}
        </div>

        {/* Copy button */}
        <div className="px-6 pb-4 pt-2 border-t border-white/10">
          <button
            onClick={() => navigator.clipboard.writeText(active?.content || "")}
            className="w-full py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-medium transition-all">
            Copy to clipboard
          </button>
        </div>
      </div>
    </div>
  )
}