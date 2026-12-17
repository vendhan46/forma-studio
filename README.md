# FORMA Studio
Responsive architecture and interior design concept website. React 18, Vite and Lucide icons.

## Run
Requires Node.js 22.12+ (verified with Node.js 24).
    npm install
    npm run dev
Open http://localhost:5192.
    npm run build
    npm run preview

## Features
Project filters and detail dialogs, expandable services, mobile navigation, and a validated project brief with review, editing and text-file download. Native modal dialogs, visible keyboard focus, reduced-motion support and responsive layouts.

The brief runs entirely in browser memory. It is not submitted, saved or emailed.

## Editing
- src/data.js: projects and services
- src/App.jsx: page content
- src/Brief.jsx: project brief
- src/styles.css: design

All studio and project content is fictional. Unsplash photographs are illustrative mood imagery, not actual commissioned projects. Photos and Google Fonts require internet access; system font fallbacks are provided. Replace sample content and host approved assets before production. Connect an enquiry backend if needed.
## Browser verification
Run npm run dev in one terminal, then node check-browser.mjs in another. Requires installed Google Chrome. Screenshots are saved in artifacts/.
