import { learningModules } from '../data/learning-modules.js';

const searchPages = [
  ['Dashboard','dashboard'],['SkillPath','skillpath'],['Learning Modules','modules'],
  ['CodeLab','codelab'],['Bug Detective','bugs'],['Responsive Arena','arena'],
  ['BuildQuest','build'],['SkillProof','proof'],['My Projects','projects'],
  ['My Competencies','competencies'],['Career Compass','career'],['Tech Horizon','horizon'],
  ['Developer Toolkit','toolkit']
];

function isLessonComplete(state,index){
  const lessonId=`module-01-lesson-${String(index+1).padStart(2,'0')}`;
  const completed=Array.isArray(state.completed) ? state.completed : [];
  if(!completed.includes(lessonId)) return false;
  if(index!==0) return true;
  const readLessons=Array.isArray(state.readLessons) ? state.readLessons : [];
  const passedQuizzes=Array.isArray(state.passedQuizzes) ? state.passedQuizzes : [];
  return readLessons.includes(lessonId) && passedQuizzes.includes(lessonId);
}

function getSearchEntries(state){
  const curriculum=learningModules[0].curriculum;
  const firstLessonComplete=isLessonComplete(state,0);
  const moduleOneComplete=curriculum.every((_,index)=>isLessonComplete(state,index));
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
    locked:module.number!=='01' && !moduleOneComplete,
    lockMessage:'Complete all Module 01 lessons to unlock.',
    searchText:[module.number,module.title,module.description,module.topic,module.definition,module.analogy].join(' ').toLowerCase()
  }));
  const lessons=curriculum.map((lesson,index)=>{
    const lessonNumber=String(index+1).padStart(2,'0');
    return {
      kind:'lesson',
      label:`Lesson ${lessonNumber}: ${lesson.title}`,
      route:'moduleLesson',
      lessonIndex:index,
      locked:index>0 && !firstLessonComplete,
      lockMessage:'Complete Lesson 01 to unlock.',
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

    const results=getSearchEntries(state).filter(entry=>entry.searchText.includes(query)).slice(0,15);
    if(!results.length){
      const emptyMessage=document.createElement('p');
      emptyMessage.className='search-empty';
      emptyMessage.textContent='No matching skills, modules, or lessons found.';
      searchResults.append(emptyMessage);
      return;
    }

    results.forEach(entry=>{
      const button=document.createElement('button');
      button.type='button';
      button.className='search-result';
      button.disabled=Boolean(entry.locked);
      button.title=entry.locked ? entry.lockMessage : entry.label;
      if(entry.locked) button.setAttribute('aria-label',`${entry.label}. ${entry.lockMessage}`);
      const label=document.createElement('span');
      label.textContent=entry.label;
      const status=document.createElement('span');
      status.className='search-result-status';
      status.textContent=entry.locked ? 'Locked' : '→';
      if(!entry.locked) status.setAttribute('aria-hidden','true');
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
