export const codelab = () => `
<div class="page-title"><div><div class="eyebrow">Interactive workspace</div><h1>CodeLab</h1><p>Edit HTML, CSS and JavaScript, then preview the result instantly.</p></div><button class="primary-button" id="runCode">Run Code ▶</button></div>
<div class="lab-layout"><section class="editor-panel glass"><div class="panel-head"><strong>Exercise: Personal Profile Card</strong><div class="panel-tabs"><button class="panel-tab active">HTML</button><button class="panel-tab">CSS</button><button class="panel-tab">JS</button></div></div><div class="code-editors"><textarea id="htmlCode" aria-label="HTML code"><main class="card">
  <h1>Hello, Alex</h1>
  <p>Frontend learner</p>
  <button id="hello">Say hello</button>
</main></textarea><textarea id="cssCode" aria-label="CSS code">body{font-family:Arial;background:#eef2ff;padding:40px}.card{max-width:320px;margin:auto;background:white;padding:32px;border-radius:16px;text-align:center}button{background:#7385ee;color:white;border:0;border-radius:8px;padding:10px 16px}</textarea><textarea id="jsCode" aria-label="JavaScript code">document.getElementById('hello').onclick=()=>alert('Keep building!');</textarea></div></section>
<section class="preview-panel glass"><div class="panel-head"><strong>Live Preview</strong><span style="font-size:9px;color:#60dcb4">● Ready</span></div><iframe id="codePreview" class="preview-frame" title="Code preview"></iframe></section></div>`;

export const bugs = () => `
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

export const arena = () => `
<div class="page-title"><div><div class="eyebrow">Responsive testing</div><h1>Responsive Arena</h1><p>Evaluate layouts across realistic viewport sizes.</p></div></div><div class="arena-layout"><aside class="arena-controls glass"><div class="control-group"><label>Viewport preset</label><select id="viewportPreset"><option value="375">Mobile — 375px</option><option value="768">Tablet — 768px</option><option value="1200" selected>Desktop — 1200px</option></select></div><div class="control-group"><label>Layout challenge</label><select><option>Responsive card grid</option><option>Mobile navigation</option><option>Flexible hero</option></select></div><button class="primary-button" id="testOverflow" style="width:100%">Run overflow check</button></aside><section class="viewport-shell glass"><div class="viewport-frame" id="viewportFrame" style="width:92%"><div style="padding:18px;font-family:Arial;color:#171a35"><div style="height:30px;background:#6978dc;border-radius:6px"></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:18px"><div style="height:130px;background:#dde3ff;border-radius8px"></div><div style="height:130px;background:#d3f1ef;border-radius8px"></div><div style="height:130px;background:#eadffd;border-radius8px"></div></div></div></div></section></div>`;

export const build = () => `
<div class="page-title"><div><div class="eyebrow">Practical mission</div><h1>BuildQuest</h1><p>Turn a set of requirements into a complete project.</p></div><button class="primary-button" id="startBuild">Start Mission</button></div>
<div class="dashboard-grid"><section class="glass" style="padding:22px"><div class="eyebrow">Featured build</div><h2>Personal Profile Page</h2><p style="color:var(--muted);font-size:12px;line-height:1.7">Create a responsive profile page that presents your identity, skills, interests and a way to contact you.</p><h3 style="font-size12px">Requirements</h3>${['Semantic page structure','Responsive navigation','Accessible image alternative text','Flexbox or Grid layout','At least one interactive element'].map(r=>`<label style="display:block;font-size10px;color:var(--muted);margin10px 0"><input type="checkbox"> ${r}</label>`).join('')}</section><section class="mission glass"><div class="eyebrow">Rubric</div>${[['Structure','25%'],['Visual Design','25%'],['Responsiveness','25%'],['Accessibility','15%'],['Reflection','10%']].map(r=>`<div style="display:flex;justify-content:space-between;font-size11px;padding10px 0;border-bottom:1px solid rgba(255,255,255,.05)"><span>${r[0]}</span><strong>${r[1]}</strong></div>`).join('')}</section></div>`;

export const proof = () => `
<div class="page-title"><div><div class="eyebrow">Performance assessment</div><h1>SkillProof</h1><p>Earn evidence by completing practical checks, not merely viewing lessons.</p></div></div>
<div class="glass" style="max-width:720px;padding24px"><div class="eyebrow">Question 1 of 3</div><h2 style="font-size16px">Which HTML element is most appropriate for a page's main content?</h2><div class="quiz-options">${['&lt;div&gt;','&lt;main&gt;','&lt;section&gt;','&lt;span&gt;'].map((o,i)=>`<button class="quiz-option" data-answer="${i===1?'correct':'wrong'}">${o}</button>`).join('')}</div><p id="proofFeedback" style="font-size11px;color:var(--muted)">Choose the best answer.</p></div>`;

