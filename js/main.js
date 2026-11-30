import { routes } from './pages/index.js';
import { state, saveState } from './state.js';
import { renderRoute } from './router.js';
import { bindPageInteractions } from './features/page-interactions.js';
import { initSearch } from './features/search.js';
import { initTheme } from './features/theme.js';

const main = document.getElementById('mainContent');

function navigate(route, params = {}){
  const activeRoute = renderRoute(route, routes, main, params);
  const activeNavigationRoute = activeRoute === 'moduleLesson' ? 'modules' : activeRoute;
  document.querySelectorAll('.sidebar [data-route]').forEach(button => {
    button.classList.toggle('active', button.dataset.route === activeNavigationRoute);
  });
  document.querySelectorAll('.nav-group').forEach(group => {
    group.open = Boolean(group.querySelector(`.nav-subitem[data-route="${activeNavigationRoute}"]`));
  });
  document.getElementById('sidebar').classList.remove('open');
  bindPageInteractions(main, state, saveState, navigate);
  window.scrollTo({top:0, behavior:'smooth'});
}

document.querySelectorAll('.sidebar [data-route]').forEach(button => {
  button.addEventListener('click', () => navigate(button.dataset.route));
});
document.getElementById('menuButton').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});
document.getElementById('sidebarBackdrop').addEventListener('click', () => {
  document.getElementById('sidebar').classList.remove('open');
});

initSearch(navigate);
initTheme(state, saveState);
saveState();
navigate('dashboard');