const API_BASE_URL = 'https://script.google.com/macros/s/AKfycbwHFYAd0J2835Hetfz-Fc6PqmrUzAb2FpwhIePFJ-KPRwZpIJ8zzLzUqUUuEQ6o6mBP/exec';

export async function apiGet(op, params = {}) {
  const qs = new URLSearchParams({ op, ...params });
  const res = await fetch(`${API_BASE_URL}?${qs.toString()}`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function apiPost(op, payload = {}) {
  const res = await fetch(API_BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ op, ...payload })
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}
