# Anchor

Modern Windows desktop app scaffold using Electron, React, Vite, and TypeScript.

The current app is intentionally minimal. It sets up the structure for future session inputs such as screenshots, keyboard activity, audio, and other collectors, plus outputs such as summaries, action items, and reminder pop-ups.

## Structure

- `backend/` - Electron main process, preload bridge, IPC contracts, and future native/session services.
- `frontend/` - React renderer app.
- `shared/` - Cross-process types and constants.

## Commands

```bash
npm install
npm run dev
npm run build
npm start
```

## Trying the App

Prerequisites:

- Node.js 18 or newer.
- Windows PowerShell, Command Prompt, or a terminal inside VS Code.

From the project root:

```bash
npm install
npm run dev
```

`npm run dev` starts the TypeScript backend compiler, the Vite renderer dev server, and Electron together. Keep that terminal open while using the app. The Vite URL is only the renderer; use the Electron window for the full desktop app because the secure preload bridge is only available there.

For a production-style local run:

```bash
npm run build
npm start
```

`npm run build` writes the Electron main/preload files and the React renderer into `dist/`. `npm start` launches Electron from those built files, so run the build again after source changes.

Useful checks:

```bash
npm run typecheck
npm run lint
npm run build
```

If Electron does not open, verify that `node_modules/` exists, rerun `npm install`, then run `npm run build` before `npm start`.

## Expansion Points

- Add input collectors in `backend/src/services/input`.
- Add summarization/session orchestration in `backend/src/services/session`.
- Add renderer-facing APIs in `backend/src/preload.ts` and matching types in `shared`.
- Add reminder UI and workflows in `frontend/src`.
