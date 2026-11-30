const threeDAnalogy = (lessonNumber, concept, description) => ({
  title: `3D Analogy — ${concept}`,
  description,
  src: `assets/interactive/lesson-analogies/index.html?lesson=${lessonNumber}`
});

export const module01Lessons = [
  {
    title: 'What Happens When You Visit a Website?',
    description: 'Follow a website from a typed address to the page you see.',
    time: '15 min',
    definition: 'A browser requests website files from a server and interprets those files to display a webpage.',
    summary: 'When you visit a site, the browser requests files, receives them from a server, and uses them to show a page.',
    story: 'Mika types the address of a neighborhood cafe into a browser. A moment later, the cafe menu and opening hours appear. Mika wonders how the information traveled from the cafe to the screen.',
    objectives: [
      'Describe the browser and web server in simple terms.',
      'Put a basic page request and response in the right order.',
      'Identify content a browser can display.'
    ],
    sections: [
      { title: 'The browser asks for a page', text: ['A browser is an app such as Chrome, Firefox, Edge, or Safari. It helps you visit and use websites.', 'When you enter a web address, the browser requests the page from a computer called a web server. The server sends back files. The browser reads those files and displays the result.'] },
      { title: 'A simple page journey', bullets: ['You enter an address or select a link.', 'The browser sends a request for the page.', 'A server sends back website files.', 'The browser interprets the files and shows the page.'], text: ['A real website may need many files and services, but this request-and-response journey is a useful first picture.'] }
    ],
    analogy: { title: 'Ordering at a cafe', text: 'The browser is like a customer asking for a menu. The server is like the cafe that provides it, and the screen is where you read the menu. This analogy explains the request and response, but computers exchange files and data rather than paper menus.', steps: ['Ask for a page', 'Server sends files', 'Browser displays it'], caption: 'A browser request becomes a page you can see and use.' },
    simulation: { title: 'Interactive 3D Simulation — Follow a menu request', description: 'Watch the browser ask the cafe server for a page, receive its files, and build the result on the screen.', src: 'assets/interactive/browser-request/index.html' },
    guided: { title: 'Trace a page you already know', instructions: ['Open a website you use often.', 'Name the app showing it: that is your browser.', 'Point out two things the browser displays, such as a heading and an image.', 'Reload the page and notice that the browser requests it again.'], expected: 'You can explain that the browser displays a page after requesting its files.' },
    activity: { title: 'Map a page visit', instructions: ['Draw three boxes labeled You, Browser, and Website server.', 'Add arrows for entering an address, requesting the page, and receiving files.', 'Write one thing the browser displays inside the final box.'], expected: 'A simple ordered diagram showing request, response, and display.', hint: 'The server sends files; the browser turns them into the page you see.' },
    checks: [
      { question: 'Which app requests and displays a website?', answer: 'The browser.' },
      { question: 'What does a web server send back in this simplified example?', answer: 'Website files, such as HTML, CSS, JavaScript, and images.' },
      { question: 'Does the browser merely store and pass through the page unchanged?', answer: 'No. It reads the files and displays the page.' }
    ],
    quiz: [
      { question: 'Which app requests and displays a website?', options: ['A web browser', 'A web server', 'A text editor'], answer: 0 },
      { question: 'What does a web server send back?', options: ['A paper menu', 'Website files such as HTML, CSS, and JavaScript', 'Only a picture of the screen'], answer: 1 },
      { question: 'What does the browser do with the files?', options: ['Stores every website forever', 'Reads them and displays the webpage', 'Replaces the web server'], answer: 1 }
    ]
  },
  {
    title: 'Browsers, Websites, and Webpages',
    description: 'Tell the difference between the browser, a website, and one webpage.',
    time: '12 min',
    definition: 'A browser is the app used to visit websites; a website is a group of related webpages; and a URL is an address for a page or resource.',
    summary: 'A browser is the visiting app, a website groups related pages, a webpage is one page, and a URL is its address.',
    story: 'A classmate says, “I opened Google,” but is not sure whether they mean the browser app, the search website, or a single search page. These words sound similar, but they name different things.',
    objectives: [
      'Distinguish a browser from a website.',
      'Explain how webpages relate to a website.',
      'Identify a URL as a web address.'
    ],
    sections: [
      { title: 'Three useful words', bullets: ['Browser: the app you use to visit pages.', 'Website: a connected collection of pages and resources, usually under one name or address.', 'Webpage: one page within a website.', 'URL: the address used to locate a page or resource.'], text: ['For example, a school website may have separate webpages for its home page, course list, and contact details.'] },
      { title: 'One page can be part of a larger site', text: ['Selecting a navigation link often takes you to another webpage on the same website. Selecting an outside link may take you to a different website.', 'A browser can have many websites open in separate tabs. The tab is part of the browser interface, not a webpage itself.'] }
    ],
    analogy: { title: 'A library and its books', text: 'The browser is like the building that lets you access information, the website is like a collection, and each webpage is like one item in that collection. A URL is like a location label. A website is not literally a physical collection, but this comparison helps show how the parts relate.', steps: ['Browser: access place', 'Website: collection', 'Webpage: one item'], caption: 'A website groups related pages; a browser helps you visit them.' },
    analogy3d: threeDAnalogy(2, 'A library of web pages', 'Explore how a browser gives access to a website collection, its individual pages, and their addresses.'),
    guided: { title: 'Sort the examples', instructions: ['Name the app you are using to read this lesson.', 'Name the website that contains this page.', 'Name this individual page as a webpage.', 'Look at the address bar and identify the URL.'], expected: 'You can give a different example for browser, website, webpage, and URL.' },
    activity: { title: 'Make a small site map', instructions: ['Imagine a student portfolio website.', 'Write its website name at the top.', 'Add three webpages below it, such as Home, Projects, and Contact.', 'Draw a line connecting each page to the website.'], expected: 'A site map with one website and at least three related webpages.', hint: 'The browser is not one of the pages; it is the app used to visit them.' },
    checks: [
      { question: 'Is Firefox a browser or a webpage?', answer: 'A browser.' },
      { question: 'Can one website contain multiple webpages?', answer: 'Yes. For example, a site can have Home, About, and Contact pages.' },
      { question: 'What is a URL used for?', answer: 'It is an address that helps locate a webpage or resource.' }
    ]
  },
  {
    title: 'The Three Building Blocks of a Webpage',
    description: 'Learn the different jobs of HTML, CSS, and JavaScript.',
    time: '18 min',
    definition: 'HTML describes page content, CSS controls its presentation, and JavaScript adds behavior and interaction.',
    summary: 'HTML, CSS, and JavaScript have different jobs: structure, appearance, and behavior.',
    story: 'A student makes a page for a campus club. It has a title and meeting details, but it looks plain and the sign-up button does nothing. The student needs to know which web tool solves each problem.',
    objectives: [
      'Describe the role of HTML.',
      'Describe the role of CSS.',
      'Describe the role of JavaScript.',
      'Match a webpage task to the appropriate technology.'
    ],
    sections: [
      { title: 'HTML: the content and structure', text: ['HTML stands for HyperText Markup Language. It uses elements to identify content, such as headings, paragraphs, links, and buttons.', 'HTML tells the browser what the parts of a page are.'] },
      { title: 'CSS: the appearance and layout', text: ['CSS stands for Cascading Style Sheets. It controls presentation, including color, text size, spacing, and layout.', 'CSS can make the same HTML look different without changing what the words mean.'] },
      { title: 'JavaScript: behavior and interaction', text: ['JavaScript is a programming language that can respond to actions and update a page.', 'For example, JavaScript can make a button show a welcome message when someone clicks it. A page may use one, two, or all three technologies.'] }
    ],
    analogy: { title: 'A school event poster', text: 'HTML is the information and sections on the poster, CSS is its visual design, and JavaScript is like an interactive feature that responds when a visitor takes action. The analogy is not exact: a webpage can change while it is being used, unlike a printed poster.', steps: ['HTML: information', 'CSS: visual design', 'JavaScript: response'], caption: 'Structure, presentation, and behavior work together.' },
    analogy3d: threeDAnalogy(3, 'A layered event poster', 'See how HTML supplies the poster content, CSS styles it, and JavaScript makes its button respond.'),
    guided: { title: 'Match the job to the tool', instructions: ['Add the words “Club meeting, Friday” to a page: use HTML for the content.', 'Make the heading blue and centered: use CSS for the appearance.', 'Show “See you there!” after a button click: use JavaScript for the behavior.'], expected: 'You can identify which technology is most directly responsible for each change.' },
    activity: { title: 'Plan a club page', instructions: ['Write down two pieces of page content.', 'Choose one visual style change.', 'Choose one visitor action and describe the response.', 'Label each idea HTML, CSS, or JavaScript.'], expected: 'A three-part plan with a structure idea, a style idea, and an interaction idea.', hint: 'Content is not the same as its color; a click response is behavior.' },
    checks: [
      { question: 'Which technology gives a page its content structure?', answer: 'HTML.' },
      { question: 'Which technology changes colors and spacing?', answer: 'CSS.' },
      { question: 'Which technology can respond to a button click?', answer: 'JavaScript.' }
    ]
  },
  {
    title: 'Set Up a Simple Web Project',
    description: 'Organize your first website files and understand why names matter.',
    time: '16 min',
    definition: 'A web project is a set of related files kept together so they can be edited, connected, and tested as one website.',
    summary: 'A clear workspace keeps related files together and makes them easier to find and open.',
    story: 'A learner saves a page, a stylesheet, and a script in a downloads folder full of unrelated files. Later, the page opens without its colors. A tidy project folder can prevent this kind of confusion.',
    objectives: [
      'Describe what a project folder is for.',
      'Identify the purpose of index.html, style.css, and script.js.',
      'Recognize that file names and paths must match.'
    ],
    sections: [
      { title: 'Keep related files together', text: ['A project folder holds the files that belong to one website. A clear folder makes it easier to find, edit, and share your work.', 'A common beginner setup keeps the main HTML, CSS, and JavaScript files together. Images can later go into an images folder.'] },
      { title: 'A simple folder map', code: ['my-first-site/', '  index.html', '  style.css', '  script.js'], text: ['index.html is a common name for the main page. style.css stores visual rules. script.js stores instructions for interactions.', 'File names are labels, not magic. You may choose other names, but the links in your HTML must match those names exactly.'] }
    ],
    analogy: { title: 'A labeled school binder', text: 'The project folder is like a binder for one subject. Separate, clearly named sections keep notes easy to find. A path is like a direction to a particular section. Digital folders have exact names and locations, so spelling and capitalization can matter.', steps: ['One project folder', 'Named files inside', 'Find the right file'], caption: 'Clear organization makes the right project files easier to locate.' },
    analogy3d: threeDAnalogy(4, 'A labeled project binder', 'Explore how a project folder keeps its HTML, CSS, and JavaScript files together and easy to find.'),
    guided: { title: 'Create the starter folder', instructions: ['Create a folder named my-first-site.', 'Inside it, create empty files named index.html, style.css, and script.js.', 'Check the spelling and extensions. An extension is the part after the dot, such as .html.'], expected: 'One project folder containing three correctly named files.', note: 'Use a code editor to create files as text files; avoid accidentally naming them style.css.txt.' },
    activity: { title: 'Repair a messy project map', instructions: ['A classmate has home.html, styles.css, and app.js in three different folders.', 'Suggest one project folder and decide whether to keep or rename the files.', 'Write down which exact names the HTML page would need to reference.'], expected: 'A clear folder plan and matching file names.', hint: 'The page can only find a file when its reference points to the file’s real location.' },
    checks: [
      { question: 'Why group a website’s files in one project folder?', answer: 'It keeps related work organized and easier to locate.' },
      { question: 'What is index.html commonly used for?', answer: 'It is commonly the main or starting webpage file.' },
      { question: 'If a file is named style.css, can a link to styles.css reliably find it?', answer: 'No. The referenced name must match the actual file name and path.' }
    ]
  },
  {
    title: 'Create Your First HTML Page',
    description: 'Build a valid starter document with a title, heading, and paragraph.',
    time: '20 min',
    definition: 'HTML is a markup language that uses elements and attributes to describe the content and structure of a webpage.',
    summary: 'HTML elements use tags to give page content structure and meaning.',
    story: 'A learner types a sentence into a new file and opens it, but the browser cannot tell which words should be the page title and which should be the main heading. HTML elements give content meaning and structure.',
    objectives: [
      'Recognize an HTML element and its tags.',
      'Create the basic structure of an HTML document.',
      'Use a heading and paragraph for page content.'
    ],
    sections: [
      { title: 'Elements use tags', text: ['Many HTML elements have an opening tag and a closing tag. The text between them is the content. For example, <p>Hello</p> makes a paragraph.', 'The angle brackets are part of the tag. The closing tag has a slash before the tag name. Some elements, such as <img>, do not wrap text.'] },
      { title: 'A basic document', code: ['<!doctype html>', '<html lang=\"en\">', '  <head>', '    <meta charset=\"UTF-8\">', '    <title>My First Page</title>', '  </head>', '  <body>', '    <h1>Hello, web!</h1>', '    <p>I am learning to build websites.</p>', '  </body>', '</html>'], text: ['The doctype tells the browser to use modern HTML rules. The html element contains the document.', 'The head stores page information, including the browser-tab title. The body contains content visitors see.', 'The h1 element is the main heading. The p element marks a paragraph. Indentation makes the nesting easier for people to read; it does not change the meaning here.'] }
    ],
    analogy: { title: 'A labeled document', text: 'HTML tags are like labels around sections of a document: one label marks the title, another marks the main heading, and another marks a paragraph. The browser uses the actual HTML rules, not paper labels, but both make structure clearer.', steps: ['Open a section', 'Put content inside', 'Close the section'], caption: 'Tags mark the beginning and end of many content elements.' },
    analogy3d: threeDAnalogy(5, 'A document with labeled sections', 'Look inside a simple document to see how opening and closing HTML tags wrap and organize its content.'),
    guided: { title: 'Make a page about yourself', instructions: ['Create index.html in your project folder.', 'Type the basic document shown above.', 'Replace the heading with your name or a nickname.', 'Save, then open the file in a browser.'], expected: 'The browser shows your heading and paragraph, and the tab shows “My First Page”.', code: ['<h1>My name is Sam</h1>', '<p>I am studying web development.</p>'] },
    activity: { title: 'Add a page section', instructions: ['Add a second-level heading using <h2>.', 'Write one paragraph about a hobby below it.', 'Save and refresh the browser page.'], expected: 'A smaller section heading and its paragraph appear under the main heading.', hint: 'Keep visible page content inside the body element.' },
    checks: [
      { question: 'Which tag pair creates a paragraph?', answer: '<p> and </p>.' },
      { question: 'Where does visible page content usually go?', answer: 'Inside the body element.' },
      { question: 'What is the purpose of a closing tag such as </h1>?', answer: 'It marks where that element ends.' }
    ]
  },
  {
    title: 'Organize Content with Meaningful HTML',
    description: 'Use headings, links, and semantic page sections to make content clearer.',
    time: '18 min',
    definition: 'Semantic HTML uses elements whose names describe the purpose of their content, helping people and browser tools understand a page.',
    summary: 'Logical headings, links, and semantic sections make content easier to understand and navigate.',
    story: 'A student portfolio has a dozen lines that all look like the same plain text. Visitors struggle to find the projects or contact information. Meaningful elements help both people and browser tools understand the page.',
    objectives: [
      'Use headings in a logical order.',
      'Create a link with a destination.',
      'Identify common semantic page elements.'
    ],
    sections: [
      { title: 'Headings create an outline', text: ['Use h1 for the page’s main heading, then h2 for major sections, and h3 for a subsection within an h2 section. Choose headings for their meaning, not only their visual size.', 'A good heading outline makes a page easier to scan and helps assistive technology describe its structure.'] },
      { title: 'Links and semantic sections', code: ['<header><h1>Sam’s Portfolio</h1></header>', '<main>', '  <section>', '    <h2>Projects</h2>', '    <p>Here are a few things I have built.</p>', '    <a href=\"projects.html\">See all projects</a>', '  </section>', '</main>', '<footer><p>Contact: sam@example.com</p></footer>'], text: ['The a element creates a link. Its href attribute gives the destination.', 'Elements such as header, main, section, and footer describe the purpose of page areas. They are semantic elements: their names carry meaning.'] }
    ],
    analogy: { title: 'A clear report outline', text: 'Headings in a webpage work like chapter and section headings in a report. A meaningful outline helps readers jump to the information they need. The webpage also uses links and special elements that a paper outline may not have.', steps: ['Main topic', 'Section heading', 'Related details'], caption: 'A logical heading outline helps readers navigate information.' },
    analogy3d: threeDAnalogy(6, 'A report with a clear outline', 'Explore how a main heading, sections, details, and a link make page information easier to navigate.'),
    guided: { title: 'Build a portfolio outline', instructions: ['Keep one h1 for the portfolio name.', 'Add h2 headings for About, Projects, and Contact.', 'Put a short paragraph under each section.', 'Add an anchor link to a page or section using href.'], expected: 'A page with one clear main heading, organized sections, and at least one working link.', code: ['<a href=\"https://example.com\">Visit my project</a>'] },
    activity: { title: 'Inspect a familiar website', instructions: ['Open a news, school, or shopping website.', 'List its header, main content, and footer if you can identify them.', 'Write one heading and one link label you find.', 'Suggest a clearer heading if one is vague.'], expected: 'A short content outline with at least one heading and one link.', hint: 'You are observing page meaning, not trying to inspect or change the site code.' },
    checks: [
      { question: 'Should heading levels be chosen only because they look larger?', answer: 'No. Choose them to show the content outline; CSS can change their appearance.' },
      { question: 'Which attribute on an anchor tells the browser where to go?', answer: 'href.' },
      { question: 'What makes an element such as main semantic?', answer: 'Its name communicates the purpose of the content it contains.' }
    ]
  },
  {
    title: 'Style a Page with CSS',
    description: 'Connect a stylesheet and use selectors and rules to change appearance.',
    time: '20 min',
    definition: 'CSS is a style language that applies presentation rules, such as color and spacing, to selected HTML elements.',
    summary: 'CSS selectors choose what to style, and declarations set visual properties and values.',
    story: 'The portfolio now has useful headings and project descriptions, but every part looks plain. The learner wants a readable font, more space, and a blue heading without changing the content.',
    objectives: [
      'Describe a CSS rule, selector, property, and value.',
      'Connect an external stylesheet to an HTML page.',
      'Write a simple element or class selector.'
    ],
    sections: [
      { title: 'A CSS rule gives a style instruction', code: ['h1 {', '  color: navy;', '  font-size: 2rem;', '}'], text: ['The selector before the braces chooses what to style. Inside the braces are declarations. Each declaration has a property, such as color, and a value, such as navy.', 'The colon separates a property from its value. A semicolon ends a declaration. Braces group the declarations for that selector.'] },
      { title: 'Connect a stylesheet', code: ['<head>', '  <link rel=\"stylesheet\" href=\"style.css\">', '</head>'], text: ['Put the link element in the HTML head. The href must match the stylesheet name and location.', 'A class selector starts with a dot in CSS. For example, .highlight selects elements with class=\"highlight\".'] }
    ],
    analogy: { title: 'Choosing a room’s finish', text: 'CSS is like choosing paint, lighting, and spacing for a room after deciding what rooms it needs. The selector identifies what receives a finish, while properties and values describe the choice. This comparison does not represent every layout or responsive feature in CSS.', steps: ['Choose what to style', 'Choose a property', 'Set its value'], caption: 'CSS rules select page elements and describe how they should look.' },
    analogy3d: threeDAnalogy(7, 'Finishing a room with CSS', 'Choose a target, a style property, and a value to see how CSS changes appearance without changing the content.'),
    guided: { title: 'Give a heading a style', instructions: ['Create or open style.css beside index.html.', 'Add a rule for h1 that sets its color and font size.', 'Add the stylesheet link inside the HTML head.', 'Save both files and refresh the browser.'], expected: 'The page heading changes appearance while its text stays the same.', code: ['h1 {', '  color: #155eaa;', '  font-size: 2rem;', '}'] },
    activity: { title: 'Style a project card', instructions: ['Add a class=\"project-card\" to a section in your HTML.', 'In CSS, write a .project-card rule.', 'Set a background color, padding, and a border radius.', 'Refresh the page and adjust one value.'], expected: 'The section looks like a separate card.', hint: 'Remember the dot before a class name in a CSS selector.' },
    checks: [
      { question: 'In h1 { color: navy; }, what is the selector?', answer: 'h1.' },
      { question: 'In color: navy;, which word is the property and which is the value?', answer: 'color is the property; navy is the value.' },
      { question: 'Where does the link to an external stylesheet usually go?', answer: 'Inside the HTML head element.' }
    ]
  },
  {
    title: 'Organizing Your Web Development Project',
    description: 'Arrange your HTML, CSS, JavaScript, and images in a clear folder structure.',
    time: '18 min',
    definition: 'A project structure is an organized set of folders and files, with paths that tell the browser how related files connect.',
    summary: 'Organized folders and accurate relative paths help you and the browser find each project file.',
    story: 'A developer has several website files, images, and resources, but everything is in one crowded folder. They cannot quickly find the stylesheet, and the page cannot find its logo. A simple structure can make both problems easier to solve.',
    objectives: [
      'Explain why organizing project files matters.',
      'Recognize common HTML, CSS, JavaScript, and image folders.',
      'Use descriptive file names and read basic relative paths.',
      'Connect files inside folders to an HTML page.'
    ],
    sections: [
      { title: 'Why use folders?', text: ['A project folder keeps the parts of one website together. Separate folders make it easier to find files, spot missing files, and continue working later.', 'Use names that describe what a file contains, such as profile-photo.jpg or contact.html. Avoid names such as newfile2 or final-final because they do not explain the file’s purpose.'] },
      { title: 'A beginner-friendly project map', code: ['MyWebsite/', '  index.html', '  css/', '    style.css', '  js/', '    script.js', '  images/', '    profile-photo.jpg'], text: ['index.html is the main page. The css folder holds stylesheets, the js folder holds JavaScript files, and the images folder holds image files.', 'Keep names simple and consistent. Folder names and file names in the code must match the real names.'] },
      { title: 'Read paths from the HTML file', code: ['<link rel=\"stylesheet\" href=\"css/style.css\">', '<img src=\"images/profile-photo.jpg\" alt=\"A profile portrait\">', '<script src=\"js/script.js\"></script>'], text: ['A path tells the browser where a file is. These paths start from index.html, so css/style.css means “open the css folder beside index.html, then find style.css.”', 'A slash moves into a folder. The file names and capitalization must match. If a folder is moved or renamed, update the path that points to it.', 'The link element connects a stylesheet. The img element loads an image; its alt text describes the image. The script element connects JavaScript.'] }
    ],
    analogy: { title: 'An organized filing cabinet', text: 'The project folder is like a filing cabinet for one website. The css, js, and images folders are labeled drawers, and each file has a clear name. A path is like directions to a document. Unlike a cabinet, a computer needs the path and spelling to match exactly.', steps: ['Project: cabinet', 'Folders: labeled drawers', 'Paths: directions'], caption: 'Good labels and directions help you and the browser find each file.' },
    analogy3d: threeDAnalogy(8, 'A project filing cabinet', 'Follow the labeled folders and file path to see how a browser can locate the right project resource.'),
    guided: { title: 'Connect files in MyWebsite', instructions: ['Create a folder named MyWebsite.', 'Inside it create index.html and folders named css, js, and images.', 'Create style.css inside css and script.js inside js.', 'Put the matching link, image, and script paths in index.html.', 'Check every folder and file name, then save.'], expected: 'The main HTML file points to the stylesheet, image, and script using paths that match the folder map.', code: ['MyWebsite/index.html', 'MyWebsite/css/style.css', 'MyWebsite/js/script.js', 'MyWebsite/images/profile-photo.jpg'] },
    activity: { title: 'Organize Your Project', instructions: ['Create the MyWebsite folder structure shown in the lesson.', 'Add an index.html file and the css, js, and images folders.', 'Create an empty style.css in css and script.js in js.', 'Write the relative paths that index.html would use to connect both files.', 'Add one descriptive image file name inside images.'], expected: 'A neatly organized MyWebsite project with matching paths: css/style.css and js/script.js, plus a clearly named image.', hint: 'Paths are written relative to index.html. Use a slash between the folder and file name.' },
    checks: [
      { question: 'Why separate CSS, JavaScript, and images into folders?', answer: 'It keeps related files organized and easier to locate.' },
      { question: 'In href=\"css/style.css\", what does the slash show?', answer: 'It means go into the css folder to find style.css.' },
      { question: 'What should you check if an image does not appear?', answer: 'Check the image file name, its folder, and that the src path matches both.' }
    ]
  },
  {
    title: 'Understanding Errors and Browser Developer Tools',
    description: 'Inspect a page and use simple clues to identify and fix common mistakes.',
    time: '20 min',
    definition: 'Debugging is the process of finding and correcting the cause of an unwanted result in a program.',
    summary: 'Debug carefully: inspect the relevant code or browser clue, fix one issue, save, and retest.',
    story: 'A developer finishes a page, but a heading looks wrong, an image is missing, and a button does not respond. Instead of guessing, they inspect the page and check one possible cause at a time.',
    objectives: [
      'Explain debugging and why common errors happen.',
      'Recognize simple HTML, CSS, path, and JavaScript mistakes.',
      'Describe what the Elements and Console panels show.',
      'Follow a basic inspect, fix, and retest process.'
    ],
    sections: [
      { title: 'What debugging means', text: ['A bug is a problem that makes a page look or behave differently than intended. Debugging means investigating the cause and making a correction.', 'Mistakes are a normal part of learning. A browser may show part of a page even when some HTML is imperfect, so check the result rather than assuming it is correct.'] },
      { title: 'Common beginner mistakes', bullets: ['Misspelled tags, such as <hedding> instead of <h1>.', 'A missing closing tag, such as opening <p> without writing </p>.', 'An incorrect path, such as linking to css/styles.css when the real file is css/style.css.', 'A missing CSS brace, which can stop a rule from being read as intended.', 'A JavaScript syntax error, such as an unclosed quote or parenthesis.'], text: ['Check the spelling, matching opening and closing tags, file names, braces, quotes, and parentheses. Fix one issue, save, and test again.'] },
      { title: 'Two browser tools to know', text: ['Developer tools are built-in browser panels for inspecting a webpage. You can usually open them with F12 or by right-clicking a page and choosing Inspect. The exact menu name can differ by browser.', 'Elements shows the page structure the browser is displaying. It can help you check whether an element exists and what text or attributes it has.', 'Console shows messages from the page, including many JavaScript errors. Read the message and file or line clue; you do not need advanced console commands for this module.'] },
      { title: 'A simple troubleshooting routine', bullets: ['Describe what you expected and what happened instead.', 'Check the relevant file name, path, and nearby code.', 'Use Elements to inspect page content or Console to read a script error.', 'Make one small change and save.', 'Refresh or repeat the action to test whether it helped.'] }
    ],
    analogy: { title: 'A mechanic diagnosing a car', text: 'A mechanic listens to what is wrong, checks likely causes, and tests a repair instead of replacing random parts. Debugging follows a similar careful process. Code is different from a car, but both are easier to fix when you gather clues before changing things.', steps: ['Describe the problem', 'Inspect useful clues', 'Test one repair'], caption: 'Investigate the cause before making a change.' },
    analogy3d: threeDAnalogy(9, 'A mechanic finding the fault', 'Inspect the car, check useful clues, make one careful repair, and test again—just like beginner-friendly debugging.'),
    guided: { title: 'Find a missing stylesheet', instructions: ['The real file is named css/style.css.', 'In the HTML, find the link whose href says css/styles.css.', 'Compare the path with the folder structure.', 'Correct the spelling, save, and refresh the browser.'], expected: 'The stylesheet path matches css/style.css, so the browser can find the file.', code: ['<link rel=\"stylesheet\" href=\"css/styles.css\">', '<!-- actual file: css/style.css -->'], note: 'To open Developer Tools, press F12 or right-click and choose Inspect. Use Elements to inspect page structure and Console to read script errors.' },
    activity: { title: 'Find the Mistake', instructions: ['Inspect the broken snippets below.', 'Find the missing HTML closing-tag slash, the incorrect stylesheet path, and the JavaScript quote error.', 'Correct each issue in your notes.', 'Explain how you would use the browser to test your corrections.'], expected: 'You found and corrected three beginner errors, and can describe how you would retest the page.', hint: 'Compare opening and closing tags, then check every quote and each folder/file name.', code: ['<h1>My Page<h1>', '<link rel=\"stylesheet\" href=\"css/styles.css\">', 'const button = document.querySelector(\"#hello);'], solution: ['<h1>My Page</h1>', '<link rel=\"stylesheet\" href=\"css/style.css\">', 'const button = document.querySelector(\"#hello\");'] },
    checks: [
      { question: 'What is debugging?', answer: 'Finding and correcting the cause of a problem in a program or webpage.' },
      { question: 'Which Developer Tools panel shows JavaScript messages and errors?', answer: 'The Console panel.' },
      { question: 'What is a good next step after changing a suspected error?', answer: 'Save the file and test again by refreshing or repeating the action.' }
    ]
  },
  {
    title: 'Build Your First Mini Website: My First Website',
    description: 'Create a personal introduction page with HTML, CSS, and a working button.',
    time: '35 min',
    definition: 'An interactive website combines structured HTML, styled CSS, and JavaScript behavior into a page a visitor can use.',
    summary: 'Your mini website brings together organized files, HTML content, CSS styling, JavaScript interaction, and careful browser testing.',
    story: 'A friend asks for a simple personal website with an introduction, a few interests, and a button that welcomes visitors. You already know how browsers display pages and what HTML, CSS, and JavaScript each contribute. Now you can bring those parts together.',
    objectives: [
      'Organize the project files into the requested folders.',
      'Create a page with a heading, introduction, three interests, a button, and a message area.',
      'Style the background, fonts, heading, spacing, and button with CSS.',
      'Use JavaScript to update the message after a button click.',
      'Preview, test, and personalize the finished page.'
    ],
    sections: [
      { title: 'Step 1 — Organize your project', text: ['Create this folder structure. index.html is at the top level; the stylesheet and script live in their own folders.', 'Use the file names exactly as shown. Paths in index.html are relative to that file.'] , code: ['MyWebsite/', '  index.html', '  css/', '    style.css', '  js/', '    script.js'] },
      { title: 'Step 2 — Write index.html', code: ['<!doctype html>', '<html lang=\"en\">', '<head>', '  <meta charset=\"UTF-8\">', '  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">', '  <title>My First Website</title>', '  <link rel=\"stylesheet\" href=\"css/style.css\">', '</head>', '<body>', '  <main class=\"card\">', '    <h1>About Me</h1>', '    <p>Hi! I am learning how to create websites.</p>', '    <h2>My interests</h2>', '    <ul>', '      <li>Music</li>', '      <li>Reading</li>', '      <li>Football</li>', '    </ul>', '    <button id=\"hello\" type=\"button\">Say hello</button>', '    <p id=\"message\" aria-live=\"polite\">Click the button for a message.</p>', '  </main>', '  <script src=\"js/script.js\"></script>', '</body>', '</html>'], text: ['Save this code in MyWebsite/index.html. The stylesheet path goes into css, and the script path goes into js. The viewport line helps the layout use the device width on phones. The message area uses aria-live so assistive technology can announce its update.'] },
      { title: 'Step 3 — Write css/style.css', code: ['body {', '  margin: 0;', '  padding: 2rem;', '  font-family: Arial, sans-serif;', '  color: #17324d;', '  background-color: #eaf3ff;', '}', '', '.card {', '  max-width: 38rem;', '  margin: 2rem auto;', '  padding: 2rem;', '  background-color: white;', '  border-radius: 1rem;', '}', '', 'h1 { color: #155eaa; }', '', 'button {', '  padding: 0.7rem 1rem;', '  color: white;', '  background-color: #176fdf;', '  border: 0;', '  border-radius: 0.5rem;', '  cursor: pointer;', '}'], text: ['Save this code as MyWebsite/css/style.css. The body rule styles the page background and text. The card rule limits its width and adds spacing. The h1 rule styles the main heading, and the button rule makes the control easier to recognize.'] },
      { title: 'Step 4 — Write js/script.js', code: ['const button = document.querySelector(\"#hello\");', 'const message = document.querySelector(\"#message\");', '', 'button.addEventListener(\"click\", function () {', '  message.textContent = \"Hello! Thanks for visiting my website.\";', '});'], text: ['Save this code as MyWebsite/js/script.js. The first two lines find the button and message using their matching HTML ids. The event listener waits for a click, then changes the message text.'] },
      { title: 'Step 5 — Open, test, and personalize', bullets: ['Open MyWebsite/index.html in your browser.', 'Check that the background, text, heading, spacing, and button are visible.', 'Click Say hello and confirm the message changes.', 'If the style is missing, check css/style.css and its href path.', 'If the button does nothing, check js/script.js, the script path, and the element ids. Use Developer Tools and the Lesson 09 troubleshooting steps if needed.', 'Change the introduction, interests, colors, and button message to make the page your own.'], text: ['A working website has the expected HTML content, the connected CSS and JavaScript files, and a button that updates the page.'] }
    ],
    analogy: { title: 'Build a simple product from parts', text: 'Think of your website like a small product assembled from parts: HTML describes its pieces, CSS finishes its appearance, and JavaScript adds a response. The folders keep those parts organized. The analogy is not exact, because code describes how the browser builds and runs the page.', steps: ['Structure with HTML', 'Appearance with CSS', 'Interaction with JavaScript'], caption: 'The connected files work together as one small website.' },
    analogy3d: threeDAnalogy(10, 'A website assembled from parts', 'Bring HTML structure, CSS styling, and JavaScript behavior together to make a small interactive page.'),
    guided: { title: 'Follow the mini-project steps', instructions: ['Create MyWebsite with index.html, css/style.css, and js/script.js.', 'Copy each complete sample into the file named in its section.', 'Save all three files and check that every path and id matches.', 'Open index.html in your browser.', 'Click Say hello and confirm the message changes.', 'If an error appears, inspect the Console and check file paths.', 'Customize your introduction, interests, colors, and message.'], expected: 'A personal introduction website with a list of three interests, basic styling, and a working interactive button.', note: 'The sample image folder is not needed for this project; you can add images later using the Lesson 08 path pattern.' },
    activity: { title: 'Final Mini Project — My First Website', instructions: ['Create the MyWebsite project folder.', 'Create index.html, css/style.css, and js/script.js in the correct folders.', 'Write the HTML structure with the heading, introduction, interests, button, and message area.', 'Apply the requested background, fonts, heading style, spacing, and button style in CSS.', 'Add JavaScript so clicking the button updates the message.', 'Open index.html in a browser.', 'Click the button and confirm the message changes.', 'Troubleshoot any missing style, file, or interaction using the previous lesson.', 'Customize the content and visual style.'], expected: 'A correctly organized and working personal website that meets the HTML, CSS, JavaScript, and project requirements.', hint: 'Check the CSS and JavaScript paths from index.html: css/style.css and js/script.js.' },
    checks: [
      { question: 'Which technology describes the content and structure of a webpage?', answer: 'HTML.' },
      { question: 'Which technology controls colors, fonts, and spacing?', answer: 'CSS.' },
      { question: 'Which technology can respond to a button click?', answer: 'JavaScript.' },
      { question: 'In index.html, what does css/style.css tell the browser?', answer: 'Start beside index.html, open the css folder, and load style.css.' },
      { question: 'What is a good first approach when your page does not work as expected?', answer: 'Describe the problem, inspect the relevant code or browser clue, make one small correction, save, and test again.' }
    ],
    completion: {
      message: 'When you complete the project and meet the criteria below, you will have moved from recognizing webpage parts to building and testing your own interactive mini website.',
      skills: ['Explain how a browser displays website files.', 'Distinguish HTML structure, CSS presentation, and JavaScript behavior.', 'Organize a project and connect files with relative paths.', 'Create, inspect, and troubleshoot a beginner website.'],
      requirements: ['HTML: main heading, introduction, at least three interests, button, and message area.', 'CSS: background color, font styling, heading styling, spacing, and button styling.', 'JavaScript: button click updates a message.', 'Project: organized files, working connections, and a website that opens in a browser.'],
      criteria: ['All required content is present.', 'The stylesheet and script load from their folders.', 'The button changes the message when clicked.', 'The learner has opened and tested the page and can describe one troubleshooting step.', 'All 10 lesson completion controls are marked complete.'],
      next: 'Next: Module 02 — HTML5 Structure and Content. You will build on these foundations by learning more about semantic elements, accessible structure, media, and forms.'
    }
  }
];
