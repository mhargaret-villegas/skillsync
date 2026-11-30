export function renderRoute(route, routes, main){
  const activeRoute = routes[route] ? route : 'dashboard';
  main.innerHTML = routes[activeRoute]();
  return activeRoute;
}
