// This is the entry point of the backend. Running "npm run dev" starts this file.
require("dotenv").config();
const express = require("express");
const cors = require("cors");

const profilesRouter = require("./routes/profiles");
const recommendRouter = require("./routes/recommend");
const explainRouter = require("./routes/explain");
const evaluateRouter = require("./routes/evaluate");
const matchRouter = require("./routes/match");

const app = express();

app.use(cors()); // allows the React frontend (different port) to call this API
app.use(express.json()); // lets us read JSON request bodies

// Health check - visit http://localhost:5000/api/health to confirm the server is running
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "TechBridge API is running." });
});

// Route groups - each file handles one feature area
app.use("/api/profiles", profilesRouter);
app.use("/api/recommend-projects", recommendRouter);
app.use("/api/explain-project", explainRouter);
app.use("/api/evaluate-idea", evaluateRouter);
app.use("/api/match", matchRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ TechBridge API running on http://localhost:${PORT}`);
});
