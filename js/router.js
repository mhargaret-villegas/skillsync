export function renderRoute(route, routes, main, params = {}){
  const activeRoute = routes[route] ? route : 'dashboard';
  main.innerHTML = routes[activeRoute](params);
  return activeRoute;
}
