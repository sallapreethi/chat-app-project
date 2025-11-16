const API_BASE = "http://localhost:4000";

export async function fetchSessions() {
  const res = await fetch(`${API_BASE}/api/sessions`);
  return res.json();
}

export async function newChat() {
  const res = await fetch(`${API_BASE}/api/new-chat`);
  return res.json();
}

export async function fetchSession(sessionId) {
  const res = await fetch(`${API_BASE}/api/session/${sessionId}`);
  return res.json();
}

export async function postChat(sessionId, question) {
  const res = await fetch(`${API_BASE}/api/chat/${sessionId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question })
  });
  return res.json();
}
