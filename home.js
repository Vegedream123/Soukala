import { esc } from '../core/security.js';
import { fmt } from '../core/config.js';
const DEMO = [
  { id: 1, titre: 'Champs de manioc – Kara', secteur: 'Agriculture', objectif: 5000000, collecte: 3200000, ticket: 10000, rendement: 14 },
  { id: 2, titre: 'Kiosques solaires – Bobo-Dioulasso', secteur: 'Énergie', objectif: 8000000, collecte: 6100000, ticket: 25000, rendement: 12 }
];
export async function render(el) {
  el.innerHTML = '<h1>Projets</h1><div class="skeleton"></div><div class="skeleton"></div>';
  const list = DEMO; // à remplacer par api.js (Supabase) une fois configuré
  if (!list.length) { el.innerHTML = '<h1>Projets</h1><p>Aucun projet pour le moment.</p>'; return; }
  el.innerHTML = '<h1>Projets</h1>' + list.map(p => {
    const pct = Math.min(100, Math.floor(p.collecte * 100 / p.objectif));
    return `<article class="card"><h2>${esc(p.titre)}</h2><p>${esc(p.secteur)} · dès ${fmt(p.ticket)} · rendement cible ${p.rendement} %</p>
    <div class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>
    <p>${pct} % de ${fmt(p.objectif)} collectés</p></article>`;
  }).join('');
}
