// MATCHING ENGINE: Teammate Recommendations
// This is a transparent, rules-based scoring algorithm (not an LLM call).
// It's fast, free, and easy to explain in a demo: "here's exactly why these two people matched."
const express = require("express");
const router = express.Router();
const pool = require("../db/pool");

// Calculates a match score between two users based on complementary skills,
// shared interests, and availability overlap.
function calculateMatchScore(userA, userB) {
  const skillsA = userA.skills || [];
  const skillsB = userB.skills || [];
  const interestsA = userA.interests || [];
  const interestsB = userB.interests || [];

  // Complementary skills: things userB has that userA doesn't (fills a gap in the team)
  const complementarySkills = skillsB.filter((s) => !skillsA.includes(s));

  // Shared interests: things both care about (keeps the team motivated/aligned)
  const sharedInterests = interestsA.filter((i) => interestsB.includes(i));

  // Shared tech stack preferences
  const stackA = userA.tech_stack || [];
  const stackB = userB.tech_stack || [];
  const sharedStack = stackA.filter((t) => stackB.includes(t));

  let score = 0;
  score += complementarySkills.length * 10; // reward filling skill gaps
  score += sharedInterests.length * 15; // reward shared motivation
  score += sharedStack.length * 8; // reward shared tooling
  if (userA.availability === userB.availability) score += 20; // reward schedule compatibility
  if (userA.experience_level === userB.experience_level) score += 5; // mild bonus for similar level

  return { score, complementarySkills, sharedInterests };
}

// GET /api/match/:userId  -> returns ranked list of best teammate matches
router.get("/:userId", async (req, res) => {
  const { userId } = req.params;

  try {
    const userResult = await pool.query("SELECT * FROM users WHERE id = $1", [userId]);
    if (userResult.rows.length === 0) {
      return res.status(404).json({ error: "User not found." });
    }
    const currentUser = userResult.rows[0];

    const othersResult = await pool.query("SELECT * FROM users WHERE id != $1", [userId]);
    const others = othersResult.rows;

    const ranked = others
      .map((candidate) => {
        const { score, complementarySkills, sharedInterests } = calculateMatchScore(currentUser, candidate);
        return {
          userId: candidate.id,
          name: candidate.name,
          skills: candidate.skills,
          techStack: candidate.tech_stack,
          availability: candidate.availability,
          experienceLevel: candidate.experience_level,
          githubUrl: candidate.github_url,
          matchScore: score,
          complementarySkills,
          sharedInterests,
        };
      })
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 5); // top 5 matches

    res.json(ranked);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to compute matches." });
  }
});

module.exports = router;
