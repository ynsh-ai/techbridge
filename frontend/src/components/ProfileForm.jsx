import { useState } from "react";
import { createProfile } from "../api";

// Turns a comma-separated string like "React, Node, SQL" into a clean array
function toArray(str) {
  return str
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export default function ProfileForm({ onProfileCreated }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    skills: "",
    techStack: "",
    interests: "",
    learningGoals: "",
    availability: "Flexible",
    experienceLevel: "Beginner",
    githubUrl: "",
    portfolioUrl: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const profile = await createProfile({
        ...form,
        skills: toArray(form.skills),
        techStack: toArray(form.techStack),
        interests: toArray(form.interests),
      });
      onProfileCreated(profile);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="font-display text-2xl font-semibold mb-1">Create your profile</h2>
      <p className="text-sm text-ink/60 mb-6">
        This powers your project recommendations and teammate matches.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <input
            className="border border-ink/15 rounded-lg px-3 py-2 col-span-2 sm:col-span-1"
            placeholder="Full name"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            required
          />
          <input
            className="border border-ink/15 rounded-lg px-3 py-2 col-span-2 sm:col-span-1"
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            required
          />
        </div>

        <input
          className="border border-ink/15 rounded-lg px-3 py-2 w-full"
          placeholder="Skills (comma separated, e.g. React, Python, SQL)"
          value={form.skills}
          onChange={(e) => update("skills", e.target.value)}
          required
        />
        <input
          className="border border-ink/15 rounded-lg px-3 py-2 w-full"
          placeholder="Preferred tech stack (e.g. React, Express, PostgreSQL)"
          value={form.techStack}
          onChange={(e) => update("techStack", e.target.value)}
          required
        />
        <input
          className="border border-ink/15 rounded-lg px-3 py-2 w-full"
          placeholder="Interests (e.g. AI, fintech, gaming)"
          value={form.interests}
          onChange={(e) => update("interests", e.target.value)}
        />
        <textarea
          className="border border-ink/15 rounded-lg px-3 py-2 w-full"
          placeholder="Learning goals"
          rows={2}
          value={form.learningGoals}
          onChange={(e) => update("learningGoals", e.target.value)}
        />

        <div className="grid grid-cols-2 gap-4">
          <select
            className="border border-ink/15 rounded-lg px-3 py-2"
            value={form.availability}
            onChange={(e) => update("availability", e.target.value)}
          >
            <option>Flexible</option>
            <option>Weekdays</option>
            <option>Weekends</option>
            <option>Evenings only</option>
          </select>
          <select
            className="border border-ink/15 rounded-lg px-3 py-2"
            value={form.experienceLevel}
            onChange={(e) => update("experienceLevel", e.target.value)}
          >
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </div>

        <input
          className="border border-ink/15 rounded-lg px-3 py-2 w-full"
          placeholder="GitHub URL"
          value={form.githubUrl}
          onChange={(e) => update("githubUrl", e.target.value)}
        />
        <input
          className="border border-ink/15 rounded-lg px-3 py-2 w-full"
          placeholder="Portfolio URL (optional)"
          value={form.portfolioUrl}
          onChange={(e) => update("portfolioUrl", e.target.value)}
        />

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="bg-signal text-white font-medium px-5 py-2.5 rounded-lg hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Saving..." : "Create profile & continue"}
        </button>
      </form>
    </div>
  );
}
