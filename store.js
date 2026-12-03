// État réactif minimal
const state = { theme: localStorage.getItem('theme') || 'light', user: null };
const subs = new Set();
export const get = () => state;
export function set(patch) { Object.assign(state, patch); subs.forEach(f => f(state)); }
export const subscribe = f => (subs.add(f), () => subs.delete(f));
