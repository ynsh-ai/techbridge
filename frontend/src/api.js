// Every call from React to our Express backend goes through this file.
// If you deploy the backend somewhere later, you only need to change this one URL.
const API_BASE = "http://localhost:5000/api";

async function handleResponse(res) {
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Something went wrong.");
  return data;
}

export async function createProfile(profile) {
  const res = await fetch(`${API_BASE}/profiles`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(profile),
  });
  return handleResponse(res);
}

export async function getAllProfiles() {
  const res = await fetch(`${API_BASE}/profiles`);
  return handleResponse(res);
}

export async function recommendProjects(payload) {
  const res = await fetch(`${API_BASE}/recommend-projects`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

export async function explainProject(payload) {
  const res = await fetch(`${API_BASE}/explain-project`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

export async function evaluateIdea(payload) {
  const res = await fetch(`${API_BASE}/evaluate-idea`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

export async function getMatches(userId) {
  const res = await fetch(`${API_BASE}/match/${userId}`);
  return handleResponse(res);
}
