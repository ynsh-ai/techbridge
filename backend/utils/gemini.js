// This is the ONE function that talks to Google's Gemini AI.
// Every AI "agent" in TechBridge (Recommendation, Explanation, Idea Evaluation)
// just calls this function with a different prompt.

const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Sends a prompt to Gemini and returns the raw text response.
 * @param {string} prompt - The instructions/question for the AI
 * @returns {Promise<string>} - The AI's text response
 */
async function askGemini(prompt) {
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
  const result = await model.generateContent(prompt);
  return result.response.text();
}

/**
 * Sends a prompt to Gemini and parses the response as JSON.
 * Use this whenever you told Gemini to "respond only with JSON".
 * @param {string} prompt
 * @returns {Promise<object|array>} - Parsed JSON
 */
async function askGeminiForJSON(prompt) {
  const raw = await askGemini(prompt);
  // Gemini sometimes wraps JSON in ```json fences even when told not to - strip them
  const cleaned = raw.replace(/```json/g, "").replace(/```/g, "").trim();
  try {
    return JSON.parse(cleaned);
  } catch (err) {
    console.error("Failed to parse Gemini JSON response:", cleaned);
    throw new Error("AI returned invalid JSON. Try again.");
  }
}

module.exports = { askGemini, askGeminiForJSON };
