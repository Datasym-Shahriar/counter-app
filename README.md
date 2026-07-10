# react-ts-template

A minimal React + TypeScript starter (Vite 8, React 19, oxlint, Prettier).

## Starting a new project

1. Copy this whole folder and rename it (e.g. `my-first-app`)
2. Open a terminal in the new folder
3. Run:

```
npm install
npm run dev
```

4. Open http://localhost:5173 in your browser
5. Edit `src/App.tsx` — the browser updates as you save

## Scripts

| Command           | What it does                          |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Start the dev server (use this daily) |
| `npm run build`   | Type-check + build for production     |
| `npm run lint`    | Check code for common mistakes        |
| `npm run format`  | Auto-format all files with Prettier   |
| `npm run preview` | Preview the production build          |

## Where things live

- `index.html` — the single HTML page; loads `src/main.tsx`
- `src/main.tsx` — entry point; mounts `<App />` into the page
- `src/App.tsx` — your app's root component. Start here.
- `src/index.css` — global styles
- `vite.config.ts`, `tsconfig*.json`, `.oxlintrc.json`, `.prettierrc.json` — tooling config; you rarely need to touch these

## Tip

Rename the `"name"` field in `package.json` to match each new project.
