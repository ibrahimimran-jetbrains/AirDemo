# AirDemo

A minimal "Hello, World!" single-page app built with [React](https://react.dev/) 19 and [Vite](https://vite.dev/) 8. It exists as a demo project for JetBrains Air — small enough to read end to end, but a real build with linting, a dev server, and a production bundle.

The app renders one screen: a spinning React logo, a heading, and a hint to edit `src/App.jsx`. There is no router, no state management, and no backend.

## Prerequisites

- **Node.js `^20.19.0` or `>=22.12.0`** — required by Vite, Oxlint, and `@vitejs/plugin-react`. Older versions will fail to start.
- npm (ships with Node). No other package manager is configured; `package-lock.json` is committed, so `npm ci` gives reproducible installs.

## Getting started

```bash
npm install
npm run dev
```

The dev server starts on [http://localhost:5173](http://localhost:5173) and supports Hot Module Replacement — edit `src/App.jsx` and the page updates without a reload. Pass `--host` to expose it on your network.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with HMR on port 5173 |
| `npm run build` | Produce a production build in `dist/` |
| `npm run preview` | Serve the built `dist/` output locally |
| `npm run lint` | Lint the project with [Oxlint](https://oxc.rs) |

## Project layout

```
index.html          Entry HTML; loads src/main.jsx
vite.config.js      Vite config — only the React plugin
.oxlintrc.json      Lint rules (react + oxc plugins)
src/main.jsx        Mounts <App /> into #root in React StrictMode
src/App.jsx         The Hello World component
src/index.css       Design tokens (light/dark) and base element styles
src/App.css         Layout and styles specific to <App />
src/assets/         Assets imported from JS (bundled and hashed)
public/             Static assets served as-is at the site root (favicon.svg)
```

The distinction between `src/assets/` and `public/` matters: files imported from JavaScript (like `react.svg`) go in `src/assets/` and get content-hashed filenames at build time, while `public/` files are copied verbatim and referenced by absolute path (`/favicon.svg`).

## Styling conventions

Styling is plain CSS with custom properties — no preprocessor, no CSS-in-JS, no utility framework.

- Tokens are defined on `:root` in `src/index.css`: `--text`, `--text-h`, `--bg`, `--border`, `--code-bg`, plus `--sans` and `--mono`. **Prefer these over hard-coded values** so new UI stays theme-correct.
- Light and dark themes are automatic via `prefers-color-scheme`; the dark overrides live in the same file. There is no manual theme toggle.
- Type scale and layout shrink at `max-width: 1024px`.
- The logo animation is disabled under `prefers-reduced-motion: reduce`. Honor that pattern for any motion you add.

## Building for production

```bash
npm run build    # outputs static files to dist/
npm run preview  # serve dist/ locally to check the real build
```

`dist/` is a fully static bundle (HTML, hashed CSS/JS/SVG) and can be hosted by any static file server or CDN — no server-side runtime is needed. `dist/` and `node_modules/` are gitignored.

## Notes for contributors

- **No test suite is configured.** There is no test runner, script, or CI workflow in this repository. `npm run lint` plus `npm run build` are the only automated checks available — run both before opening a pull request.
- Lint rules currently enforced: `react/rules-of-hooks` (error) and `react/only-export-components` (warn, constant exports allowed). Both pass on a clean checkout.
- The project is ESM-only (`"type": "module"` in `package.json`) and uses plain `.jsx` — no TypeScript compilation step, though React type packages are installed for editor support.

---

Produced by Air Automation. Name: IssueAutomation / Run: https://air.jetbrains.cloud/org/7b050a1a-9f88-a8c5-abd3-29d0c8a05e2d/automations/9760380d-c106-4941-ae09-a1ccbe7eba2d?run=c7ab22f4-fa3a-4a54-9164-803d9f096772
