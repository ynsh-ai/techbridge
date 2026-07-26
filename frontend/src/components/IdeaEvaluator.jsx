import { useState } from "react";
import { evaluateIdea } from "../api";

function ScoreBar({ label, value }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span>{label}</span>
        <span className="font-medium">{value}/10</span>
      </div>
      <div className="w-full h-1.5 bg-ink/10 rounded-full overflow-hidden">
        <div className="h-full bg-signal rounded-full" style={{ width: `${value * 10}%` }} />
      </div>
    </div>
  );
}

export default function IdeaEvaluator({ profile, onNext }) {
  const [ideaText, setIdeaText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const evaluation = await evaluateIdea({ userId: profile.id, ideaText });
      setResult(evaluation);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="font-display text-2xl font-semibold mb-1">Idea evaluation</h2>
      <p className="text-sm text-ink/60 mb-6">
        Describe your own project idea and get AI-powered feedback before you build it.
      </p>

      {!result && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <textarea
            className="border border-ink/15 rounded-lg px-3 py-2 w-full"
            rows={5}
            placeholder="Describe your project idea in a few sentences..."
            value={ideaText}
            onChange={(e) => setIdeaText(e.target.value)}
            required
          />
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="bg-signal text-white font-medium px-5 py-2.5 rounded-lg hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Evaluating..." : "Evaluate my idea"}
          </button>
        </form>
      )}

      {result && (
        <div className="space-y-6">
          <div className="border border-ink/10 rounded-xl p-6 bg-white text-center">
            <p className="text-xs text-ink/50 uppercase tracking-wide">Overall score</p>
            <p className="font-display text-5xl font-semibold text-signal">{result.overallScore}</p>
            <p className="text-xs text-ink/50">out of 100</p>
          </div>

          <div className="border border-ink/10 rounded-xl p-6 bg-white grid grid-cols-2 gap-4">
            <ScoreBar label="Feasibility" value={result.feasibilityScore} />
            <ScoreBar label="Market demand" value={result.marketDemandScore} />
            <ScoreBar label="Resume impact" value={result.resumeImpactScore} />
            <ScoreBar label="Scalability" value={result.scalabilityScore} />
            <ScoreBar label="Innovation" value={result.innovationScore} />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="border border-ink/10 rounded-xl p-5 bg-white">
              <h4 className="font-medium mb-2">Strengths</h4>
              <ul className="list-disc list-inside text-sm text-ink/70 space-y-1">
                {(result.strengths || []).map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
            <div className="border border-ink/10 rounded-xl p-5 bg-white">
              <h4 className="font-medium mb-2">Weaknesses</h4>
              <ul className="list-disc list-inside text-sm text-ink/70 space-y-1">
                {(result.weaknesses || []).map((w, i) => <li key={i}>{w}</li>)}
              </ul>
            </div>
          </div>

          <div className="border border-ink/10 rounded-xl p-5 bg-white">
            <h4 className="font-medium mb-2">Suggestions to improve</h4>
            <ul className="list-disc list-inside text-sm text-ink/70 space-y-1">
              {(result.suggestions || []).map((s, i) => <li key={i}>{s}</li>)}
            </ul>
          </div>

          <div className="border border-ink/10 rounded-xl p-5 bg-white text-sm space-y-2">
            <p><span className="font-medium">Target users:</span> {result.targetUsers}</p>
            <p><span className="font-medium">Recommended tech:</span> {(result.recommendedTechnologies || []).join(", ")}</p>
            <p><span className="font-medium">Monetization ideas:</span> {(result.monetizationIdeas || []).join(", ")}</p>
          </div>

          <button
            onClick={onNext}
            className="bg-ink text-white font-medium px-5 py-2.5 rounded-lg hover:opacity-90"
          >
            Continue to teammate matching →
          </button>
        </div>
      )}
    </div>
  );
}
