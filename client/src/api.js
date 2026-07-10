// This file is the ONLY place in the frontend that calls the backend.
// Every component imports functions from here instead of calling fetch()
// directly — that way, if the API changes shape, there's one file to update.

// In production, VITE_API_URL points at your deployed backend.
// In local development, it's unset, so requests go to "/api/..." and the
// Vite dev proxy (see vite.config.js) forwards them to localhost:5000.
const BASE_URL = import.meta.env.VITE_API_URL || '/api';

async function handleResponse(res) {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed with status ${res.status}`);
  }
  if (res.status === 204) return null; // no content (e.g. after delete)
  return res.json();
}

export async function generateSummary(notesText) {
  const res = await fetch(`${BASE_URL}/summaries/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ notesText }),
  });
  return handleResponse(res);
}

export async function listSummaries() {
  const res = await fetch(`${BASE_URL}/summaries`);
  return handleResponse(res);
}

export async function createSummary(data) {
  const res = await fetch(`${BASE_URL}/summaries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

export async function updateSummary(id, data) {
  const res = await fetch(`${BASE_URL}/summaries/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

export async function deleteSummary(id) {
  const res = await fetch(`${BASE_URL}/summaries/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(res);
}
