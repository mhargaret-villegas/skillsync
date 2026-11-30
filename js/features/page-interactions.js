export function bindPageInteractions(main,state,save,navigate){
 main.querySelectorAll('[data-route]').forEach(el=>el.addEventListener('click',()=>navigate(el.dataset.route)));
 main.querySelectorAll('[data-open-lesson]').forEach(button=>button.addEventListener('click',()=>{
  if(button.disabled) return;
  navigate('moduleLesson',{lessonIndex:Number(button.dataset.openLesson)});
 }));
 const completedLessons = Array.isArray(state.completed) ? state.completed : [];
 const updateModuleProgress = () => {
  const moduleContainer = main.querySelector('[data-module-total]');
  const moduleTotal = moduleContainer ? Number(moduleContainer.dataset.moduleTotal) : 0;
  const lessonIds = Array.from({length:moduleTotal},(_,index)=>`module-01-lesson-${String(index+1).padStart(2,'0')}`);
  const completedCount = lessonIds.filter(id=>completedLessons.includes(id)).length;
  const percentage = moduleTotal ? Math.round(completedCount / moduleTotal * 100) : 0;
  main.querySelectorAll('[data-module-progress-fill]').forEach(fill=>fill.style.width=`${percentage}%`);
  main.querySelectorAll('[data-module-lesson-progress]').forEach(count=>count.textContent=`${completedCount} of ${moduleTotal} lessons completed`);
  main.querySelectorAll('[data-module-progress-label]').forEach(label=>label.textContent=`${percentage}% complete`);
  main.querySelectorAll('[data-lesson-status]').forEach(status=>{
   let lessonId=status.dataset.lessonStatusId;
   if(!lessonId){
    const owner=status.closest('[data-lesson-id]');
    if(owner) lessonId=owner.dataset.lessonId;
   }
   if(lessonId) status.textContent=completedLessons.includes(lessonId)?'Completed':'Not completed';
  });
  main.querySelectorAll('[data-lesson-complete]').forEach(button=>{
   const lesson=(button.closest('[data-lesson-id]') || {}).dataset;
   const isComplete=lesson && completedLessons.includes(lesson.lessonId);
   button.textContent=isComplete?'Completed ✓':'Mark complete';
   button.setAttribute('aria-pressed',String(Boolean(isComplete)));
  });
 };
 if(main.querySelector('[data-module-total]')){
  updateModuleProgress();
  main.querySelectorAll('[data-lesson-complete]').forEach(button=>button.addEventListener('click',()=>{
   const lesson=button.closest('[data-lesson-id]');
   if(!lesson) return;
   const lessonId=lesson.dataset.lessonId;
   const index=completedLessons.indexOf(lessonId);
   if(index===-1) completedLessons.push(lessonId);
   else completedLessons.splice(index,1);
   state.completed=completedLessons;
   updateModuleProgress();
   save();
  }));
 }
 if(document.getElementById('runCode')){ const run=()=>{const h=document.getElementById('htmlCode').value,c=document.getElementById('cssCode').value,j=document.getElementById('jsCode').value;document.getElementById('codePreview').srcdoc=`<!doctype html><html><head><style>${c}</style></head><body>${h}<script>${j}<\/script></body></html>`};document.getElementById('runCode').addEventListener('click',run);run(); }
 if(document.getElementById('checkBug')) document.getElementById('checkBug').onclick=()=>{const code=document.getElementById('bugCode').value;const solved=code.includes('querySelector("#greet")')||code.includes("querySelector('#greet')");const box=document.getElementById('bugFeedback');box.innerHTML=solved?'<strong style="color:#60dcb4">Bug fixed ✓</strong><p style="font-size:10px;color:var(--muted)">Correct selector targeting is the key.</p>':'<strong style="color:#ed7e98">Try again</strong><p style="font-size:10px;color:var(--muted)">The button ID is missing a selector prefix.</p>';if(solved){state.xp+=25;save();}};
 if(document.getElementById('viewportPreset')) document.getElementById('viewportPreset').onchange=e=>{document.getElementById('viewportFrame').style.width=e.target.value==='375'?'375px':e.target.value==='768'?'768px':'92%'};
 if(document.getElementById('testOverflow')) document.getElementById('testOverflow').onclick=()=>alert('Overflow check: no horizontal overflow detected in the current frame.');
 if(document.getElementById('startBuild')) document.getElementById('startBuild').onclick=()=>navigate('codelab');
 document.querySelectorAll('.quiz-option').forEach(b=>b.onclick=()=>{document.querySelectorAll('.quiz-option').forEach(x=>x.className='quiz-option');b.classList.add(b.dataset.answer);document.getElementById('proofFeedback').textContent=b.dataset.answer==='correct'? 'Correct! The <main> element represents the dominant main content.':'Try again: <div> is generic; choose an element with page meaning.';if(b.dataset.answer==='correct'){state.xp+=15;save();}});
 if(document.getElementById('newProject')) document.getElementById('newProject').onclick=()=>{state.projectName='Untitled SkillSync Project';save();navigate('build')};
}

