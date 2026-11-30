export function applyTheme(theme){
  const lightMode = theme === 'light';
  document.body.classList.toggle('light', lightMode);
  document.documentElement.classList.toggle('light', lightMode);
}

export function initTheme(state, saveState){
  const themeButton = document.getElementById('themeButton');
  applyTheme(state.theme);
  themeButton.addEventListener('click', () => {
    const lightMode = document.body.classList.toggle('light');
    document.documentElement.classList.toggle('light', lightMode);
    state.theme = lightMode ? 'light' : 'dark';
    saveState();
  });
}
