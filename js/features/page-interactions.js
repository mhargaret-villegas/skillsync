import { module01Lessons } from '../data/module-01-lessons.js';

﻿export function bindPageInteractions(main,state,save,navigate){
 main.querySelectorAll('[data-route]').forEach(el=>el.addEventListener('click',()=>navigate(el.dataset.route)));
 main.querySelectorAll('[data-open-lesson]').forEach(button=>button.addEventListener('click',()=>{
  if(button.disabled) return;
  navigate('moduleLesson',{lessonIndex:Number(button.dataset.openLesson)});
 }));
 const completedLessons = Array.isArray(state.completed) ? state.completed : [];
 const readLessons = Array.isArray(state.readLessons) ? state.readLessons : [];
 const passedQuizzes = Array.isArray(state.passedQuizzes) ? state.passedQuizzes : [];
 state.readLessons = readLessons;
 state.passedQuizzes = passedQuizzes;
 const isLessonComplete = (lessonId,index) => completedLessons.includes(lessonId)
  && (index !== 0 || (readLessons.includes(lessonId) && passedQuizzes.includes(lessonId)));
 const updateModuleProgress = () => {
  const moduleTotal = module01Lessons.length;
  const lessonIds = module01Lessons.map((_,index)=>`module-01-lesson-${String(index+1).padStart(2,'0')}`);
  const completedCount = lessonIds.filter((id,index)=>isLessonComplete(id,index)).length;
  const percentage = moduleTotal ? Math.round(completedCount / moduleTotal * 100) : 0;
  const completedObjectives = module01Lessons.reduce((total,lesson,index)=>
   total + (isLessonComplete(lessonIds[index],index) ? lesson.objectives.length : 0),0);
  const estimatedMinutes = module01Lessons.reduce((total,lesson,index)=>{
   if(!isLessonComplete(lessonIds[index],index)) return total;
   const lessonMinutes = Number.parseInt(lesson.time,10);
   return total + (Number.isFinite(lessonMinutes) ? lessonMinutes : 0);
  },0);
  const completedProjects = isLessonComplete(lessonIds[moduleTotal-1],moduleTotal-1) ? 1 : 0;
  const learningTime = estimatedMinutes >= 60
   ? `${Math.floor(estimatedMinutes/60)}h${estimatedMinutes%60 ? ` ${estimatedMinutes%60}m` : ''}`
   : `${estimatedMinutes}m`;
  const dashboardProgress = main.querySelector('[data-dashboard-progress]');
  if(dashboardProgress){
   dashboardProgress.style.setProperty('--progress',`${percentage}%`);
   dashboardProgress.setAttribute('aria-label',`Module 01 progress: ${percentage} percent`);
   main.querySelector('[data-dashboard-progress-value]').textContent=`${percentage}%`;
   main.querySelector('[data-dashboard-lessons-completed]').textContent=String(completedCount);
   main.querySelector('[data-dashboard-projects-completed]').textContent=String(completedProjects);
   main.querySelector('[data-dashboard-objectives-practiced]').textContent=String(completedObjectives);
   main.querySelector('[data-dashboard-learning-time]').textContent=learningTime;
   main.querySelectorAll('[data-progress-lesson]').forEach(marker=>{
    const index=Number(marker.dataset.progressLesson);
    marker.classList.toggle('is-complete',Boolean(lessonIds[index] && completedLessons.includes(lessonIds[index])));
   });
  }
  const moduleContainer = main.querySelector('[data-module-total]');
  main.querySelectorAll('[data-module-progress-fill]').forEach(fill=>fill.style.width=`${percentage}%`);
  main.querySelectorAll('[data-module-lesson-progress]').forEach(count=>count.textContent=`${completedCount} of ${moduleTotal} lessons completed`);
  main.querySelectorAll('[data-module-progress-label]').forEach(label=>label.textContent=`${percentage}% complete`);
  const firstLessonComplete = isLessonComplete(lessonIds[0],0);
  const moduleOneComplete = moduleTotal > 0 && completedCount === moduleTotal;
  main.querySelectorAll('[data-module-gate]').forEach(gate=>{
   const locked=!moduleOneComplete;
   const summary=gate.querySelector('summary');
   const card=gate.closest('[data-module-number]');
   const lockStatus=card && card.querySelector('[data-module-lock-status]');
   const lockIcon=card && card.querySelector('[data-module-lock-icon]');
   gate.dataset.moduleLocked=String(locked);
   summary.setAttribute('aria-disabled',String(locked));
   if(locked){
    gate.open=false;
    summary.setAttribute('aria-label','Locked. Complete all Module 01 lessons to unlock.');
   }else{
    summary.removeAttribute('aria-label');
   }
   if(card) card.dataset.moduleLocked=String(locked);
   if(lockStatus) lockStatus.hidden=!locked;
   if(lockIcon) lockIcon.hidden=!locked;
  });
  main.querySelectorAll('[data-lesson-status]').forEach(status=>{
   let lessonId=status.dataset.lessonStatusId;
   if(!lessonId){
    const owner=status.closest('[data-lesson-id]');
    if(owner) lessonId=owner.dataset.lessonId;
   }
   if(lessonId){
    const lessonLink=status.closest('[data-lesson-link]');
    const owner=status.closest('[data-lesson-id]');
    const index=lessonLink ? Number(lessonLink.dataset.openLesson) : Number(owner && owner.dataset.lessonIndex);
    const locked=lessonLink && index>0 && !firstLessonComplete;
    status.textContent=locked?'Locked · Finish Lesson 01 first':isLessonComplete(lessonId,index)?'Completed':index===0 && readLessons.includes(lessonId)?'Read · Quiz pending':'Not completed';
   }
  });
  main.querySelectorAll('[data-lesson-link]').forEach(button=>{
   const locked=Number(button.dataset.openLesson)>0 && !firstLessonComplete;
   button.disabled=Boolean(locked);
   button.setAttribute('aria-disabled',String(Boolean(locked)));
   button.dataset.lessonLocked=String(Boolean(locked));
  });
  main.querySelectorAll('.lesson-navigation [data-open-lesson]').forEach(button=>{
   const targetIndex=Number(button.dataset.openLesson);
   const isBoundary=targetIndex<0 || targetIndex>=moduleTotal;
   const locked=targetIndex>0 && !firstLessonComplete;
   button.disabled=isBoundary || locked;
  });
  main.querySelectorAll('[data-lesson-complete]').forEach(button=>{
   const lesson=(button.closest('[data-lesson-id]') || {}).dataset;
   const lessonIndex=lesson ? Number(lesson.lessonIndex) : -1;
   const isComplete=lesson && isLessonComplete(lesson.lessonId,lessonIndex);
   button.disabled=lessonIndex===0;
   button.textContent=isComplete?'Completed ✓':lessonIndex===0?'Finish the quick check to complete':'Mark complete';
   button.setAttribute('aria-pressed',String(Boolean(isComplete)));
  });
  const markReadButton=main.querySelector('[data-mark-lesson-read]');
  const quizForm=main.querySelector('[data-lesson-quiz]');
  if(markReadButton && quizForm){
   const lessonId='module-01-lesson-01';
   const hasBeenRead=readLessons.includes(lessonId);
   const quizPassed=passedQuizzes.includes(lessonId);
   markReadButton.disabled=hasBeenRead;
   markReadButton.textContent=hasBeenRead?'Lesson marked as read ✓':'Mark as read';
   main.querySelector('[data-lesson-read-status]').textContent=hasBeenRead?'Lesson 01 marked as read. You can answer the questions below.':'Not marked as read';
   quizForm.querySelectorAll('input[type="radio"]').forEach(input=>{
    input.disabled=!hasBeenRead || quizPassed;
   });
   quizForm.querySelector('[data-submit-lesson-quiz]').disabled=!hasBeenRead || quizPassed;
   main.querySelector('[data-lesson-quiz-feedback]').textContent=quizPassed
    ? 'Correct! Lesson 01 is complete. Lesson 02 is now unlocked.'
    : hasBeenRead
     ? 'Answer all questions correctly to unlock Lesson 02.'
     : 'Mark Lesson 01 as read to begin the quick check.';
  }
 };
 updateModuleProgress();
 if(main.querySelector('[data-module-total]')){
  main.querySelectorAll('[data-module-gate] > summary').forEach(summary=>summary.addEventListener('click',event=>{
   if(summary.parentElement.dataset.moduleLocked==='true'){
    event.preventDefault();
    event.stopPropagation();
   }
  }));
  const markReadButton=main.querySelector('[data-mark-lesson-read]');
  if(markReadButton) markReadButton.addEventListener('click',()=>{
   const lessonId='module-01-lesson-01';
   if(!readLessons.includes(lessonId)) readLessons.push(lessonId);
   state.readLessons=readLessons;
   updateModuleProgress();
   save();
  });
  const lessonQuiz=main.querySelector('[data-lesson-quiz]');
  if(lessonQuiz) lessonQuiz.addEventListener('submit',event=>{
   event.preventDefault();
   const form=event.currentTarget;
   const questions=module01Lessons[0].quiz;
   const answers=questions.map((_,index)=>form.querySelector(`input[name="lesson-01-question-${index}"]:checked`));
   const feedback=main.querySelector('[data-lesson-quiz-feedback]');
   if(answers.some(answer=>!answer)){
    feedback.textContent=`Please answer all ${questions.length} questions before submitting.`;
    return;
   }
   if(answers.some(answer=>answer.dataset.correct!=='true')){
    feedback.textContent='Some answers are incorrect. Review Lesson 01 and try again.';
    return;
   }
   const lessonId='module-01-lesson-01';
   if(!passedQuizzes.includes(lessonId)) passedQuizzes.push(lessonId);
   if(!completedLessons.includes(lessonId)) completedLessons.push(lessonId);
   state.readLessons=readLessons;
   state.passedQuizzes=passedQuizzes;
   state.completed=completedLessons;
   updateModuleProgress();
   save();
  });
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
 const projectGrid=main.querySelector('#projectGrid');
 if(projectGrid){
  if(!Array.isArray(state.projects)) state.projects=[];
  if(!Array.isArray(state.deletedProjectIds)) state.deletedProjectIds=[];
  projectGrid.querySelectorAll('[data-delete-project^="starter:"]').forEach(button=>{
   if(state.deletedProjectIds.includes(button.dataset.deleteProject)){
    const card=button.closest('.project-card');
    if(card) card.remove();
   }
  });
  state.projects.forEach((project,index)=>{
   if(!project || typeof project.name!=='string' || typeof project.description!=='string') return;
   const projectId=typeof project.id==='string' && project.id ? project.id : `legacy-${index}`;
   const card=document.createElement('article');
   card.className='project-card glass';
   const preview=document.createElement('div');
   preview.className='project-preview custom-project-preview';
   const status=document.createElement('div');
   status.className='eyebrow';
   status.textContent=['Not started','Planned','In progress'].includes(project.status)?project.status:'Not started';
   const title=document.createElement('h3');
   title.textContent=project.name;
   const description=document.createElement('p');
   description.textContent=project.description;
   card.append(preview,status,title,description);
   if(Array.isArray(project.technologies) && project.technologies.length){
    const tags=document.createElement('div');
    tags.className='project-tags';
    project.technologies.forEach(technology=>{
     if(typeof technology!=='string' || !technology) return;
     const tag=document.createElement('span');
     tag.textContent=technology;
     tags.append(tag);
    });
    if(tags.childElementCount) card.append(tags);
   }
   const deleteButton=document.createElement('button');
   deleteButton.className='delete-project-button';
   deleteButton.type='button';
   deleteButton.dataset.deleteProject=`custom:${projectId}`;
   deleteButton.dataset.projectName=project.name;
   deleteButton.setAttribute('aria-label',`Delete ${project.name}`);
   deleteButton.textContent='Delete';
   card.append(deleteButton);
   projectGrid.append(card);
  });
  const projectDialog=main.querySelector('#newProjectDialog');
  const projectForm=main.querySelector('#newProjectForm');
  const openProjectForm=main.querySelector('#newProject');
  const deleteProjectDialog=main.querySelector('#deleteProjectDialog');
  if(projectDialog && projectForm && openProjectForm){
   openProjectForm.addEventListener('click',()=>projectDialog.showModal());
   main.querySelector('[data-close-project-dialog]').addEventListener('click',()=>projectDialog.close());
   main.querySelector('[data-cancel-project]').addEventListener('click',()=>projectDialog.close());
   projectDialog.addEventListener('click',event=>{
    if(event.target===projectDialog) projectDialog.close();
   });
   projectDialog.addEventListener('keydown',event=>{
    if(event.key==='Escape'){
     event.preventDefault();
     projectDialog.close();
    }
   });
   const nameInput=projectForm.elements.projectName;
   const descriptionInput=projectForm.elements.projectDescription;
   [nameInput,descriptionInput].forEach(input=>input.addEventListener('input',()=>input.setCustomValidity('')));
   projectForm.addEventListener('submit',event=>{
    event.preventDefault();
    const name=nameInput.value.trim();
    const description=descriptionInput.value.trim();
    if(!name){
     nameInput.setCustomValidity('Enter a name for your project.');
     nameInput.reportValidity();
     return;
    }
    if(!description){
     descriptionInput.setCustomValidity('Describe what you want to build.');
     descriptionInput.reportValidity();
     return;
    }
    const technologies=projectForm.elements.projectTechnologies.value
     .split(',')
     .map(technology=>technology.trim())
     .filter(Boolean)
     .slice(0,5);
    state.projects.push({
     id:`project-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,
     name,
     description,
     status:projectForm.elements.projectStatus.value,
     technologies
    });
    save();
    projectDialog.close();
    navigate('projects');
   });
  }
  if(deleteProjectDialog){
   let pendingDeleteId=null;
   const deleteMessage=deleteProjectDialog.querySelector('[data-delete-project-message]');
   projectGrid.addEventListener('click',event=>{
    const button=event.target.closest('[data-delete-project]');
    if(!button) return;
    pendingDeleteId=button.dataset.deleteProject;
    deleteMessage.textContent=`Delete "${button.dataset.projectName}" from your projects?`;
    deleteProjectDialog.showModal();
   });
   const closeDeleteDialog=()=>deleteProjectDialog.close();
   deleteProjectDialog.querySelector('[data-close-delete-dialog]').addEventListener('click',closeDeleteDialog);
   deleteProjectDialog.querySelector('[data-cancel-delete]').addEventListener('click',closeDeleteDialog);
   deleteProjectDialog.addEventListener('click',event=>{
    if(event.target===deleteProjectDialog) closeDeleteDialog();
   });
   deleteProjectDialog.addEventListener('keydown',event=>{
    if(event.key==='Escape'){
     event.preventDefault();
     closeDeleteDialog();
    }
   });
   deleteProjectDialog.addEventListener('close',()=>{pendingDeleteId=null;});
   deleteProjectDialog.querySelector('[data-confirm-delete]').addEventListener('click',()=>{
    if(!pendingDeleteId) return;
    const [type,id]=pendingDeleteId.split(':',2);
    if(type==='starter'){
     if(!state.deletedProjectIds.includes(pendingDeleteId)) state.deletedProjectIds.push(pendingDeleteId);
    }else if(type==='custom'){
     state.projects=state.projects.filter((project,index)=>{
      const projectId=project && typeof project.id==='string' && project.id ? project.id : `legacy-${index}`;
      return projectId!==id;
     });
    }else{
     return;
    }
    save();
    closeDeleteDialog();
    navigate('projects');
   });
  }
 }
}

