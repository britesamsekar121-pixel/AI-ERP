// AI Advertisement & Recommendations service wrapper (template fallback + Express AI endpoint ready)

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export async function generateAdvertisementCopy(payload) {
  if (import.meta.env.VITE_USE_REAL_AI === 'true') {
    const res = await fetch(`${API_BASE_URL}/ai/advertisement`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) return res.json();
  }
  return { source: 'template', ...payload };
}
