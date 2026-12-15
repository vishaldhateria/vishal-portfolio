# Vishal Dhateria — portfolio

Plain HTML, CSS and JS. No build step.

- `index.html` — page structure and static copy
- `app.js` — content: `CAPABILITIES`, `ROLES` (experience slider), `PROJECTS`, `SKILLS`, `PRINCIPLES`.
  Set `CONTACT_EMAIL` at the top to switch Contact from LinkedIn to "email + copy email".
- `styles.css` — design system (paper/ink/night palette, Archivo + Geist Mono)
- `assets/portrait.png` — cut-out portrait (background removed with macOS Vision); replace with any transparent PNG

Preview: `python3 -m http.server 8811` then open http://localhost:8811

## Content and pages

- `content.js` holds all text, project data and the colour palettes (`PALS`). `app.js` is behaviour only.
- Case-study pages (`projects/*.html`) and `now.html` are generated from `content.js`. After editing it, run:

      node scripts/build-pages.mjs
