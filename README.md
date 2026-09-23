# AirDemo

[العربية](README.ar.md) · [Español](README.es.md)

A minimal "Hello World" application built with [React](https://react.dev/) 19 and [Vite](https://vite.dev/).

## Getting started

```bash
npm install
npm run dev
```

The dev server prints a local URL (default [http://localhost:5173](http://localhost:5173)) and supports Hot Module Replacement — edit `src/App.jsx` and the page updates without a reload.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Produce a production build in `dist/` |
| `npm run preview` | Serve the built `dist/` output locally |
| `npm run lint` | Lint the project with [Oxlint](https://oxc.rs) |

## Project layout

```
index.html        Entry HTML; loads src/main.jsx
src/main.jsx      Mounts <App /> into #root in React StrictMode
src/App.jsx       The Hello World component
src/index.css     Design tokens (light/dark) and base element styles
src/App.css       Layout and styles specific to <App />
public/           Static assets served as-is at the site root
```

Styling uses plain CSS with custom properties defined in `src/index.css`. Light and dark themes are handled automatically via `prefers-color-scheme`, so prefer the existing tokens (`--text`, `--text-h`, `--bg`, `--border`, `--code-bg`) over hard-coded colors.
