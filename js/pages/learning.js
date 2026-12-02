import { learningModules } from '../data/learning-modules.js';

const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[character]));

const renderCode = lines => `<pre class="lesson-code"><code>${escapeHtml(lines.join('\n'))}</code></pre>`;

const lessonId = index => `module-01-lesson-${String(index + 1).padStart(2, '0')}`;

const getQuizQuestions = lesson => {
  if (Array.isArray(lesson.quiz)) return lesson.quiz;

  const checks = Array.isArray(lesson.checks) ? lesson.checks : [];
  return checks.map((check, index) => {
    const distractors = [...new Set(checks
      .filter((_, checkIndex) => checkIndex !== index)
      .map(item => item.answer)
      .filter(answer => answer !== check.answer))].slice(0, 2);
    const baseOptions = [check.answer, ...distractors];
    const shift = index % baseOptions.length;
    const options = [...baseOptions.slice(shift), ...baseOptions.slice(0, shift)];
    return { question: check.question, options, answer: options.indexOf(check.answer) };
  });
};

const renderLessonLink = (lesson, index) => `
  <button type="button" class="module-lesson-link" data-open-lesson="${index}" data-lesson-link data-lesson-id="${lessonId(index)}">
    <span class="module-lesson-number">Lesson ${String(index + 1).padStart(2, '0')}</span>
    <span class="module-lesson-link-title">${escapeHtml(lesson.title)}</span>
    <span class="module-lesson-link-time">${escapeHtml(lesson.time)}</span>
    <span class="module-lesson-link-status" data-lesson-status data-lesson-status-id="${lessonId(index)}">Not completed</span>
  </button>`;

