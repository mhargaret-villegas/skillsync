import { careerRoles } from '../data/career-roles.js';

export const career = () => `
<div class="page-title"><div><div class="eyebrow">Career exploration</div><h1>Career Compass</h1><p>Explore realistic entry-level and related pathways, then build evidence with practical projects. Roles and requirements vary by employer.</p></div></div>
<div class="career-grid">${careerRoles.map(role=>`
  <article class="career-card glass">
    <div class="eyebrow">${role.level}</div>
    <h3>${role.title}</h3>
    <section class="career-info"><h4>Quick job definition</h4><p>${role.definition}</p></section>
    <section class="career-info"><h4>Core skills needed</h4><ul>${role.skills.map(skill=>`<li>${skill}</li>`).join('')}</ul></section>
    <section class="career-info"><h4>Portfolio / resume project ideas</h4><ul>${role.projects.map(project=>`<li>${project}</li>`).join('')}</ul></section>
  </article>`).join('')}</div>`;

