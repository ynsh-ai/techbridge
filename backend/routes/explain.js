// AI AGENT 2: Project Explanation
// Takes a project title/description and asks Gemini for a full technical breakdown.
const express = require("express");
const router = express.Router();
const pool = require("../db/pool");
const { askGeminiForJSON } = require("../utils/gemini");

router.post("/", async (req, res) => {
  const { projectId, title, requiredSkills, recommendedTechStack } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Project title is required." });
  }

  const prompt = `
You are a senior software architect explaining a project to a developer who is about to build it.

Project: "${title}"
Required skills: ${(requiredSkills || []).join(", ")}
Tech stack: ${(recommendedTechStack || []).join(", ")}

Give a complete technical overview of this project.

Respond with ONLY valid JSON (no markdown fences, no commentary), in this exact format:
{
  "problemSolved": "2-3 sentences on the real-world problem this project solves",
  "whyCompaniesBuildThis": "2-3 sentences on why real companies invest in solutions like this",
  "systemArchitecture": "A clear description of the recommended system architecture (frontend/backend/services)",
  "databaseDesign": "A description of the key tables/collections and how they relate",
  "apiStructure": "A list-style description of the main API endpoints needed",
  "milestones": ["string", "string", "string", "string"],
  "challenges": ["string", "string", "string"],
  "deploymentRecommendation": "1-2 sentences on how and where to deploy this"
}
`;

  try {
    const explanation = await askGeminiForJSON(prompt);

    if (projectId) {
      await pool.query(
        `INSERT INTO project_explanations
          (project_id, problem_solved, why_companies_build_this, system_architecture, database_design, api_structure, milestones, challenges, deployment_recommendation)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
        [
          projectId,
          explanation.problemSolved,
          explanation.whyCompaniesBuildThis,
          explanation.systemArchitecture,
          explanation.databaseDesign,
          explanation.apiStructure,
          explanation.milestones || [],
          explanation.challenges || [],
          explanation.deploymentRecommendation,
        ]
      );
    }

    res.json(explanation);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to generate project explanation." });
  }
});

module.exports = router;
