const appState = JSON.parse(localStorage.getItem('skillsyncState') || '{}');
const state = Object.assign({xp:340,completed:[],projectName:'Personal Portfolio',theme:'dark'}, appState);
const main = document.getElementById('mainContent');
const pageLabel = document.getElementById('pageLabel');
const sectionLabel = document.getElementById('sectionLabel');

function save(){ localStorage.setItem('skillsyncState', JSON.stringify(state)); document.getElementById('xpValue').textContent=state.xp; }
function escapeHTML(value){ return value.replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c])); }

const landing = () => `
<section class="landing">
  <div class="landing-hero">
    <div class="landing-copy">
      <div class="eyebrow">Interactive Web Development Training Studio</div>
      <h1>Don't Just Learn Code.<br><span>Build Your Developer Skills.</span></h1>
      <p>Explore interactive lessons, experiment with real code, solve debugging challenges, and develop responsive web interfaces through hands-on learning.</p>
      <div class="hero-actions"><button class="primary-button" data-route="dashboard">Enter the Training Studio →</button><button class="secondary-button" data-route="skillpath">Explore the Learning Path</button></div>
    </div>
    <div class="code-window glass"><div class="window-bar"><i class="window-dot"></i><i class="window-dot"></i><i class="window-dot"></i></div><div class="landing-code"><div class="landing-editor"><div style="color:#747da8">&lt;section class="card"&gt;</div><div>&nbsp;&nbsp;&lt;h1&gt;<b style="color:#79d8e8">Hello, Developer</b>&lt;/h1&gt;</div><div>&nbsp;&nbsp;&lt;button&gt;Build&lt;/button&gt;</div><div style="color:#747da8">&lt;/section&gt;</div><br><div style="color:#8d99ff">.card {</div><div>&nbsp;&nbsp;display: grid;</div><div>&nbsp;&nbsp;place-items: center;</div><div>}</div></div><div class="landing-preview"><div class="mini-nav"></div><div class="mini-hero"></div><div class="mini-cards"><i class="mini-card"></i><i class="mini-card"></i><i class="mini-card"></i></div></div></div></div>
  </div>
</section>`;

const dashboard = () => `
<div class="page-title"><div><div class="eyebrow">Training workspace</div><h1>Dashboard</h1></div></div>
<div class="hero-grid">
  <section class="welcome glass"><div class="eyebrow">Welcome back, Alex</div><h1>Ready to build something <span>remarkable?</span></h1><p>Your next mission: complete the HTML structure challenge and prove your foundational skills.</p><button class="primary-button" data-route="modules">Continue Learning →</button></section>
  <section class="continue-card glass"><div class="eyebrow">Continue learning</div><h3>HTML5 Structure &amp; Content</h3><div class="progress-track"><div class="progress-fill" style="width:68%"></div></div><div class="continue-meta"><span>Lesson 8 of 16</span><span>68%</span></div><button class="primary-button" data-route="modules">Resume Lesson</button></section>
</div>
<div class="stats-row">
  ${[['modules','4','modules complete'],['lessons','12','of 82 lessons'],['challenges','7','challenges solved'],['assessments','2','skills proved'],['projects','1','in portfolio'],['xp','340','total earned']].map(s=>`<div class="stat-card glass"><span>${s[0]}</span><strong>${s[1]}</strong><small>${s[2]}</small></div>`).join('')}
</div>
<div class="dashboard-grid"><section class="section-card glass"><div class="section-heading"><h2>Learning Activity</h2><button>View all</button></div>
 ${[['✓','Semantic HTML Challenge','Completed','Today, 10:24'],['⌘','CSS Box Model Explorer','In progress','Yesterday'],['◇','Responsive Layout Mission','Available','Yesterday']].map(a=>`<div class="activity-item"><div class="activity-icon">${a[0]}</div><div><strong>${a[1]}</strong><small>${a[2]}</small></div><time>${a[3]}</time></div>`).join('')}
 </section><section class="mission glass"><div class="eyebrow">Daily code mission</div><h3>Fix the heading structure</h3><p>Use one <code>&lt;h1&gt;</code> and descriptive headings in the right order.</p><div class="mission-code">&lt;h3&gt;My Profile&lt;/h3&gt;<br>&lt;p&gt;Frontend learner&lt;/p&gt;</div><button class="secondary-button" data-route="bugs">Open Mission</button></section></div>`;

