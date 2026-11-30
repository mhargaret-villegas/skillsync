const searchPages = [
  ['Dashboard','dashboard'],['SkillPath','skillpath'],['Learning Modules','modules'],
  ['CodeLab','codelab'],['Bug Detective','bugs'],['Responsive Arena','arena'],
  ['BuildQuest','build'],['SkillProof','proof'],['My Projects','projects'],
  ['My Competencies','competencies'],['Career Compass','career'],['Tech Horizon','horizon'],
  ['Developer Toolkit','toolkit']
];

export function initSearch(navigate){
  const modal = document.getElementById('searchModal');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');

  function openSearch(){ modal.classList.add('open'); searchInput.focus(); }
  function closeSearch(){
    modal.classList.remove('open');
    searchInput.value = '';
    searchResults.innerHTML = '';
  }

  document.getElementById('searchButton').addEventListener('click', openSearch);
  document.getElementById('closeSearch').addEventListener('click', closeSearch);
  modal.addEventListener('click', event => { if (event.target === modal) closeSearch(); });
  searchInput.addEventListener('input', event => {
    const query = event.target.value.trim().toLowerCase();
    const results = searchPages.filter(([label]) => label.toLowerCase().includes(query));
    searchResults.innerHTML = query ? results.map(([label,route]) =>
      `<button class="search-result" data-search-route="${route}">${label}<span aria-hidden="true">→</span></button>`
    ).join('') : '';
    searchResults.querySelectorAll('[data-search-route]').forEach(button => {
      button.addEventListener('click', () => { closeSearch(); navigate(button.dataset.searchRoute); });
    });
  });
  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openSearch();
    }
    if (event.key === 'Escape') closeSearch();
  });
}