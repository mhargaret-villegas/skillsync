const appState = JSON.parse(localStorage.getItem('skillsyncState') || '{}');
export const state = Object.assign({xp:340,completed:[],projectName:'Personal Portfolio',theme:'dark'}, appState);

export function saveState(){
  localStorage.setItem('skillsyncState', JSON.stringify(state));
  const xpValue = document.getElementById('xpValue');
  if (xpValue) xpValue.textContent = state.xp;
}