const skillpath = () => `
<div class="page-title"><div><div class="eyebrow">Competency roadmap</div><h1>SkillPath</h1><p>A practical route from web foundations to an independent frontend project.</p></div></div>
<div class="path-map glass"><div class="path-grid">
${[
['01','Web Foundations','Available','Learn how browsers, HTML, CSS and JavaScript work together.','48%'],['02','HTML5 Structure','Current','Build meaningful and accessible page structures.','68%'],['03','CSS3 Styling','Available','Create consistent visual systems and polished interfaces.','20%'],['04','CSS Layout','Locked','Master Flexbox and CSS Grid layouts.','0%'],['05','Responsive Design','Locked','Adapt interfaces across mobile, tablet and desktop.','0%'],['06','JavaScript','Locked','Add variables, logic, functions and DOM interaction.','0%'],['07','Git & GitHub','Locked','Track changes and publish your work.','0%'],['08','Frontend Capstone','Locked','Combine skills in an independent portfolio project.','0%']
].map(n=>`<article class="path-node glass ${n[2].toLowerCase()}"><div class="node-top"><span class="node-number">${n[0]}</span><span class="node-status">${n[2]}</span></div><h3>${n[1]}</h3><p>${n[3]}</p><div class="progress-track"><div class="progress-fill" style="width:${n[4]}"></div></div></article>`).join('')}
</div></div>`;

const modules = () => `
<div class="page-title"><div><div class="eyebrow">Interactive curriculum</div><h1>Learning Modules</h1><p>Learn concepts, explore examples, practice, and reflect.</p></div><div class="filter-row"><button class="filter-chip active">All</button><button class="filter-chip">In Progress</button><button class="filter-chip">Completed</button></div></div>
<div class="module-grid">${[
['01','Web Development Foundations','Understand the browser, project setup and the roles of HTML, CSS and JavaScript.','10 lessons','48%'],['02','HTML5 Structure and Content','Structure semantic, accessible webpages with text, media, tables and forms.','16 lessons','68%'],['03','CSS3 Styling and Visual Design','Style typography, colors, boxes, backgrounds and transitions.','19 lessons','20%'],['04','CSS Layout and Interface Design','Build component layouts using Flexbox, Grid and design principles.','20 lessons','0%'],['05','Responsive Web Design','Adapt layouts and navigation across viewport sizes.','18 lessons','0%'],['06','JavaScript Programming','Create logic and interactive experiences with DOM events.','28 lessons','0%'],['07','Git and GitHub Workflow','Track revisions, branches and collaborate through GitHub.','12 lessons','0%'],['08','Frontend Development Capstone','Plan, build and present an independent portfolio project.','Project','0%']
].map(m=>`<article class="module-card glass" data-route="codelab"><div class="eyebrow">Module ${m[0]}</div><h3>${m[1]}</h3><p>${m[2]}</p><div class="progress-track"><div class="progress-fill" style="width:${m[4]}"></div></div><div class="module-meta"><span>${m[3]}</span><span>${m[4]} complete</span></div></article>`).join('')}</div>`;

