export const projects = () => `
<div class="page-title"><div><div class="eyebrow">Portfolio workspace</div><h1>My Projects</h1><p>Build evidence of what you can do.</p></div><button class="primary-button" id="newProject" type="button">+ New Project</button></div>
<div class="project-grid" id="projectGrid">
  <article class="project-card glass"><div class="project-preview"></div><div class="eyebrow">Not started</div><h3>Personal Portfolio</h3><p>Responsive profile page using HTML, CSS and JavaScript.</p><div class="progress-track"><div class="progress-fill" style="width:0%"></div></div><button class="delete-project-button" type="button" data-delete-project="starter:personal-portfolio" data-project-name="Personal Portfolio" aria-label="Delete Personal Portfolio">Delete</button></article>
  <article class="project-card glass"><div class="project-preview" style="background:linear-gradient(135deg,#563e85,#b87bc3)"></div><div class="eyebrow">Planned</div><h3>Student Resource Hub</h3><p>Accessible collection of study links and practical resources.</p><button class="delete-project-button" type="button" data-delete-project="starter:student-resource-hub" data-project-name="Student Resource Hub" aria-label="Delete Student Resource Hub">Delete</button></article>
  <article class="project-card glass"><div class="project-preview" style="background:linear-gradient(135deg,#235a75,#62c6b4)"></div><div class="eyebrow">Future</div><h3>Responsive Event Page</h3><p>Mobile-first event page with an interactive schedule.</p><button class="delete-project-button" type="button" data-delete-project="starter:responsive-event-page" data-project-name="Responsive Event Page" aria-label="Delete Responsive Event Page">Delete</button></article>
</div>
<dialog class="project-dialog" id="newProjectDialog" aria-labelledby="newProjectTitle">
  <div class="project-dialog-header">
    <div><div class="eyebrow">Your portfolio</div><h2 id="newProjectTitle">Create your own project</h2><p>Choose an idea and add it to your workspace.</p></div>
    <button class="project-dialog-close" type="button" data-close-project-dialog aria-label="Close">×</button>
  </div>
  <form class="project-form" id="newProjectForm">
    <div class="project-form-field">
      <label for="projectName">Project name</label>
      <input id="projectName" name="projectName" type="text" maxlength="60" placeholder="e.g. Community Recipe Hub" required autofocus>
    </div>
    <div class="project-form-field">
      <label for="projectDescription">What do you want to build?</label>
      <textarea id="projectDescription" name="projectDescription" rows="4" maxlength="300" placeholder="Describe what your project will do..." required></textarea>
    </div>
    <div class="project-form-row">
      <div class="project-form-field">
        <label for="projectStatus">Starting status</label>
        <select id="projectStatus" name="projectStatus">
          <option>Not started</option>
          <option>Planned</option>
          <option>In progress</option>
        </select>
      </div>
      <div class="project-form-field">
        <label for="projectTechnologies">Tools or skills <span>(optional)</span></label>
        <input id="projectTechnologies" name="projectTechnologies" type="text" maxlength="120" placeholder="HTML, CSS, JavaScript">
      </div>
    </div>
    <div class="project-form-actions">
      <button class="secondary-button" type="button" data-cancel-project>Create later</button>
      <button class="primary-button" type="submit">Add to My Projects</button>
    </div>
  </form>
</dialog>
<dialog class="project-dialog" id="deleteProjectDialog" aria-labelledby="deleteProjectTitle">
  <div class="project-dialog-header">
    <div><div class="eyebrow">Portfolio workspace</div><h2 id="deleteProjectTitle">Delete this project?</h2><p data-delete-project-message>This project will be removed from your workspace.</p></div>
    <button class="project-dialog-close" type="button" data-close-delete-dialog aria-label="Close">×</button>
  </div>
  <div class="project-form-actions">
    <button class="secondary-button" type="button" data-cancel-delete>Keep project</button>
    <button class="primary-button delete-confirm-button" type="button" data-confirm-delete>Delete project</button>
  </div>
</dialog>`;

export const competencies = () => `
<div class="page-title"><div><div class="eyebrow">Evidence dashboard</div><h1>My Competencies</h1><p>Levels reflect completed practical evidence, not lesson views.</p></div></div><div class="competency-grid">${[['HTML5 Structure','0','0%'],['CSS3 Styling','0','0%'],['CSS Layout','0','0%'],['Responsive Design','0','0%'],['JavaScript','0','0%'],['Git & GitHub','0','0%']].map(c=>`<section class="competency-card glass"><div class="competency-top"><div><div class="eyebrow">Competency</div><h3 style="font-size14px">${c[0]}</h3></div><div class="badge-ring" style="--pct:${c[1]}%"><b>${c[1]}%</b></div></div><div class="progress-track"><div class="progress-fill" style="width:${c[2]}"></div></div><p style="font-size10px;color:var(--muted)">Evidence: practical activities and assessments</p></section>`).join('')}</div>`;

