// Échappement HTML, validation et rate-limit client
const MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => MAP[c]);
export const isPhone = p => /^\+\d{8,15}$/.test(String(p).replace(/[\s.-]/g, ''));
export const parseAmount = (v, min = 1) => {
  const s = String(v).trim();
  if (!/^\d{1,12}$/.test(s)) return null;
  const n = Number(s);
  return Number.isSafeInteger(n) && n >= min ? n : null;
};
const hits = new Map();
export function rateLimit(key, max = 5, windowMs = 60000) {
  const now = Date.now(), arr = (hits.get(key) || []).filter(t => now - t < windowMs);
  if (arr.length >= max) { hits.set(key, arr); return false; }
  arr.push(now); hits.set(key, arr); return true;
}
