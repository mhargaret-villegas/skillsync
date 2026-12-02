import { learningModules } from '../data/learning-modules.js';
import { isModule01Complete, isModule01LessonUnlocked } from './lesson-progress.js';

const searchPages = [
  ['Dashboard','dashboard'],['SkillPath','skillpath'],['Learning Modules','modules'],
  ['CodeLab','codelab'],['Bug Detective','bugs'],['Responsive Arena','arena'],
  ['BuildQuest','build'],['SkillProof','proof'],['My Projects','projects'],
  ['My Competencies','competencies'],['Career Compass','career'],['Tech Horizon','horizon'],
  ['Developer Toolkit','toolkit']
];

function isEntryLocked(entry,state){
  if(entry.kind==='lesson') return !isModule01LessonUnlocked(state,entry.lessonIndex);
  if(entry.kind==='module') return entry.moduleNumber!=='01' && !isModule01Complete(state);
  return false;
}

function getLockMessage(entry){
  if(entry.kind==='lesson'){
    const previousLesson=String(entry.lessonIndex).padStart(2,'0');
    return `Complete Lesson ${previousLesson} to unlock.`;
  }
  return 'Complete all Module 01 lessons to unlock.';
}

function getSearchEntries(){
  const curriculum=learningModules[0].curriculum;
  const pages=searchPages.map(([label,route])=>({
    kind:'page',
    label,
    route,
    searchText:label.toLowerCase()
  }));
  const modules=learningModules.map(module=>({
    kind:'module',
    label:`Module ${module.number}: ${module.title}`,
    route:'modules',
    moduleNumber:module.number,
    searchText:[module.number,module.title,module.description,module.topic,module.definition,module.analogy].join(' ').toLowerCase()
  }));
  const lessons=curriculum.map((lesson,index)=>{
    const lessonNumber=String(index+1).padStart(2,'0');
    return {
      kind:'lesson',
      label:`Lesson ${lessonNumber}: ${lesson.title}`,
      route:'moduleLesson',
      lessonIndex:index,
      searchText:`Lesson ${lessonNumber} ${JSON.stringify(lesson)}`.toLowerCase()
    };
  });
  return [...pages,...modules,...lessons];
}

export function initSearch(navigate,state){
  const modal = document.getElementById('searchModal');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');

  function openSearch(){ modal.classList.add('open'); searchInput.focus(); }
  function closeSearch(){
    modal.classList.remove('open');
    searchInput.value = '';
    searchResults.replaceChildren();
  }

  function openSearchEntry(entry){
    if(isEntryLocked(entry,state)) return;
    closeSearch();
    if(entry.kind==='lesson'){
      navigate(entry.route,{lessonIndex:entry.lessonIndex});
      return;
    }
    navigate(entry.route);
    if(entry.kind==='module'){
      const card=document.querySelector(`[data-module-number="${entry.moduleNumber}"]`);
      const disclosure=card && card.querySelector('.module-learning');
      if(disclosure) disclosure.open=true;
      if(card) card.scrollIntoView({behavior:'smooth',block:'center'});
    }
  }

  document.getElementById('searchButton').addEventListener('click', openSearch);
  document.getElementById('closeSearch').addEventListener('click', closeSearch);
  modal.addEventListener('click', event => { if (event.target === modal) closeSearch(); });
  searchInput.addEventListener('input', event => {
    const query = event.target.value.trim().toLowerCase();
    searchResults.replaceChildren();
    if(!query) return;

    const results=getSearchEntries().filter(entry=>entry.searchText.includes(query)).slice(0,15);
    if(!results.length){
      const emptyMessage=document.createElement('p');
      emptyMessage.className='search-empty';
      emptyMessage.textContent='No matching skills, modules, or lessons found.';
      searchResults.append(emptyMessage);
      return;
    }

    results.forEach(entry=>{
      const locked=isEntryLocked(entry,state);
      const button=document.createElement('button');
      button.type='button';
      button.className='search-result';
      button.disabled=locked;
      button.title=locked ? getLockMessage(entry) : entry.label;
      if(locked) button.setAttribute('aria-label',`${entry.label}. ${getLockMessage(entry)}`);
      const label=document.createElement('span');
      label.textContent=entry.label;
      const status=document.createElement('span');
      status.className='search-result-status';
      status.textContent=locked ? 'Locked' : '→';
      if(!locked) status.setAttribute('aria-hidden','true');
      button.append(label,status);
      button.addEventListener('click',()=>openSearchEntry(entry));
      searchResults.append(button);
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
