**Master README — EXP3 Experiments**

<img width="1680" height="1050" alt="Screenshot 2026-02-03 at 10 13 40" src="https://github.com/user-attachments/assets/acb9ca95-bd07-4b0b-9cf1-56489c2dd750" />
<img width="1680" height="1050" alt="Screenshot 2026-02-03 at 10 50 41" src="https://github.com/user-attachments/assets/9604a166-b989-4b3c-8238-b8848c1315f9" />
<img width="1680" height="1050" alt="Screenshot 2026-02-03 at 15 00 48" src="https://github.com/user-attachments/assets/491c3646-b93c-4ca9-aedb-b94bb34b7d11" />
<img width="1680" height="1050" alt="Screenshot 2026-02-03 at 15 00 56" src="https://github.com/user-attachments/assets/dd3a924b-bcca-4f8e-b118-7a1411580e19" />


This repository contains three separate experiment projects for comparison and evaluation. Each project is a small Vite + React app located in its respective folder.

**Projects**
- **EXP3A**: A Vite React experiment. See [EXP3A](EXP3A) for source.
- **EXP3B**: A Vite React experiment with additional components. See [EXP3B](EXP3B).
- **EXP3C**: A Vite React experiment focused on dashboard/profile pages. See [EXP3C](EXP3C).

**Requirements**
- **Node.js**: v16+ recommended (LTS). Use `node -v` to check.
- **Package manager**: `npm` (bundled with Node) or `pnpm`/`yarn` if you prefer.

**Quick Start (each project)**
Run these commands per project folder (replace `EXP3x` with `EXP3A`, `EXP3B`, or `EXP3C`):

```bash
cd EXP3A
npm install
npm run dev
```

Typical npm scripts available (check each project's `package.json`):
- `npm run dev` — start development server (Vite)
- `npm run build` — produce production build
- `npm run preview` — preview production build locally

**Project-specific notes**
- [EXP3A](EXP3A): Core experiment; open `src/App.jsx` and `src/pages` to inspect layout and routing.
- [EXP3B](EXP3B): Includes `components/NavBar.jsx`; check `src/pages` for content organization.
- [EXP3C](EXP3C): Contains `components/Navbar.jsx` and `pages/Dashboard.jsx`/`Profile.jsx`; styles are colocated alongside components.

**Common Development Commands**

From the workspace root you can run commands per-project using `npm --prefix`:

```bash
npm --prefix EXP3A run dev
npm --prefix EXP3B run dev
npm --prefix EXP3C run dev
```

To install dependencies for all projects (run once from root):

```bash
npm --prefix EXP3A install && npm --prefix EXP3B install && npm --prefix EXP3C install
```

**Linting / Formatting**
Each project may include its own lint/format config. Check each `package.json` and `eslint.config.js` in the project folders.

**Troubleshooting**
- If a dev server fails to start, delete `node_modules` and reinstall: `rm -rf node_modules && npm install` inside the project folder.
- If ports collide, Vite will ask to switch; accept or stop the other process.

**Next Steps / Suggestions**
- Add a short README inside each project folder with project-specific notes and screenshots.
- Centralize shared components into a `packages/shared` folder if you plan to reuse UI across experiments.

**Contact**
If you want me to extend any of these READMEs or add CI scripts, tell me which project to work on next.
