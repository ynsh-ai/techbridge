// AI AGENT 1: Project Recommendation
// Takes a student's profile and asks Gemini to suggest relevant projects.
const express = require("express");
const router = express.Router();
const pool = require("../db/pool");
const { askGeminiForJSON } = require("../utils/gemini");

router.post("/", async (req, res) => {
  const { userId, skills, techStack, interests, experienceLevel } = req.body;

  if (!skills || !techStack) {
    return res.status(400).json({ error: "skills and techStack are required." });
  }

  const prompt = `
You are an experienced technical mentor helping a developer choose their next project.

Developer profile:
- Skills: ${skills.join(", ")}
- Preferred tech stack: ${techStack.join(", ")}
- Interests: ${(interests || []).join(", ")}
- Experience level: ${experienceLevel || "Beginner"}

Recommend exactly 3 industry-relevant, portfolio-worthy project ideas tailored to this profile.
Each project should feel like something a real company would build, not a tutorial clone.

Respond with ONLY valid JSON (no markdown fences, no commentary before or after), in this exact array format:
[
  {
    "title": "string",
    "difficulty": "Beginner | Intermediate | Advanced",
    "industryRelevance": "1-2 sentence explanation of why this matters in the real world",
    "requiredSkills": ["string"],
    "recommendedTechStack": ["string"],
    "estimatedTimelineWeeks": number,
    "resumeValue": "1 sentence on what this demonstrates to employers",
    "similarCompanies": ["string"]
  }
]
`;

  try {
    const projects = await askGeminiForJSON(prompt);

    // Save each recommended project to the database, tied to this user
    if (userId) {
      for (const p of projects) {
        await pool.query(
          `INSERT INTO projects
            (user_id, title, difficulty, industry_relevance, required_skills, recommended_tech_stack, estimated_timeline_weeks, resume_value, similar_companies, source)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,'ai_recommended')`,
          [
            userId,
            p.title,
            p.difficulty,
            p.industryRelevance,
            p.requiredSkills || [],
            p.recommendedTechStack || [],
            p.estimatedTimelineWeeks || null,
            p.resumeValue,
            p.similarCompanies || [],
          ]
        );
      }
    }

    res.json(projects);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to generate project recommendations." });
  }
});

module.exports = router;
