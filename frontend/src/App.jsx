import { useState } from "react";
import ProfileForm from "./components/ProfileForm";
import ProjectRecommendations from "./components/ProjectRecommendations";
import IdeaEvaluator from "./components/IdeaEvaluator";
import TeammateMatches from "./components/TeammateMatches";

// The MVP flow has 4 steps, matching the seamless flow described in the brief:
// profile creation -> project recommendation -> AI idea evaluation -> teammate matching
const STEPS = ["profile", "projects", "idea", "matches"];

export default function App() {
  const [step, setStep] = useState("profile");
  const [profile, setProfile] = useState(null);

  const stepIndex = STEPS.indexOf(step);

  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-ink/10 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="font-display font-bold text-xl">TechBridge</h1>
          {profile && (
            <p className="text-sm text-ink/50">Signed in as {profile.name}</p>
          )}
        </div>
        {/* Simple step indicator */}
        <div className="max-w-5xl mx-auto px-6 pb-3 flex gap-2">
          {STEPS.map((s, i) => (
            <div
              key={s}
              className={`h-1 flex-1 rounded-full ${i <= stepIndex ? "bg-signal" : "bg-ink/10"}`}
            />
          ))}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10">
        {step === "profile" && (
          <ProfileForm
            onProfileCreated={(p) => {
              setProfile(p);
              setStep("projects");
            }}
          />
        )}

        {step === "projects" && profile && (
          <ProjectRecommendations profile={profile} onNext={() => setStep("idea")} />
        )}

        {step === "idea" && profile && (
          <IdeaEvaluator profile={profile} onNext={() => setStep("matches")} />
        )}

        {step === "matches" && profile && (
          <TeammateMatches profile={profile} />
        )}
      </main>
    </div>
  );
}
