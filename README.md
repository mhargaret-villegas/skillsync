# SkillSync

SkillSync is a responsive, single-page learning dashboard built with HTML, CSS, and browser-native JavaScript modules. It has no package manager or build step.

## Run locally

Because the app uses JavaScript modules, open it through a local web server rather than directly as a `file://` page. In VS Code, use the Live Server extension, or run this command from the project folder if Python is installed:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000` in a browser.

## Project structure

- `index.html` — page shell and entry points for the styles and JavaScript.
- `assets/images/logo.svg` — supplied SkillSync brand mark.
- `css/main.css` — ordered CSS imports; shared layout and component styles are separate from page styles.
- `js/main.js` — initializes state, navigation, search, theme, and page interactions.
- `js/pages/` — page templates grouped by feature area.
- `js/data/` — Learning Module and Career Compass content.
- `js/features/` — search and page-specific interaction handlers.
- `js/router.js` and `js/state.js` — route rendering and saved browser state.

The dashboard hero illustration is inline SVG. Google Fonts load from the network with system-font fallbacks.