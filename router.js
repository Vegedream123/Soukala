// Routage par #hash : chaque page exporte render(container)
const routes = {};
export const route = (path, loader) => { routes[path] = loader; };
export async function start(container) {
  const go = async () => {
    const path = location.hash.replace(/^#/, '') || '/projets';
    const loader = routes[path] || routes['/projets'];
    container.setAttribute('aria-busy', 'true');
    try { const mod = await loader(); await mod.render(container); }
    catch (e) {
      container.innerHTML = '<div class="card" role="alert"><p>Une erreur est survenue.</p><button class="btn" id="retry">Réessayer</button></div>';
      container.querySelector('#retry').onclick = go;
    }
    container.removeAttribute('aria-busy');
    document.dispatchEvent(new CustomEvent('route', { detail: path }));
  };
  addEventListener('hashchange', go); go();
}
