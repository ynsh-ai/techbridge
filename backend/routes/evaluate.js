// AI AGENT 3: Idea Evaluation
// Takes a student's own project idea and asks Gemini to score and critique it.
const express = require("express");
const router = express.Router();
const pool = require("../db/pool");
const { askGeminiForJSON } = require("../utils/gemini");

router.post("/", async (req, res) => {
  const { userId, ideaText } = req.body;

  if (!ideaText || ideaText.trim().length < 10) {
    return res.status(400).json({ error: "Please describe your idea in more detail." });
  }

  const prompt = `
You are an experienced startup mentor and technical reviewer evaluating a developer's project idea.

Idea: "${ideaText}"

Evaluate this idea honestly and constructively across these dimensions: industry relevance, current market demand,
resume impact, technical feasibility, scalability, and innovation.

Respond with ONLY valid JSON (no markdown fences, no commentary), in this exact format:
{
  "overallScore": number (0-100),
  "feasibilityScore": number (0-10),
  "marketDemandScore": number (0-10),
  "resumeImpactScore": number (0-10),
  "scalabilityScore": number (0-10),
  "innovationScore": number (0-10),
  "strengths": ["string", "string"],
  "weaknesses": ["string", "string"],
  "suggestions": ["string", "string", "string"],
  "recommendedTechnologies": ["string"],
  "targetUsers": "1-2 sentences describing who would use this",
  "monetizationIdeas": ["string", "string"]
}
`;

  try {
    const evaluation = await askGeminiForJSON(prompt);

    if (userId) {
      await pool.query(
        `INSERT INTO ideas
          (user_id, idea_text, overall_score, feasibility_score, market_demand_score, resume_impact_score, scalability_score, innovation_score, strengths, weaknesses, suggestions, recommended_technologies, target_users, monetization_ideas)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,
        [
          userId,
          ideaText,
          evaluation.overallScore,
          evaluation.feasibilityScore,
          evaluation.marketDemandScore,
          evaluation.resumeImpactScore,
          evaluation.scalabilityScore,
          evaluation.innovationScore,
          evaluation.strengths || [],
          evaluation.weaknesses || [],
          evaluation.suggestions || [],
          evaluation.recommendedTechnologies || [],
          evaluation.targetUsers,
          evaluation.monetizationIdeas || [],
        ]
      );
    }

    res.json(evaluation);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to evaluate idea." });
  }
});

module.exports = router;
