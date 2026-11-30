import { learningModules } from '../data/learning-modules.js';

export const skillpath = () => `
<div class="page-title"><div><div class="eyebrow">Competency roadmap</div><h1>SkillPath</h1><p>A practical route from web foundations to an independent frontend project.</p></div></div>
<div class="path-map glass"><div class="path-grid">
${[
['01','Web Foundations','Available','Learn how browsers, HTML, CSS and JavaScript work together.','48%'],['02','HTML5 Structure','Current','Build meaningful and accessible page structures.','68%'],['03','CSS3 Styling','Available','Create consistent visual systems and polished interfaces.','20%'],['04','CSS Layout','Locked','Master Flexbox and CSS Grid layouts.','0%'],['05','Responsive Design','Locked','Adapt interfaces across mobile, tablet and desktop.','0%'],['06','JavaScript','Locked','Add variables, logic, functions and DOM interaction.','0%'],['07','Git & GitHub','Locked','Track changes and publish your work.','0%'],['08','Frontend Capstone','Locked','Combine skills in an independent portfolio project.','0%']
].map(n=>`<article class="path-node glass ${n[2].toLowerCase()}"><div class="node-top"><span class="node-number">${n[0]}</span><span class="node-status">${n[2]}</span></div><h3>${n[1]}</h3><p>${n[3]}</p><div class="progress-track"><div class="progress-fill" style="width:${n[4]}"></div></div></article>`).join('')}
</div></div>`;

export const modules = () => `
<div class="page-title"><div><div class="eyebrow">Interactive curriculum</div><h1>Learning Modules</h1><p>Start with a clear explanation, connect it to everyday life, then practice the idea.</p></div><div class="filter-row"><button class="filter-chip active">All</button><button class="filter-chip">In Progress</button><button class="filter-chip">Completed</button></div></div>
<div class="module-grid">${learningModules.map(m=>`
  <article class="module-card glass">
    <div class="eyebrow">Module ${m.number}</div>
    <h3>${m.title}</h3>
    <p>${m.description}</p>
    <div class="progress-track"><div class="progress-fill" style="width:${m.progress}"></div></div>
    <div class="module-meta"><span>${m.lessons}</span><span>${m.progress} complete</span></div>
    <details class="module-learning">
      <summary>Explore lesson <span aria-hidden="true">⌄</span></summary>
      <div class="module-learning-content">
        <p class="lesson-topic">${m.topic}</p>
        <section class="lesson-explainer"><h4>Basic definition</h4><p>${m.definition}</p></section>
        <section class="lesson-explainer"><h4>Real-life analogy</h4><p>${m.analogy}</p></section>
        <figure class="analogy-illustration" role="img" aria-label="${m.visualLabel}">
          <div class="analogy-steps">${m.steps.map((step,index)=>`<span class="analogy-step">${step}</span>${index<m.steps.length-1?'<span class="analogy-arrow" aria-hidden="true">→</span>':''}`).join('')}</div>
          <figcaption>${m.caption}</figcaption>
        </figure>
        <button class="secondary-button lesson-practice" data-route="codelab">Practice in CodeLab →</button>
      </div>
    </details>
  </article>`).join('')}</div>`;

