export function initTheme(state, saveState){
  const themeButton = document.getElementById('themeButton');
  if (state.theme === 'light') document.body.classList.add('light');
  themeButton.addEventListener('click', () => {
    document.body.classList.toggle('light');
    state.theme = document.body.classList.contains('light') ? 'light' : 'dark';
    saveState();
  });
}
