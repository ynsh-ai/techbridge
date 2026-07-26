import { useState, useEffect } from "react";
import { getMatches } from "../api";

export default function TeammateMatches({ profile }) {
  const [matches, setMatches] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchMatches() {
      try {
        const result = await getMatches(profile.id);
        setMatches(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchMatches();
  }, [profile.id]);

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="font-display text-2xl font-semibold mb-1">Teammate matches</h2>
      <p className="text-sm text-ink/60 mb-6">
        Ranked by complementary skills, shared interests, and availability overlap.
      </p>

      {loading && <p className="text-ink/50 text-sm">Finding matches...</p>}
      {error && <p className="text-red-600 text-sm">{error}</p>}
      {!loading && matches && matches.length === 0 && (
        <p className="text-ink/50 text-sm">
          No other profiles yet — create a second profile to see matching in action.
        </p>
      )}

      {matches && matches.length > 0 && (
        <div className="space-y-4">
          {matches.map((m) => (
            <div key={m.userId} className="border border-ink/10 rounded-xl p-5 bg-white flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display font-semibold text-lg">{m.name}</h3>
                <p className="text-xs text-ink/50 mt-0.5">{m.experienceLevel} · {m.availability}</p>
                <p className="text-sm mt-2">
                  <span className="font-medium">Skills:</span> {(m.skills || []).join(", ")}
                </p>
                {m.complementarySkills.length > 0 && (
                  <p className="text-sm mt-1 text-signal">
                    Fills your gap in: {m.complementarySkills.join(", ")}
                  </p>
                )}
                {m.sharedInterests.length > 0 && (
                  <p className="text-sm mt-1 text-ink/70">
                    Shares your interest in: {m.sharedInterests.join(", ")}
                  </p>
                )}
              </div>
              <div className="text-center shrink-0">
                <p className="font-display text-2xl font-semibold text-signal">{m.matchScore}</p>
                <p className="text-xs text-ink/50">match score</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
