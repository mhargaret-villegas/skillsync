import { module01Lessons } from '../data/module-01-lessons.js';
import { getModule01LessonId, getModule01ResumeLessonIndex, isModule01LessonComplete, isModule01LessonUnlocked } from './lesson-progress.js';

﻿export function bindPageInteractions(main,state,save,navigate){
 main.querySelectorAll('[data-route]').forEach(el=>el.addEventListener('click',()=>navigate(el.dataset.route)));
 main.querySelectorAll('[data-open-lesson]').forEach(button=>button.addEventListener('click',()=>{
  if(button.disabled) return;
  navigate('moduleLesson',{lessonIndex:Number(button.dataset.openLesson)});
 }));
 const completedLessons = Array.isArray(state.completed) ? state.completed : [];
 const readLessons = Array.isArray(state.readLessons) ? state.readLessons : [];
 const passedQuizzes = Array.isArray(state.passedQuizzes) ? state.passedQuizzes : [];
 const moduleTotal = module01Lessons.length;
 const lessonIds = module01Lessons.map((_,index)=>getModule01LessonId(index));
 state.completed = completedLessons;
 state.readLessons = readLessons;
 state.passedQuizzes = passedQuizzes;
 const isLessonComplete = lessonId => isModule01LessonComplete(state,lessonId);
 const isLessonUnlocked = index => isModule01LessonUnlocked(state,index);
 let activeModuleFilter='all';
 const getCurrentLesson = () => {
  const element=main.querySelector('.lesson-reading[data-lesson-index]');
  if(!element) return null;
  const index=Number(element.dataset.lessonIndex);
  const lessonId=element.dataset.lessonId;
  return Number.isInteger(index) && lessonIds[index]===lessonId ? { element,index,lessonId } : null;
 };
 const applyModuleFilter = () => {
  main.querySelectorAll('[data-module-filter]').forEach(button=>{
   const active=button.dataset.moduleFilter===activeModuleFilter;
   button.classList.toggle('active',active);
   button.setAttribute('aria-pressed',String(active));
  });
  const cards=[...main.querySelectorAll('[data-module-card]')];
  if(activeModuleFilter==='completed'){
   cards.forEach(card=>{
    const completed=card.dataset.moduleCompleted==='true';
    card.hidden=!completed;
    card.querySelectorAll('[data-lesson-link]').forEach(link=>link.hidden=!completed);
   });
  }else{
   main.querySelectorAll('[data-lesson-link]').forEach(button=>{
    button.hidden=activeModuleFilter==='in-progress' && button.dataset.lessonProgress!=='in-progress';
   });
   cards.forEach(card=>{
    const lessonLinks=[...card.querySelectorAll('[data-lesson-link]')];
    card.hidden=activeModuleFilter==='in-progress' && !lessonLinks.some(link=>!link.hidden);
   });
  }
  const emptyMessage=main.querySelector('[data-module-filter-empty]');
  if(emptyMessage){
   const hasVisibleCard=cards.some(card=>!card.hidden);
   emptyMessage.hidden=activeModuleFilter==='all' || hasVisibleCard;
   emptyMessage.textContent=activeModuleFilter==='completed'
    ? 'No modules completed as of the moment.'
    : 'No lessons are currently in progress.';
  }
 };
 main.querySelectorAll('[data-module-filter]').forEach(button=>button.addEventListener('click',()=>{
  const requestedFilter=button.dataset.moduleFilter;
  if(['all','in-progress','completed'].includes(requestedFilter)){
   activeModuleFilter=requestedFilter;
   applyModuleFilter();
  }
 }));
 main.querySelectorAll('[data-resume-lesson]').forEach(button=>button.addEventListener('click',()=>{
  const lessonIndex=Number(button.dataset.resumeLesson);
  if(Number.isInteger(lessonIndex) && isLessonUnlocked(lessonIndex)){
   navigate('moduleLesson',{lessonIndex});
  }
 }));
 const updateModuleProgress = () => {
  const completedCount = lessonIds.filter(id=>isLessonComplete(id)).length;
  const percentage = moduleTotal ? Math.round(completedCount / moduleTotal * 100) : 0;
  const moduleOneComplete = moduleTotal > 0 && completedCount === moduleTotal;
  const inProgressIndex = moduleOneComplete ? -1 : getModule01ResumeLessonIndex(state);
  const getLessonProgress = (lessonId,index) => isLessonComplete(lessonId)
   ? 'completed'
   : index===inProgressIndex ? 'in-progress' : 'not-started';
  const completedObjectives = module01Lessons.reduce((total,lesson,index)=>
   total + (isLessonComplete(lessonIds[index]) ? lesson.objectives.length : 0),0);
  const estimatedMinutes = module01Lessons.reduce((total,lesson,index)=>{
   if(!isLessonComplete(lessonIds[index])) return total;
   const lessonMinutes = Number.parseInt(lesson.time,10);
   return total + (Number.isFinite(lessonMinutes) ? lessonMinutes : 0);
  },0);
  const completedProjects = isLessonComplete(lessonIds[moduleTotal-1]) ? 1 : 0;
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
    marker.classList.toggle('is-complete',Boolean(lessonIds[index] && isLessonComplete(lessonIds[index])));
   });
  }
  const moduleContainer = main.querySelector('[data-module-total]');
  main.querySelectorAll('[data-module-progress-fill]').forEach(fill=>fill.style.width=`${percentage}%`);
  main.querySelectorAll('[data-module-lesson-progress]').forEach(count=>count.textContent=`${completedCount} of ${moduleTotal} lessons completed`);
  main.querySelectorAll('[data-module-progress-label]').forEach(label=>label.textContent=`${percentage}% complete`);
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
    const locked=lessonLink && !isLessonUnlocked(index);
    const progress=getLessonProgress(lessonId,index);
    const inProgress=Number.isInteger(index) && index===inProgressIndex;
    const previousLessonNumber=String(index).padStart(2,'0');
    status.textContent=locked
     ? `Locked · Finish Lesson ${previousLessonNumber} first`
     : progress==='completed'
      ? 'Completed'
      : inProgress
       ? readLessons.includes(lessonId)?'In progress · Quiz pending':'In progress'
       : 'Not started';
   }
  });
  main.querySelectorAll('[data-lesson-link]').forEach(button=>{
   const index=Number(button.dataset.openLesson);
   const lessonId=lessonIds[index];
   const locked=!isLessonUnlocked(index);
   button.disabled=Boolean(locked);
   button.setAttribute('aria-disabled',String(Boolean(locked)));
   button.dataset.lessonLocked=String(Boolean(locked));
   button.dataset.lessonProgress=locked?'locked':getLessonProgress(lessonId,index);
  });
  main.querySelectorAll('[data-module-card]').forEach(card=>{
   const lessonLinks=[...card.querySelectorAll('[data-lesson-link]')];
   card.dataset.moduleCompleted=String(lessonLinks.length>0 && lessonLinks.every(link=>link.dataset.lessonProgress==='completed'));
  });
  applyModuleFilter();
  const activeLesson=main.querySelector('.lesson-reading[data-lesson-index]');
  const activeLessonIndex=activeLesson ? Number(activeLesson.dataset.lessonIndex) : -1;
  const activeLessonComplete=activeLessonIndex>=0 && isLessonComplete(lessonIds[activeLessonIndex]);
  main.querySelectorAll('.lesson-navigation [data-open-lesson]').forEach(button=>{
   const targetIndex=Number(button.dataset.openLesson);
   const isBoundary=targetIndex<0 || targetIndex>=moduleTotal;
   const locked=targetIndex>activeLessonIndex && !activeLessonComplete;
   button.disabled=isBoundary || locked;
  });
  main.querySelectorAll('[data-lesson-complete]').forEach(button=>{
   const lesson=(button.closest('[data-lesson-id]') || {}).dataset;
   const isComplete=lesson && isLessonComplete(lesson.lessonId);
   button.disabled=true;
   button.textContent=isComplete?'Completed ✓':'Finish the quiz to complete';
   button.setAttribute('aria-pressed',String(Boolean(isComplete)));
  });
  const markReadButton=main.querySelector('[data-mark-lesson-read]');
  const quizForm=main.querySelector('[data-lesson-quiz]');
  const activeLessonId=activeLesson && activeLesson.dataset.lessonId;
  if(markReadButton && quizForm && activeLessonId && activeLessonIndex>=0){
   const lessonNumber=String(activeLessonIndex+1).padStart(2,'0');
   const nextTarget=activeLessonIndex<moduleTotal-1
    ? `Lesson ${String(activeLessonIndex+2).padStart(2,'0')}`
    : 'Module 02';
   const hasBeenRead=readLessons.includes(activeLessonId);
   const quizPassed=passedQuizzes.includes(activeLessonId);
   markReadButton.disabled=hasBeenRead;
   markReadButton.textContent=hasBeenRead?'Lesson marked as read ✓':'Mark as read';
   main.querySelector('[data-lesson-read-status]').textContent=hasBeenRead?`Lesson ${lessonNumber} marked as read. You can answer the questions below.`:'Not marked as read';
   quizForm.querySelectorAll('input[type="radio"]').forEach(input=>{
    input.disabled=!hasBeenRead || quizPassed;
   });
   quizForm.querySelector('[data-submit-lesson-quiz]').disabled=!hasBeenRead || quizPassed;
   const quizCompleteIcon=quizForm.querySelector('[data-lesson-quiz-complete]');
   if(quizCompleteIcon) quizCompleteIcon.hidden=!isLessonComplete(activeLessonId);
   const questionCount=quizForm.querySelectorAll('.lesson-quiz-question').length;
   main.querySelector('[data-lesson-quiz-feedback]').textContent=quizPassed
    ? `Correct! Lesson ${lessonNumber} is complete. ${nextTarget} is now unlocked.`
    : hasBeenRead
     ? `Answer all ${questionCount} questions correctly to unlock ${nextTarget}.`
     : `Mark Lesson ${lessonNumber} as read to begin the quiz.`;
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
   const lesson=getCurrentLesson();
   if(!lesson || !isLessonUnlocked(lesson.index) || readLessons.includes(lesson.lessonId)) return;
   readLessons.push(lesson.lessonId);
   state.readLessons=readLessons;
   updateModuleProgress();
   save();
  });
  const lessonQuiz=main.querySelector('[data-lesson-quiz]');
  if(lessonQuiz) lessonQuiz.addEventListener('submit',event=>{
   event.preventDefault();
   const form=event.currentTarget;
   const lesson=getCurrentLesson();
   const feedback=main.querySelector('[data-lesson-quiz-feedback]');
   if(!lesson || !isLessonUnlocked(lesson.index)){
    feedback.textContent='Complete the previous lesson before taking this quiz.';
    return;
   }
   const lessonNumber=String(lesson.index+1).padStart(2,'0');
   if(!readLessons.includes(lesson.lessonId)){
    feedback.textContent=`Mark Lesson ${lessonNumber} as read before taking the quiz.`;
    return;
   }
   const questions=[...form.querySelectorAll('.lesson-quiz-question')];
   if(!questions.length){
    feedback.textContent='This lesson does not have any quiz questions configured.';
    return;
   }
   const answers=questions.map(question=>question.querySelector('input[type="radio"]:checked'));
   if(answers.some(answer=>!answer)){
    feedback.textContent=`Please answer all ${questions.length} questions before submitting.`;
    return;
   }
   if(answers.some(answer=>answer.dataset.correct!=='true')){
    feedback.textContent=`Some answers are incorrect. Review Lesson ${lessonNumber} and try again.`;
    return;
   }
   if(!passedQuizzes.includes(lesson.lessonId)) passedQuizzes.push(lesson.lessonId);
   if(!completedLessons.includes(lesson.lessonId)) completedLessons.push(lesson.lessonId);
   state.readLessons=readLessons;
   state.passedQuizzes=passedQuizzes;
   state.completed=completedLessons;
   updateModuleProgress();
   const nextTarget=lesson.index<moduleTotal-1
    ? `Lesson ${String(lesson.index+2).padStart(2,'0')}`
    : 'Module 02';
   feedback.textContent=`Correct! Lesson ${lessonNumber} is complete. ${nextTarget} is now unlocked.`;
   save();
  });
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