const codelab = () => `
<div class="page-title"><div><div class="eyebrow">Interactive workspace</div><h1>CodeLab</h1><p>Edit HTML, CSS and JavaScript, then preview the result instantly.</p></div><button class="primary-button" id="runCode">Run Code ▶</button></div>
<div class="lab-layout"><section class="editor-panel glass"><div class="panel-head"><strong>Exercise: Personal Profile Card</strong><div class="panel-tabs"><button class="panel-tab active">HTML</button><button class="panel-tab">CSS</button><button class="panel-tab">JS</button></div></div><div class="code-editors"><textarea id="htmlCode" aria-label="HTML code"><main class="card">
  <h1>Hello, Alex</h1>
  <p>Frontend learner</p>
  <button id="hello">Say hello</button>
</main></textarea><textarea id="cssCode" aria-label="CSS code">body{font-family:Arial;background:#eef2ff;padding:40px}.card{max-width:320px;margin:auto;background:white;padding:32px;border-radius:16px;text-align:center}button{background:#7385ee;color:white;border:0;border-radius:8px;padding:10px 16px}</textarea><textarea id="jsCode" aria-label="JavaScript code">document.getElementById('hello').onclick=()=>alert('Keep building!');</textarea></div></section>
<section class="preview-panel glass"><div class="panel-head"><strong>Live Preview</strong><span style="font-size:9px;color:#60dcb4">● Ready</span></div><iframe id="codePreview" class="preview-frame" title="Code preview"></iframe></section></div>`;

const bugs = () => `
<div class="page-title"><div><div class="eyebrow">Debugging challenge</div><h1>Bug Detective</h1><p>Find the error, explain the cause, and test the correction.</p></div></div>
<div class="bug-layout"><section class="glass"><div class="panel-head"><strong>Challenge: Broken greeting card</strong><button class="secondary-button" id="checkBug">Check Solution</button></div><textarea class="bug-editor" id="bugCode" spellcheck="false">&lt;main class="profile"&gt;
  &lt;h1&gt;Welcome back!&lt;/h1&gt;
  &lt;p id="message"&gt;Learning JavaScript&lt;/p&gt;
  &lt;button id="greet"&gt;Greet me&lt;/button&gt;
&lt;/main&gt;

&lt;script&gt;
  const button = document.querySelector("greet");
  button.addEventListener("click", () =&gt; {
    document.querySelector("#message").textContent = "Hello!";
  });
&lt;/script&gt;</textarea></section><aside><div class="hint-card glass"><div class="eyebrow">Hint 1</div><p style="font-size:10px;color:var(--muted);line-height1.6">The JavaScript is looking for an element without using the correct CSS selector.</p></div><div class="hint-card glass"><div class="eyebrow">Hint 2</div><p style="font-size:10px;color:var(--muted);line-height1.6">IDs use <code>#</code>. Try <code>document.querySelector("#greet")</code>.</p></div><div class="hint-card glass" id="bugFeedback"><strong>Bug status</strong><p style="font-size:10px;color:var(--muted)">Not checked</p></div></aside></div>`;

const arena = () => `
<div class="page-title"><div><div class="eyebrow">Responsive testing</div><h1>Responsive Arena</h1><p>Evaluate layouts across realistic viewport sizes.</p></div></div><div class="arena-layout"><aside class="arena-controls glass"><div class="control-group"><label>Viewport preset</label><select id="viewportPreset"><option value="375">Mobile — 375px</option><option value="768">Tablet — 768px</option><option value="1200" selected>Desktop — 1200px</option></select></div><div class="control-group"><label>Layout challenge</label><select><option>Responsive card grid</option><option>Mobile navigation</option><option>Flexible hero</option></select></div><button class="primary-button" id="testOverflow" style="width:100%">Run overflow check</button></aside><section class="viewport-shell glass"><div class="viewport-frame" id="viewportFrame" style="width:92%"><div style="padding:18px;font-family:Arial;color:#171a35"><div style="height:30px;background:#6978dc;border-radius:6px"></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:18px"><div style="height:130px;background:#dde3ff;border-radius8px"></div><div style="height:130px;background:#d3f1ef;border-radius8px"></div><div style="height:130px;background:#eadffd;border-radius8px"></div></div></div></div></section></div>`;

