# Experiment-3: Multi-Page SPA Using Routing

A minimal, human-friendly presentation of the experiment instructions (Vite + React).

## What this is

- A small UI that displays the experiment title, aim, and procedure with minimal styling.
- Intended as a readable lab handout or starting point for implementing client-side routing.

## Files changed

- `src/App.jsx` — replaced the default Vite template with the experiment content.
- `src/App.css` — added minimal, accessible styles for a clean layout.

## Requirements

- Node.js 16+ (or compatible LTS)
- npm (or yarn)

## Install and run


Install dependencies:

```bash
npm install
# add the router package
npm install react-router-dom
```

Start the dev server:

```bash
npm run dev
```

Open the URL shown by Vite (usually `http://localhost:5173`).

## Notes

This project now includes a small routing example.

- Pages added: `src/pages/Home.jsx`, `src/pages/Procedure.jsx`, `src/pages/Resources.jsx`.
- The app uses `react-router-dom` and client-side navigation is wired in `src/App.jsx`.

Next steps you might want:

- Run `npm install` to install the new dependency and start the dev server.
- I can add a simple CSS active link state, or convert the pages to TypeScript if desired.
Additional UX touches in this branch:

- A small inline SVG logo and improved brand styling in the nav.
- A keyboard-visible "Skip to content" link for accessibility.
- Subtle page fade-in transition when changing routes.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
