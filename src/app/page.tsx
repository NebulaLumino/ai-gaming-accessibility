"use client";
import { useState } from "react";

export default function Page() {
  const [formData, setFormData] = useState<Record<string, string>>({
      "gameGenre": "Action",
      "platform": "PC",
      "disabilityFocus": "Visual Impairment",
      "currentPhase": "Pre-Production",
  });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
        gameGenre: formData["gameGenre"],
        platform: formData["platform"],
        disabilityFocus: formData["disabilityFocus"],
        currentPhase: formData["currentPhase"],
        }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Something went wrong."); return; }
      setResult(data.result);
    } catch { setError("Failed to generate content."); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-zinc-950 via-slate-900 to-zinc-950 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-zinc-400 to-zinc-200 bg-clip-text text-transparent">
            ♿ AI Gaming Accessibility
          </h1>
          <p className="text-slate-400">Build inclusive games with comprehensive accessibility</p>
        </header>

        <form onSubmit={handleGenerate} className="bg-slate-800/60 backdrop-blur rounded-2xl p-6 mb-8 border border-zinc-500/20 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Game Genre</label>
              <select value={formData["gameGenre"]} onChange={e => setFormData({...formData, "gameGenre": e.target.value})}
                className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-zinc-500">
                {Array.from({length: 8}).map((_, i) => <option key={i}>{["Action", "Adventure", "RPG", "FPS/TPS", "Platformer", "Racing", "Fighting", "Puzzle"]}[i]</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Platform</label>
              <select value={formData["platform"]} onChange={e => setFormData({...formData, "platform": e.target.value})}
                className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-zinc-500">
                {Array.from({length: 6}).map((_, i) => <option key={i}>{["PC", "PlayStation", "Xbox", "Nintendo Switch", "Mobile", "Cross-Platform"]}[i]</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Primary Focus</label>
              <select value={formData["disabilityFocus"]} onChange={e => setFormData({...formData, "disabilityFocus": e.target.value})}
                className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-zinc-500">
                {Array.from({length: 6}).map((_, i) => <option key={i}>{["Visual Impairment", "Hearing Impairment", "Motor/Physical", "Cognitive/Learning", "Speech/Communication", "All Disabilities"]}[i]</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Dev Phase</label>
              <select value={formData["currentPhase"]} onChange={e => setFormData({...formData, "currentPhase": e.target.value})}
                className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-zinc-500">
                {Array.from({length: 4}).map((_, i) => <option key={i}>{["Pre-Production", "Production", "Beta/Testing", "Post-Launch"]}[i]</option>)}
              </select>
            </div>          </div>
          <button type="submit" disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-zinc-600 to-zinc-500 hover:from-zinc-500 hover:to-zinc-400 rounded-xl font-semibold text-white transition-all disabled:opacity-50">
            {loading ? "Generating..." : "♿ Generate"}
          </button>
        </form>

        {error && <div className="bg-red-900/40 border border-red-500/40 rounded-xl p-4 text-red-300 mb-6">{error}</div>}

        {result && (
          <div className="bg-slate-800/60 backdrop-blur rounded-2xl p-6 border border-zinc-500/20">
            <h2 className="text-xl font-bold text-zinc-300 mb-4">Generated Content</h2>
            <div className="whitespace-pre-wrap text-slate-200 leading-relaxed">{result}</div>
          </div>
        )}
      </div>
    </main>
  );
}