const renderLessonContent = (lesson, index, totalLessons) => {
  const interactiveAnalogy = lesson.simulation || lesson.analogy3d;
  const frameClass = lesson.analogy3d ? 'lesson-analogy3d-frame' : 'lesson-simulation-frame';
  const questions = getQuizQuestions(lesson);
  const lessonNumber = String(index + 1).padStart(2, '0');
  const nextLessonNumber = String(index + 2).padStart(2, '0');
  const stepTwoTitle = index < totalLessons - 1
    ? `Step 2 — Answer the questions to unlock Lesson ${nextLessonNumber}`
    : 'Step 2 — Answer the questions to complete Module 01';
  return `
  <article class="lesson-reading" data-lesson-id="${lessonId(index)}" data-lesson-index="${index}" data-module-total="${totalLessons}">
    <header class="lesson-page-heading">
      <button type="button" class="lesson-back-button" data-route="modules">← Back to Learning Modules</button>
      <p class="eyebrow">Module 01 · Lesson ${String(index + 1).padStart(2, '0')} of ${totalLessons}</p>
      <h1>${escapeHtml(lesson.title)}</h1>
      <p class="lesson-page-description">${escapeHtml(lesson.description)}</p>
      <div class="lesson-status-row">
        <span data-lesson-status>Not completed</span>
        <button type="button" class="lesson-complete-button" data-lesson-complete aria-pressed="false">Mark complete</button>
      </div>
      <div class="lesson-page-progress" data-module-progress>
        <div class="lesson-page-progress-labels">
          <span data-module-lesson-progress>0 of ${totalLessons} lessons completed</span>
          <span data-module-progress-label>0% complete</span>
        </div>
        <div class="progress-track"><div class="progress-fill" data-module-progress-fill style="width:0%"></div></div>
      </div>
    </header>
    <div class="lesson-reading-content">
      <section class="lesson-explainer">
        <h4>Story starter</h4>
        <p>${escapeHtml(lesson.story)}</p>
      </section>
      <section class="lesson-explainer lesson-definition">
        <h4>Basic Definition</h4>
        <p>${escapeHtml(lesson.definition)}</p>
      </section>
      <section class="lesson-explainer">
        <h4>Learning objectives</h4>
        <ul>${lesson.objectives.map(objective => `<li>${escapeHtml(objective)}</li>`).join('')}</ul>
      </section>
      <section class="lesson-proper">
        <h4>Lesson proper</h4>
        ${lesson.sections.map(section => `
          <section class="lesson-topic-section">
            <h5>${escapeHtml(section.title)}</h5>
            ${(section.text || []).map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('')}
            ${section.bullets ? `<ul>${section.bullets.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>` : ''}
            ${section.code ? renderCode(section.code) : ''}
          </section>`).join('')}
      </section>
      <section class="lesson-explainer lesson-analogy">
        <h4>Real-Life Analogy — ${escapeHtml(lesson.analogy.title)}</h4>
        <p>${escapeHtml(lesson.analogy.text)}</p>
        <figure class="analogy-illustration" role="img" aria-label="${escapeHtml(lesson.analogy.caption)}">
          <div class="analogy-steps">${lesson.analogy.steps.map((step, stepIndex) => `<span class="analogy-step">${escapeHtml(step)}</span>${stepIndex < lesson.analogy.steps.length - 1 ? '<span class="analogy-arrow" aria-hidden="true">→</span>' : ''}`).join('')}</div>
          <figcaption>${escapeHtml(lesson.analogy.caption)}</figcaption>
        </figure>
      </section>
      ${interactiveAnalogy ? `
        <section class="lesson-explainer lesson-simulation">
          <h4>${escapeHtml(interactiveAnalogy.title)}</h4>
          <p>${escapeHtml(interactiveAnalogy.description)}</p>
          <iframe
            class="lesson-simulation-frame ${frameClass}"
            src="${escapeHtml(interactiveAnalogy.src)}"
            title="${escapeHtml(interactiveAnalogy.title)}"
            loading="eager"
            referrerpolicy="no-referrer"
            sandbox="allow-scripts"></iframe>
        </section>` : ''}
      <section class="lesson-explainer">
        <h4>Guided Example — ${escapeHtml(lesson.guided.title)}</h4>
        <ol>${lesson.guided.instructions.map(instruction => `<li>${escapeHtml(instruction)}</li>`).join('')}</ol>
        ${lesson.guided.code ? renderCode(lesson.guided.code) : ''}
        <p><strong>Expected result:</strong> ${escapeHtml(lesson.guided.expected)}</p>
        ${lesson.guided.note ? `<p><strong>Note:</strong> ${escapeHtml(lesson.guided.note)}</p>` : ''}
      </section>
      <section class="lesson-explainer">
        <h4>Mini Activity — ${escapeHtml(lesson.activity.title)}</h4>
        <ol>${lesson.activity.instructions.map(instruction => `<li>${escapeHtml(instruction)}</li>`).join('')}</ol>
        ${lesson.activity.code ? renderCode(lesson.activity.code) : ''}
        ${lesson.activity.solution ? `<details class="lesson-solution"><summary>Show one possible correction</summary>${renderCode(lesson.activity.solution)}</details>` : ''}
        <p><strong>Expected result:</strong> ${escapeHtml(lesson.activity.expected)}</p>
        <p><strong>Hint:</strong> ${escapeHtml(lesson.activity.hint)}</p>
      </section>
      <section class="lesson-explainer lesson-summary">
        <h4>Lesson Summary</h4>
        <p>${escapeHtml(lesson.summary)}</p>
      </section>
      <section class="lesson-explainer lesson-read-step">
        <h4>Step 1 — Mark Lesson ${lessonNumber} as read</h4>
        <p>Read the lesson, then mark it as read before answering the questions.</p>
        <button type="button" class="lesson-complete-button" data-mark-lesson-read>Mark as read</button>
        <p class="lesson-read-status" data-lesson-read-status aria-live="polite">Not marked as read</p>
      </section>
      <form class="lesson-explainer lesson-quiz" data-lesson-quiz novalidate>
        <h4 class="lesson-quiz-heading">${stepTwoTitle}<span class="lesson-quiz-complete" data-lesson-quiz-complete role="img" aria-label="Quiz passed" hidden>✓</span></h4>
        <p>Answer every question correctly. You can try again if you need to review the lesson.</p>
        ${questions.map((question, questionIndex) => `
          <fieldset class="lesson-quiz-question">
            <legend>${questionIndex + 1}. ${escapeHtml(question.question)}</legend>
            ${question.options.map((option, optionIndex) => `
              <label class="lesson-quiz-option">
                <input type="radio" name="lesson-${index + 1}-question-${questionIndex}" value="${optionIndex}" data-correct="${optionIndex === question.answer}" required>
                <span>${escapeHtml(option)}</span>
              </label>`).join('')}
          </fieldset>`).join('')}
        <button type="submit" class="lesson-complete-button" data-submit-lesson-quiz>Check answers</button>
        <p class="lesson-quiz-feedback" data-lesson-quiz-feedback role="status" aria-live="polite">Mark Lesson ${lessonNumber} as read to begin the quiz.</p>
      </form>
      ${lesson.completion ? `
        <section class="lesson-explainer module-completion">
          <h4>Module Completion</h4>
          <p>${escapeHtml(lesson.completion.message)}</p>
          <h5>Skills acquired</h5>
          <ul>${lesson.completion.skills.map(skill => `<li>${escapeHtml(skill)}</li>`).join('')}</ul>
          <h5>Final mini-project requirements</h5>
          <ul>${lesson.completion.requirements.map(requirement => `<li>${escapeHtml(requirement)}</li>`).join('')}</ul>
          <h5>Completion criteria</h5>
          <ul>${lesson.completion.criteria.map(criterion => `<li>${escapeHtml(criterion)}</li>`).join('')}</ul>
          <p class="lesson-next-module">${escapeHtml(lesson.completion.next)}</p>
        </section>` : ''}
      <nav class="lesson-navigation ${index === 0 ? 'lesson-navigation--first' : ''}" aria-label="Lesson navigation">
        ${index > 0 ? `<button type="button" data-open-lesson="${index - 1}">← Previous lesson</button>` : ''}
        <button type="button" data-open-lesson="${index + 1}" ${index === totalLessons - 1 ? 'disabled' : ''}>Next lesson →</button>
      </nav>
    </div>
  </article>`;
};

