import { useState } from "react";
import { recommendProjects, explainProject } from "../api";

export default function ProjectRecommendations({ profile, onNext }) {
  const [projects, setProjects] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [explanation, setExplanation] = useState(null);
  const [explaining, setExplaining] = useState(false);

  async function fetchRecommendations() {
    setLoading(true);
    setError("");
    try {
      const result = await recommendProjects({
        userId: profile.id,
        skills: profile.skills,
        techStack: profile.tech_stack,
        interests: profile.interests,
        experienceLevel: profile.experience_level,
      });
      setProjects(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleExplain(project, index) {
    if (expandedIndex === index) {
      setExpandedIndex(null);
      return;
    }
    setExpandedIndex(index);
    setExplanation(null);
    setExplaining(true);
    try {
      const result = await explainProject({
        title: project.title,
        requiredSkills: project.requiredSkills,
        recommendedTechStack: project.recommendedTechStack,
      });
      setExplanation(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setExplaining(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="font-display text-2xl font-semibold mb-1">Project recommendations</h2>
      <p className="text-sm text-ink/60 mb-6">
        AI-generated, based on {profile.name}'s skills and interests.
      </p>

      {!projects && (
        <button
          onClick={fetchRecommendations}
          disabled={loading}
          className="bg-signal text-white font-medium px-5 py-2.5 rounded-lg hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Generating recommendations..." : "Get AI project recommendations"}
        </button>
      )}

      {error && <p className="text-red-600 text-sm mt-3">{error}</p>}

      {projects && (
        <div className="space-y-4 mt-2">
          {projects.map((p, i) => (
            <div key={i} className="border border-ink/10 rounded-xl p-5 bg-white">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display font-semibold text-lg">{p.title}</h3>
                  <span className="inline-block text-xs bg-accent/20 text-ink px-2 py-0.5 rounded-full mt-1">
                    {p.difficulty}
                  </span>
                </div>
                <span className="text-xs text-ink/50 whitespace-nowrap">
                  ~{p.estimatedTimelineWeeks} weeks
                </span>
              </div>
              <p className="text-sm mt-3 text-ink/80">{p.industryRelevance}</p>
              <p className="text-sm mt-2"><span className="font-medium">Resume value:</span> {p.resumeValue}</p>
              <p className="text-xs mt-2 text-ink/50">
                Stack: {(p.recommendedTechStack || []).join(", ")}
              </p>

              <button
                onClick={() => handleExplain(p, i)}
                className="text-signal text-sm font-medium mt-3 hover:underline"
              >
                {expandedIndex === i ? "Hide details" : "See full breakdown (architecture, DB, milestones)"}
              </button>

              {expandedIndex === i && (
                <div className="mt-4 pt-4 border-t border-ink/10 text-sm space-y-3">
                  {explaining && <p className="text-ink/50">Generating breakdown...</p>}
                  {explanation && (
                    <>
                      <p><span className="font-medium">Problem it solves:</span> {explanation.problemSolved}</p>
                      <p><span className="font-medium">Why companies build this:</span> {explanation.whyCompaniesBuildThis}</p>
                      <p><span className="font-medium">Architecture:</span> {explanation.systemArchitecture}</p>
                      <p><span className="font-medium">Database design:</span> {explanation.databaseDesign}</p>
                      <p><span className="font-medium">API structure:</span> {explanation.apiStructure}</p>
                      <div>
                        <span className="font-medium">Milestones:</span>
                        <ul className="list-disc list-inside text-ink/70 mt-1">
                          {(explanation.milestones || []).map((m, idx) => <li key={idx}>{m}</li>)}
                        </ul>
                      </div>
                      <div>
                        <span className="font-medium">Challenges:</span>
                        <ul className="list-disc list-inside text-ink/70 mt-1">
                          {(explanation.challenges || []).map((c, idx) => <li key={idx}>{c}</li>)}
                        </ul>
                      </div>
                      <p><span className="font-medium">Deployment:</span> {explanation.deploymentRecommendation}</p>
                    </>
                  )}
                </div>
              )}
            </div>
          ))}

          <button
            onClick={onNext}
            className="bg-ink text-white font-medium px-5 py-2.5 rounded-lg hover:opacity-90 mt-4"
          >
            Continue to idea evaluation →
          </button>
        </div>
      )}
    </div>
  );
}