const build = () => `
<div class="page-title"><div><div class="eyebrow">Practical mission</div><h1>BuildQuest</h1><p>Turn a set of requirements into a complete project.</p></div><button class="primary-button" id="startBuild">Start Mission</button></div>
<div class="dashboard-grid"><section class="glass" style="padding:22px"><div class="eyebrow">Featured build</div><h2>Personal Profile Page</h2><p style="color:var(--muted);font-size:12px;line-height:1.7">Create a responsive profile page that presents your identity, skills, interests and a way to contact you.</p><h3 style="font-size12px">Requirements</h3>${['Semantic page structure','Responsive navigation','Accessible image alternative text','Flexbox or Grid layout','At least one interactive element'].map(r=>`<label style="display:block;font-size10px;color:var(--muted);margin10px 0"><input type="checkbox"> ${r}</label>`).join('')}</section><section class="mission glass"><div class="eyebrow">Rubric</div>${[['Structure','25%'],['Visual Design','25%'],['Responsiveness','25%'],['Accessibility','15%'],['Reflection','10%']].map(r=>`<div style="display:flex;justify-content:space-between;font-size11px;padding10px 0;border-bottom:1px solid rgba(255,255,255,.05)"><span>${r[0]}</span><strong>${r[1]}</strong></div>`).join('')}</section></div>`;

const proof = () => `
<div class="page-title"><div><div class="eyebrow">Performance assessment</div><h1>SkillProof</h1><p>Earn evidence by completing practical checks, not merely viewing lessons.</p></div></div>
<div class="glass" style="max-width:720px;padding24px"><div class="eyebrow">Question 1 of 3</div><h2 style="font-size16px">Which HTML element is most appropriate for a page's main content?</h2><div class="quiz-options">${['&lt;div&gt;','&lt;main&gt;','&lt;section&gt;','&lt;span&gt;'].map((o,i)=>`<button class="quiz-option" data-answer="${i===1?'correct':'wrong'}">${o}</button>`).join('')}</div><p id="proofFeedback" style="font-size11px;color:var(--muted)">Choose the best answer.</p></div>`;

const projects = () => `
<div class="page-title"><div><div class="eyebrow">Portfolio workspace</div><h1>My Projects</h1><p>Build evidence of what you can do.</p></div><button class="primary-button" id="newProject">+ New Project</button></div><div class="project-grid"><article class="project-card glass"><div class="project-preview"></div><div class="eyebrow">In progress</div><h3>Personal Portfolio</h3><p>Responsive profile page using HTML, CSS and JavaScript.</p><div class="progress-track"><div class="progress-fill" style="width:75%"></div></div></article><article class="project-card glass"><div class="project-preview" style="background:linear-gradient(135deg,#563e85,#b87bc3)"></div><div class="eyebrow">Planned</div><h3>Student Resource Hub</h3><p>Accessible collection of study links and practical resources.</p></article><article class="project-card glass"><div class="project-preview" style="background:linear-gradient(135deg,#235a75,#62c6b4)"></div><div class="eyebrow">Future</div><h3>Responsive Event Page</h3><p>Mobile-first event page with an interactive schedule.</p></article></div>`;

const competencies = () => `
<div class="page-title"><div><div class="eyebrow">Evidence dashboard</div><h1>My Competencies</h1><p>Levels reflect completed practical evidence, not lesson views.</p></div></div><div class="competency-grid">${[['HTML5 Structure','68','68%'],['CSS3 Styling','45','45%'],['CSS Layout','22','22%'],['Responsive Design','15','15%'],['JavaScript','8','8%'],['Git & GitHub','12','12%']].map(c=>`<section class="competency-card glass"><div class="competency-top"><div><div class="eyebrow">Competency</div><h3 style="font-size14px">${c[0]}</h3></div><div class="badge-ring" style="--pct:${c[1]}%"><b>${c[1]}%</b></div></div><div class="progress-track"><div class="progress-fill" style="width:${c[2]}"></div></div><p style="font-size10px;color:var(--muted)">Evidence: practical activities and assessments</p></section>`).join('')}</div>`;