export const skillpath = () => `
<div class="page-title"><div><div class="eyebrow">Competency roadmap</div><h1>SkillPath</h1><p>A practical route from web foundations to an independent frontend project.</p></div></div>
<div class="path-map glass"><div class="path-grid">
${[
['01','Web Foundations','Not started','Learn how browsers, HTML, CSS and JavaScript work together.','0%'],['02','HTML5 Structure','Not started','Build meaningful and accessible page structures.','0%'],['03','CSS3 Styling','Not started','Create consistent visual systems and polished interfaces.','0%'],['04','CSS Layout','Locked','Master Flexbox and CSS Grid layouts.','0%'],['05','Responsive Design','Locked','Adapt interfaces across mobile, tablet and desktop.','0%'],['06','JavaScript','Locked','Add variables, logic, functions and DOM interaction.','0%'],['07','Git & GitHub','Locked','Track changes and publish your work.','0%'],['08','Frontend Capstone','Locked','Combine skills in an independent portfolio project.','0%']
].map(n=>`<article class="path-node glass ${n[2].toLowerCase()}"><div class="node-top"><span class="node-number">${n[0]}</span><span class="node-status">${n[2]}</span></div><h3>${n[1]}</h3><p>${n[3]}</p><div class="progress-track"><div class="progress-fill" style="width:${n[4]}"></div></div></article>`).join('')}
</div></div>
`;

