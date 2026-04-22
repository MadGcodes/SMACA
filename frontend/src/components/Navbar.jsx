export default function Navbar({ onRefresh, loading }) {
  return (
    <nav className="border-b border-white/10 px-6 py-4 flex items-center justify-between sticky top-0 z-50"
         style={{ background: "rgba(10,10,15,0.9)", backdropFilter: "blur(16px)" }}>
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-sm font-bold">A</div>
        <span className="font-semibold text-white">AI Content Agent</span>
        <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
          Beta
        </span>
      </div>
      <button
        onClick={onRefresh}
        disabled={loading}
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500
                   disabled:opacity-50 disabled:cursor-not-allowed transition-all text-sm font-medium"
      >
        {loading ? (
          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <span>↻</span>
        )}
        {loading ? "Analysing..." : "Refresh Trends"}
      </button>
    </nav>
  )
}