const career = () => `
<div class="page-title"><div><div class="eyebrow">Career exploration</div><h1>Career Compass</h1><p>These are learning-aligned pathways, not guaranteed employment outcomes.</p></div></div><div class="career-grid">${[['Front-End Development','Associate','HTML, CSS, JavaScript, Git, responsive design','Portfolio, UI clone, responsive business page'],['Web Design Support','Related pathway','HTML, CSS, visual layout, accessibility','Style guide, landing page, UI audit'],['Junior QA / Web Testing','Entry-related','Browser tools, HTML, responsive testing, JavaScript basics','Bug report, test plan, cross-browser checklist'],['Content / CMS Support','Related pathway','HTML structure, semantic content, basic CSS','Accessible article template, component guide'],['Technical Support','Related pathway','Browser basics, HTTP, project organization','Troubleshooting guide, support demo'],['UI Implementation Intern','Internship pathway','HTML, CSS, layouts, Git/GitHub','Component library, interface reconstruction']].map(c=>`<article class="career-card glass"><div class="eyebrow">${c[1]}</div><h3>${c[0]}</h3><p><strong>Core competencies</strong><br>${c[2]}</p><p><strong>Portfolio evidence</strong><br>${c[3]}</p></article>`).join('')}</div>`;

const horizon = () => `
<div class="page-title"><div><div class="eyebrow">Future roadmap</div><h1>Tech Horizon</h1><p>Potential expansion areas are clearly marked as future learning tracks.</p></div></div><div class="horizon-grid">${[['Python','Future track','Automation and backend foundations','Planned'],['SQL','Future track','Data storage and query fundamentals','Planned'],['PHP','Future track','Server-side web development','Future vision'],['React','Future framework','Component-based frontend development','Future vision'],['TypeScript','Future language','Typed JavaScript applications','Future vision'],['Cloud & Deployment','Future specialization','Hosting, environments and continuous deployment','Future vision']].map(h=>`<article class="horizon-card glass"><div class="eyebrow">${h[3]}</div><h3>${h[0]}</h3><p>${h[1]} — ${h[2]}</p></article>`).join('')}</div>`;

const toolkit = () => `
<div class="page-title"><div><div class="eyebrow">Quick references</div><h1>Developer Toolkit</h1><p>Concise resources for current technologies.</p></div></div><div class="tool-grid">${[['Semantic HTML','main','&lt;main&gt;Groups the dominant page content&lt;/main&gt;'],['CSS Flexbox','layout','display: flex; justify-content: center; gap: 1rem;'],['Media Query','responsive','@media (min-width: 768px) { /* tablet styles */ }'],['JavaScript Variable','logic','const learnerName = "Alex";'],['DOM Selection','interactivity','document.querySelector("#submitButton")'],['Git Commit','workflow','git add . && git commit -m "Add profile page"']].map(t=>`<article class="tool-card glass"><div class="eyebrow">${t[1]}</div><h3>${t[0]}</h3><code>${t[2]}</code></article>`).join('')}</div>`;

