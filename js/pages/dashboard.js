import { module01Lessons } from '../data/module-01-lessons.js';
import {
  getModule01LessonId,
  getModule01ResumeLessonIndex,
  isModule01Complete
} from '../features/lesson-progress.js';

export const landing = () => `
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

export const dashboard = ({ state = {} } = {}) => {
  const now = new Date();
  const today = new Intl.DateTimeFormat('en', {weekday:'long', month:'long', day:'numeric'}).format(now);
  const dateTime = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  const lessonIndex = getModule01ResumeLessonIndex(state);
  const lesson = module01Lessons[lessonIndex];
  const lessonNumber = String(lessonIndex + 1).padStart(2, '0');
  const lessonId = getModule01LessonId(lessonIndex);
  const hasBeenRead = Array.isArray(state.readLessons) && state.readLessons.includes(lessonId);
  const quizPassed = Array.isArray(state.passedQuizzes) && state.passedQuizzes.includes(lessonId);
  const moduleComplete = isModule01Complete(state);
  const nextLesson = module01Lessons[lessonIndex + 1];
  const nextTarget = nextLesson
    ? `Lesson ${String(lessonIndex + 2).padStart(2, '0')}`
    : 'Module 02';
  const focusLocation = moduleComplete
    ? `Module 01 complete · Review Lesson ${lessonNumber}`
    : `Module 01 · Lesson ${lessonNumber} of ${module01Lessons.length}`;
  const nextStep = nextLesson
    ? `Next: ${nextTarget} · ${nextLesson.title}`
    : 'Next: Module 02';
  return `
  <div class="dashboard-page">
    <section class="dashboard-hero">
      <div class="hero-copy">
        <div class="hero-date"><time data-current-date datetime="${dateTime}">${today}</time> <span aria-hidden="true">♛</span></div>
        <h1>Sync Your Skills.<br><span>Build Your Future.</span></h1>
        <p>Your personalized learning hub for in-demand tech skills<br class="desktop-break"> and career growth.</p>
        <button class="hero-cta" data-route="modules">Continue Learning <span aria-hidden="true">→</span></button>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="orbit orbit-one"></div><div class="orbit orbit-two"></div>
        <div class="float-badge code-badge">&lt;/&gt;</div>
        <div class="float-badge cap-badge">✦</div>
        <svg class="laptop-art" viewBox="85 15 385 285" role="presentation">
          <defs>
            <linearGradient id="screen" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#6fcfff"/><stop offset=".18" stop-color="#122d60"/><stop offset="1" stop-color="#020d27"/></linearGradient>
            <linearGradient id="base" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#fff"/><stop offset=".38" stop-color="#7acbff"/><stop offset=".72" stop-color="#d8efff"/><stop offset="1" stop-color="#6ea4e3"/></linearGradient>
          </defs>
          <path d="M167 47 409 22q12-1 10 11l-20 174-245 12 3-159q1-11 10-13Z" fill="#060d20" stroke="#e4f4ff" stroke-width="8"/>
          <path d="m174 55 232-24-18 166-226 11 4-142q0-8 8-10Z" fill="url(#screen)"/>
          <path d="m163 219 236-12 57 72q8 11-8 13l-346-7q-14 0-5-12l66-54Z" fill="url(#base)" stroke="#d6edff" stroke-width="4"/>
          <path d="m190 224 183-9 37 44-253-4 33-31Z" fill="#152e55" opacity=".8"/>
          <image href="./assets/images/logo.svg" x="230" y="67" width="110" height="110" preserveAspectRatio="xMidYMid meet"/>
          <path d="m270 292 93 1" stroke="#e9f8ff" stroke-width="4" stroke-linecap="round"/>
        </svg>
      </div>
    </section>

    <section class="progress-panel">
      <div class="panel-title"><span class="title-icon bars-icon" aria-hidden="true"><i></i><i></i><i></i></span><h2>Your Learning Progress</h2><button class="view-details" data-route="competencies">View Details <span aria-hidden="true">→</span></button></div>
      <div class="progress-content">
        <div class="progress-ring" data-dashboard-progress role="img" aria-label="Module 01 progress: 0 percent"><div><strong data-dashboard-progress-value>0%</strong><span>Module 01 Progress</span></div></div>
        <div class="progress-divider"></div>
        <div class="metric-card"><span class="metric-icon book-icon" aria-hidden="true">▤</span><strong data-dashboard-lessons-completed>0</strong><small>Lessons Completed</small></div>
        <div class="metric-card"><span class="metric-icon folder-icon" aria-hidden="true">▰</span><strong data-dashboard-projects-completed>0</strong><small>Projects Completed</small></div>
        <div class="metric-card"><span class="metric-icon star-icon" aria-hidden="true">★</span><strong data-dashboard-objectives-practiced>0</strong><small>Objectives Practiced</small></div>
        <div class="metric-card"><span class="metric-icon clock-icon" aria-hidden="true">◷</span><strong data-dashboard-learning-time>0m</strong><small>Estimated Learning Time</small></div>
        <div class="progress-chart" aria-hidden="true">${module01Lessons.map((_,index)=>`<span data-progress-lesson="${index}"></span>`).join('')}</div>
      </div>
    </section>

    <section class="focus-panel">
      <div class="focus-heading">
        <span class="title-icon calendar-icon" aria-hidden="true">▦</span>
        <div class="focus-heading-copy">
          <h2>Today's Learning Focus</h2>
          <p class="focus-current-lesson">${focusLocation}</p>
        </div>
        <span class="time-pill" aria-label="${moduleComplete ? 'Module 01 complete' : `Estimated lesson time: ${lesson.time}`}"><span aria-hidden="true">◷</span> ${moduleComplete ? 'Module complete' : `~ ${lesson.time}`}</span>
      </div>
      <div class="focus-content">
        <div class="target-art" aria-hidden="true"><div class="target-rings"><i></i><i></i><i></i><b>➤</b></div></div>
        <div class="focus-divider"></div>
        <div class="focus-tasks">
          <h3 class="focus-lesson-title">${lesson.title}</h3>
          <p class="focus-step">Step 1 · ${hasBeenRead ? 'Lesson marked as read' : `Mark Lesson ${lessonNumber} as read`}</p>
          <p class="focus-step">Step 2 · ${quizPassed ? 'Quiz passed' : `Pass quiz to unlock ${nextTarget}`}</p>
          <p class="focus-step">${nextStep}</p>
        </div>
        <div class="focus-divider focus-divider-end"></div>
        <button class="start-learning" data-resume-lesson="${lessonIndex}" aria-label="Start Module 01 Lesson ${lessonNumber}: ${lesson.title}">Start Learning <span aria-hidden="true">→</span></button>
      </div>
    </section>
  </div>`;
};

