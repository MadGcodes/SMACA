import { useState, useCallback } from "react"
import axios from "axios"
import Navbar from "./components/Navbar"
import StatsBar from "./components/StatsBar"
import TrendCard from "./components/TrendCard"
import ContentModal from "./components/ContentModal"
import LoadingScreen from "./components/LoadingScreen"

const API = "http://localhost:8000"

export default function App() {
  const [data, setData]         = useState(null)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState(null)
  const [selected, setSelected] = useState(null)
  const [numTrends, setNumTrends] = useState(6)

  const fetchReport = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await axios.get(`${API}/full-report`, { params: { num_trends: numTrends } })
      setData(res.data)
    } catch (e) {
      setError("Could not reach the backend. Make sure uvicorn is running on port 8000.")
    } finally {
      setLoading(false)
    }
  }, [numTrends])

  return (
    <div className="min-h-screen">
      <Navbar onRefresh={fetchReport} loading={loading} />

      {/* Controls */}
      <div className="px-6 py-4 flex items-center gap-4 border-b border-white/10">
        <label className="text-sm text-slate-400">Trends to generate:</label>
        {[3, 5, 6, 8].map(n => (
          <button key={n}
                  onClick={() => setNumTrends(n)}
                  className={`px-3 py-1 rounded-lg text-sm transition-all
                    ${numTrends === n
                      ? "bg-indigo-600 text-white"
                      : "border border-white/10 text-slate-400 hover:text-white"}`}>
            {n}
          </button>
        ))}
      </div>

      {data && (
        <StatsBar postsAnalysed={data.posts_analysed} trendsFound={data.trends_found} />
      )}

      <main className="px-6 py-8">
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-300 rounded-xl px-4 py-3 mb-6 text-sm">
            {error}
          </div>
        )}

        {!data && !loading && !error && (
          <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4 text-center">
            <div className="text-6xl mb-2">🎨</div>
            <h2 className="text-white text-2xl font-semibold">AI Artist Content Dashboard</h2>
            <p className="text-slate-400 max-w-md">
              Discover trending topics from Reddit art communities and instantly generate
              Reels, Carousels, Threads, and more — powered by Llama 3.
            </p>
            <button
              onClick={fetchReport}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-medium
                         transition-all text-white mt-2">
              Generate Trends
            </button>
          </div>
        )}

        {loading && <LoadingScreen />}

        {data && !loading && (
          <>
            <h2 className="text-white font-semibold text-lg mb-6">
              Top {data.trends_found} Trending Topics
              <span className="text-slate-500 font-normal text-sm ml-2">
                from {data.posts_analysed} Reddit posts
              </span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {data.results.map((r, i) => (
                <TrendCard
                  key={r.keyword}
                  result={r}
                  rank={i + 1}
                  onClick={() => setSelected(r)}
                />
              ))}
            </div>
          </>
        )}
      </main>

      {selected && (
        <ContentModal result={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  )
}