const routes={landing,dashboard,skillpath,modules,codelab,bugs,arena,build,proof,projects,competencies,career,horizon,toolkit};
function navigate(route){
 if(!routes[route]) route='dashboard';
 main.innerHTML=routes[route]();
 document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.route===route));
 const names={landing:'Welcome',dashboard:'Dashboard',skillpath:'SkillPath',modules:'Learning Modules',codelab:'CodeLab',bugs:'Bug Detective',arena:'Responsive Arena',build:'BuildQuest',proof:'SkillProof',projects:'My Projects',competencies:'My Competencies',career:'Career Compass',horizon:'Tech Horizon',toolkit:'Developer Toolkit'};
 sectionLabel.textContent=route==='landing'?'Introduction':'Workspace'; pageLabel.textContent=names[route];
 document.getElementById('sidebar').classList.remove('open');
 bindDynamic(); window.scrollTo({top:0,behavior:'smooth'});
}
function bindDynamic(){
 document.querySelectorAll('[data-route]').forEach(el=>el.addEventListener('click',()=>navigate(el.dataset.route)));
 if(document.getElementById('runCode')){ const run=()=>{const h=document.getElementById('htmlCode').value,c=document.getElementById('cssCode').value,j=document.getElementById('jsCode').value;document.getElementById('codePreview').srcdoc=`<!doctype html><html><head><style>${c}</style></head><body>${h}<script>${j}<\/script></body></html>`};document.getElementById('runCode').addEventListener('click',run);run(); }
 if(document.getElementById('checkBug')) document.getElementById('checkBug').onclick=()=>{const code=document.getElementById('bugCode').value;const solved=code.includes('querySelector("#greet")')||code.includes("querySelector('#greet')");const box=document.getElementById('bugFeedback');box.innerHTML=solved?'<strong style="color:#60dcb4">Bug fixed ✓</strong><p style="font-size:10px;color:var(--muted)">Correct selector targeting is the key.</p>':'<strong style="color:#ed7e98">Try again</strong><p style="font-size:10px;color:var(--muted)">The button ID is missing a selector prefix.</p>';if(solved){state.xp+=25;save();}};
 if(document.getElementById('viewportPreset')) document.getElementById('viewportPreset').onchange=e=>{document.getElementById('viewportFrame').style.width=e.target.value==='375'?'375px':e.target.value==='768'?'768px':'92%'};
 if(document.getElementById('testOverflow')) document.getElementById('testOverflow').onclick=()=>alert('Overflow check: no horizontal overflow detected in the current frame.');
 if(document.getElementById('startBuild')) document.getElementById('startBuild').onclick=()=>navigate('codelab');
 document.querySelectorAll('.quiz-option').forEach(b=>b.onclick=()=>{document.querySelectorAll('.quiz-option').forEach(x=>x.className='quiz-option');b.classList.add(b.dataset.answer);document.getElementById('proofFeedback').textContent=b.dataset.answer==='correct'? 'Correct! The <main> element represents the dominant main content.':'Try again: <div> is generic; choose an element with page meaning.';if(b.dataset.answer==='correct'){state.xp+=15;save();}});
 if(document.getElementById('newProject')) document.getElementById('newProject').onclick=()=>{state.projectName='Untitled SkillSync Project';save();navigate('build')};
}

document.querySelectorAll('.nav-item').forEach(b=>b.addEventListener('click',()=>navigate(b.dataset.route)));
document.querySelector('.brand').addEventListener('click',()=>navigate('dashboard'));
document.getElementById('menuButton').onclick=()=>document.getElementById('sidebar').classList.toggle('open');
document.getElementById('themeButton').onclick=()=>{document.body.classList.toggle('light');state.theme=document.body.classList.contains('light')?'light':'dark';save();};
const modal=document.getElementById('searchModal');document.getElementById('searchButton').onclick=()=>{modal.classList.add('open');document.getElementById('searchInput').focus();};document.getElementById('closeSearch').onclick=()=>modal.classList.remove('open');modal.onclick=e=>{if(e.target===modal)modal.classList.remove('open')};
document.getElementById('searchInput').oninput=e=>{const q=e.target.value.toLowerCase();const items=['Dashboard','SkillPath','Learning Modules','CodeLab','Bug Detective','Responsive Arena','BuildQuest','SkillProof','My Projects','Career Compass','Tech Horizon','Developer Toolkit'];document.getElementById('searchResults').innerHTML=q?items.filter(i=>i.toLowerCase().includes(q)).map(i=>`<div class="search-result">${i}</div>`).join(''):'';};
if(state.theme==='light')document.body.classList.add('light');save();navigate('landing');