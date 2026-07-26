// Handles: creating a student profile, fetching a profile, listing all profiles
const express = require("express");
const router = express.Router();
const pool = require("../db/pool");

// Create a new profile
router.post("/", async (req, res) => {
  const {
    name,
    email,
    skills,
    techStack,
    interests,
    learningGoals,
    availability,
    experienceLevel,
    githubUrl,
    portfolioUrl,
  } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "Name and email are required." });
  }

  try {
    const result = await pool.query(
      `INSERT INTO users
        (name, email, skills, tech_stack, interests, learning_goals, availability, experience_level, github_url, portfolio_url)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       ON CONFLICT (email) DO UPDATE SET
        name = EXCLUDED.name,
        skills = EXCLUDED.skills,
        tech_stack = EXCLUDED.tech_stack,
        interests = EXCLUDED.interests,
        learning_goals = EXCLUDED.learning_goals,
        availability = EXCLUDED.availability,
        experience_level = EXCLUDED.experience_level,
        github_url = EXCLUDED.github_url,
        portfolio_url = EXCLUDED.portfolio_url
       RETURNING *`,
      [
        name,
        email,
        skills || [],
        techStack || [],
        interests || [],
        learningGoals || "",
        availability || "Flexible",
        experienceLevel || "Beginner",
        githubUrl || "",
        portfolioUrl || "",
      ]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create profile." });
  }
});

// Get a single profile by id
router.get("/:id", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM users WHERE id = $1", [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Profile not found." });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch profile." });
  }
});

// List all profiles (used by the matching engine)
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM users ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch profiles." });
  }
});

module.exports = router;