export const modules = () => `
<div class="page-title"><div><div class="eyebrow">Interactive curriculum</div><h1>Learning Modules</h1><p>Start with a clear explanation, connect it to everyday life, then practice the idea.</p></div><div class="filter-row" role="group" aria-label="Filter lessons"><button type="button" class="filter-chip active" data-module-filter="all" aria-pressed="true">All</button><button type="button" class="filter-chip" data-module-filter="in-progress" aria-pressed="false">In Progress</button><button type="button" class="filter-chip" data-module-filter="completed" aria-pressed="false">Completed</button></div></div>
<div class="module-grid">${learningModules.map(m=>`
  <article class="module-card glass" data-module-card data-module-number="${m.number}" ${m.curriculum ? `data-module-total="${m.curriculum.length}"` : ''}>
    <div class="eyebrow">Module ${m.number}</div>
    <div class="module-card-title-row">
      <h3>${m.title}</h3>
      <span class="module-lock-icon" data-module-lock-icon role="img" aria-label="Locked" title="Locked" ${m.number === '01' ? 'hidden' : ''}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="4" y="10" width="16" height="11" rx="2"></rect>
          <path d="M8 10V7a4 4 0 1 1 8 0v3"></path>
        </svg>
      </span>
    </div>
    <p>${m.description}</p>
    ${m.number === '01' ? '' : '<p class="module-lock-status" data-module-lock-status>Locked · Complete all Module 01 lessons to unlock</p>'}
    <div class="progress-track"><div class="progress-fill" ${m.curriculum ? 'data-module-progress-fill' : ''} style="width:${m.curriculum ? '0%' : m.progress}"></div></div>
    <div class="module-meta"><span ${m.curriculum ? 'data-module-lesson-progress' : ''}>${m.curriculum ? `0 of ${m.curriculum.length} lessons completed` : m.lessons}</span><span ${m.curriculum ? 'data-module-progress-label' : ''}>${m.curriculum ? '0% complete' : `${m.progress} complete`}</span></div>
    <details class="module-learning" ${m.number === '01' ? '' : 'data-module-gate'}>
      <summary>${m.curriculum ? `Explore ${m.curriculum.length} lessons` : 'Explore lesson'} <span aria-hidden="true">⌄</span></summary>
      <div class="module-learning-content">
        ${m.curriculum ? `<nav class="module-lesson-list" aria-label="Module ${m.number} lesson list">${m.curriculum.map(renderLessonLink).join('')}</nav>` : `
          <p class="lesson-topic">${m.topic}</p>
          <section class="lesson-explainer"><h4>Basic definition</h4><p>${m.definition}</p></section>
          <section class="lesson-explainer"><h4>Real-life analogy</h4><p>${m.analogy}</p></section>
          <figure class="analogy-illustration" role="img" aria-label="${m.visualLabel}">
            <div class="analogy-steps">${m.steps.map((step,index)=>`<span class="analogy-step">${step}</span>${index<m.steps.length-1?'<span class="analogy-arrow" aria-hidden="true">→</span>':''}`).join('')}</div>
            <figcaption>${m.caption}</figcaption>
          </figure>
          <button class="secondary-button lesson-practice" data-route="codelab">Practice in CodeLab →</button>`}
      </div>
    </details>
  </article>`).join('')}</div>
<p class="module-filter-empty" data-module-filter-empty hidden aria-live="polite"></p>`;

export const moduleLesson = ({ lessonIndex = 0 } = {}) => {
  const module = learningModules[0];
  const parsedIndex = Number(lessonIndex);
  const index = Math.max(0, Math.min(Number.isFinite(parsedIndex) ? Math.floor(parsedIndex) : 0, module.curriculum.length - 1));
  return `
    <div class="lesson-page">
      <div class="lesson-module-heading">
        <div class="eyebrow">Module 01: Web Development Foundations</div>
        <p>${escapeHtml(module.description)}</p>
      </div>
      ${renderLessonContent(module.curriculum[index], index, module.curriculum.length)}
    </div>`;
};

