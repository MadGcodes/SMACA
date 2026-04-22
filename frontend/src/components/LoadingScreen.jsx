export default function LoadingScreen() {
  const steps = [
    "Scraping Reddit posts...",
    "Running TF-IDF analysis...",
    "Generating content with Llama 3...",
    "Creating sketch previews...",
  ]
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
      <div className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
      <div className="text-center">
        <p className="text-white font-medium mb-2">Analysing trends...</p>
        <div className="flex flex-col gap-1">
          {steps.map((s, i) => (
            <p key={i} className="text-slate-400 text-sm">{s}</p>
          ))}
        </div>
      </div>
    </div>
  )
}