import { module01Lessons } from './module-01-lessons.js';

export const learningModules = [
  {
    number:'01', title:'Web Development Foundations', description:'Understand the browser, project setup, and how HTML, CSS, and JavaScript work together.', lessons:'10 lessons', progress:'48%',
    curriculum:module01Lessons,
    topic:'How a website comes together',
    definition:'Web development is the work of planning, building, and maintaining websites. HTML gives a page its content, CSS controls its appearance, JavaScript adds behavior, and a browser combines them into the page you use.',
    analogy:'Think of a website like a small community center: the floor plan gives it structure, paint and signs make it easy to use, and lights and doors that respond to people make it interactive.',
    steps:['Plan the space','Build its structure','Style and add actions'],
    visualLabel:'A community center analogy: plan, structure, then styling and interactive features.',
    caption:'A website is assembled in layers, just like planning and fitting out a useful space.'
  },
  {
    number:'02', title:'HTML5 Structure and Content', description:'Create meaningful, accessible page structure with headings, text, media, tables, and forms.', lessons:'16 lessons', progress:'68%',
    topic:'Semantic HTML and page structure',
    definition:'HTML is the markup language used to describe the content and structure of a webpage. Elements such as headings, navigation, and main content tell the browser and assistive tools what each part is for.',
    analogy:'HTML is like the labeled sections and shelves in a library. Clear labels help visitors find the entrance, reference area, and books instead of facing one unlabeled room.',
    steps:['Label each section','Place related content','Help people find it'],
    visualLabel:'A library analogy: labeled sections organize content so visitors can find the right area.',
    caption:'Semantic elements are the labels that make a page easier to understand and navigate.'
  },
  {
    number:'03', title:'CSS3 Styling and Visual Design', description:'Use typography, color, spacing, backgrounds, and transitions to create polished interfaces.', lessons:'19 lessons', progress:'20%',
    topic:'CSS rules and visual styling',
    definition:'CSS is the language that controls how HTML content looks. Rules can set colors, fonts, spacing, borders, and visual changes for different states or screen sizes.',
    analogy:'CSS is like decorating a room after its walls and doors are in place. You choose the paint, lighting, and furniture without changing what the room is built for.',
    steps:['Plain room','Choose colors and finishes','Welcoming space'],
    visualLabel:'A room styling analogy: decorate an existing room to change its look without changing its purpose.',
    caption:'CSS changes presentation while the HTML continues to provide the page content.'
  },
  {
    number:'04', title:'CSS Layout and Interface Design', description:'Arrange page components with Flexbox, Grid, and clear interface design principles.', lessons:'20 lessons', progress:'0%',
    topic:'Flexbox, Grid, and arranging content',
    definition:'CSS layout tools control where elements sit and how much space they use. Flexbox is useful for arranging items along one main direction; Grid is useful for arranging items in rows and columns.',
    analogy:'Imagine arranging desks in a classroom. Flexbox is a single line of desks; Grid is a set of aligned rows and columns. Both help people move around and find what they need.',
    steps:['Loose desks','Arrange rows and columns','Clear classroom'],
    visualLabel:'A classroom desk analogy: organize separate desks into readable rows and columns.',
    caption:'Flexbox and Grid turn separate page elements into an organized layout.'
  },
  {
    number:'05', title:'Responsive Web Design', description:'Adapt page layouts and controls to mobile, tablet, and desktop screens.', lessons:'18 lessons', progress:'0%',
    topic:'Flexible layouts and media queries',
    definition:'Responsive design lets a website remain readable and usable at different screen sizes. Flexible sizing, adaptable images, and CSS media queries help the layout adjust to the available space.',
    analogy:'A responsive website is like a travel map that folds to fit a pocket but opens wide when you need more detail. The information stays useful as the available space changes.',
    steps:['Wide desktop map','Fold for a tablet','Pocket-sized phone view'],
    visualLabel:'A folding map analogy: the same information rearranges to fit desktop, tablet, and phone.',
    caption:'The content stays useful while its layout changes to fit each device.'
  },
  {
    number:'06', title:'JavaScript Programming', description:'Build logic and interactions with variables, functions, events, and the DOM.', lessons:'28 lessons', progress:'0%',
    topic:'Events, functions, and page updates',
    definition:'JavaScript is a programming language that can respond to events and update a webpage. A function groups instructions so the browser can run them when something happens, such as a button being clicked.',
    analogy:'Think of a recipe card: it names the ingredients, gives ordered steps, and can include a condition such as “if the oven is ready.” A program follows instructions in a similar way.',
    steps:['A click happens','Run the instructions','Update the page'],
    visualLabel:'A recipe analogy: an event starts a set of steps that produces a visible result.',
    caption:'JavaScript connects an event to instructions and a result the learner can see.'
  },
  {
    number:'07', title:'Git and GitHub Workflow', description:'Track changes, save useful versions, and share work through Git and GitHub.', lessons:'12 lessons', progress:'0%',
    topic:'Commits and shared repositories',
    definition:'Git records changes to project files so you can review or restore earlier versions. GitHub hosts Git repositories online and adds tools for sharing work and reviewing changes with others.',
    analogy:'Git is like a project notebook with dated checkpoints. GitHub is a shared shelf where teammates can see the notebook, contribute changes, and discuss what should be kept.',
    steps:['Edit your files','Save a checkpoint','Share the project'],
    visualLabel:'A project notebook analogy: record a checkpoint, then share the history with collaborators.',
    caption:'Commits keep a history; a remote repository makes that history available to a team.'
  },
  {
    number:'08', title:'Frontend Development Capstone', description:'Plan, build, test, and present an independent project that combines your new skills.', lessons:'Project', progress:'0%',
    topic:'Combining skills in a complete project',
    definition:'A frontend capstone is a complete website project that demonstrates how you plan and use HTML, CSS, JavaScript, responsive design, and testing together.',
    analogy:'Building a small house brings several skills together: you plan the rooms, build the structure, add useful details, check that everything works, and show the finished result.',
    steps:['Plan the rooms','Build and finish','Inspect and present'],
    visualLabel:'A house-building analogy: plan, build, check the finished work, and present it.',
    caption:'A capstone shows how separate skills work together in one finished project.'
  }
];

