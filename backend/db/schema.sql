-- TechBridge database schema
-- Run this once to create all the tables the app needs

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  skills TEXT[] DEFAULT '{}',
  tech_stack TEXT[] DEFAULT '{}',
  interests TEXT[] DEFAULT '{}',
  learning_goals TEXT,
  availability VARCHAR(50) DEFAULT 'Flexible',
  experience_level VARCHAR(50) DEFAULT 'Beginner',
  github_url VARCHAR(255),
  portfolio_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  difficulty VARCHAR(50),
  industry_relevance TEXT,
  required_skills TEXT[] DEFAULT '{}',
  recommended_tech_stack TEXT[] DEFAULT '{}',
  estimated_timeline_weeks INTEGER,
  resume_value TEXT,
  similar_companies TEXT[] DEFAULT '{}',
  source VARCHAR(20) DEFAULT 'ai_recommended', -- 'ai_recommended' or 'saved'
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS project_explanations (
  id SERIAL PRIMARY KEY,
  project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE,
  problem_solved TEXT,
  why_companies_build_this TEXT,
  system_architecture TEXT,
  database_design TEXT,
  api_structure TEXT,
  milestones TEXT[] DEFAULT '{}',
  challenges TEXT[] DEFAULT '{}',
  deployment_recommendation TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS ideas (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  idea_text TEXT NOT NULL,
  overall_score INTEGER,
  feasibility_score INTEGER,
  market_demand_score INTEGER,
  resume_impact_score INTEGER,
  scalability_score INTEGER,
  innovation_score INTEGER,
  strengths TEXT[] DEFAULT '{}',
  weaknesses TEXT[] DEFAULT '{}',
  suggestions TEXT[] DEFAULT '{}',
  recommended_technologies TEXT[] DEFAULT '{}',
  target_users TEXT,
  monetization_ideas TEXT[] DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS matches (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  matched_user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  match_score INTEGER,
  shared_interests TEXT[] DEFAULT '{}',
  complementary_skills TEXT[] DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW()
);
