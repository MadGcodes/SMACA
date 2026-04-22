const SENTIMENT_COLOR = (compound) => {
  if (compound > 0.2)  return "text-emerald-400"
  if (compound < -0.2) return "text-red-400"
  return "text-slate-400"
}

export default function TrendCard({ result, rank, onClick }) {
  const { keyword, scores, sentiment, image_url } = result

  const engagementPct = Math.min(100, Math.round((scores.combined || 0) * 100))

  return (
    <div
      className="glass rounded-2xl overflow-hidden cursor-pointer hover:border-indigo-500/40
                 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-300 group"
      onClick={onClick}
    >
      {/* Image */}
      <div className="relative h-44 bg-slate-800/50 overflow-hidden">
        {image_url ? (
          <img
            src={`http://localhost:8000${image_url}`}
            alt={keyword}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-600 text-4xl">
            🎨
          </div>
        )}
        <div className="absolute top-3 left-3 w-7 h-7 rounded-full bg-black/60 flex items-center
                        justify-center text-xs font-bold text-white border border-white/20">
          {rank}
        </div>
        <div className="absolute bottom-3 right-3 px-2 py-1 rounded-lg bg-black/60 text-xs
                        text-white border border-white/20">
          {result.content?.length || 0} formats
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        <h3 className="text-white font-semibold capitalize mb-3 truncate">#{keyword}</h3>

        {/* Score bar */}
        <div className="mb-3">
          <div className="flex justify-between text-xs text-slate-400 mb-1">
            <span>Trend strength</span>
            <span>{engagementPct}%</span>
          </div>
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
              style={{ width: `${engagementPct}%` }}
            />
          </div>
        </div>

        {/* Metrics row */}
        <div className="flex gap-3 text-xs">
          <div className="flex-1 bg-white/5 rounded-lg p-2">
            <p className="text-slate-500 mb-0.5">TF-IDF</p>
            <p className="text-white font-medium">{scores.tfidf?.toFixed(3)}</p>
          </div>
          <div className="flex-1 bg-white/5 rounded-lg p-2">
            <p className="text-slate-500 mb-0.5">Engagement</p>
            <p className="text-white font-medium">{scores.engagement?.toLocaleString()}</p>
          </div>
          <div className="flex-1 bg-white/5 rounded-lg p-2">
            <p className="text-slate-500 mb-0.5">Sentiment</p>
            <p className={`font-medium ${SENTIMENT_COLOR(sentiment?.compound)}`}>
              {sentiment?.compound > 0.2 ? "Positive" : sentiment?.compound < -0.2 ? "Negative" : "Neutral"}
            </p>
          </div>
        </div>
      </div>

      <div className="px-4 pb-4">
        <button className="w-full py-2 text-xs font-medium text-indigo-300 border border-indigo-500/30
                           rounded-lg hover:bg-indigo-500/10 transition-all">
          View All Content →
        </button>
      </div>
    </div>
  )
}