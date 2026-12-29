# Daymark

Daymark is a frontend-only personal task manager for 5COSC026W. It uses React, TypeScript, Zustand and a static JSON dataset. The current flow supports sign-in simulation, task loading and search, task details, creation, editing and confirmed deletion.

## Run locally

Use Node.js 24 and npm:

```bash
npm ci
npm run dev
npm test
npm run build
```

Vite uses the repository path for assets. HashRouter keeps the route after the hash so browser refreshes request the same HTML file on GitHub Pages.

## How task data works

The starting tasks are fetched from `public/data/tasks.json` through `src/services/tasks.ts`. Zustand in `src/stores/taskStore.ts` owns the current in-memory list. Creating, editing and deleting a task update that list immediately, and the pages show a short status message after each operation.

This is deliberately frontend-only. There is no backend, database or real authentication service. The simulated sign-in token is held in memory, so signing out or reloading removes the session. Reloading also fetches the original JSON again: CRUD changes are session-only and are not persisted.

## Checks and deployment

Run `npm test` for the Vitest checks and `npm run build` for the TypeScript and Vite production build. GitHub Actions runs both commands before publishing the [live Daymark site](https://zbluearrow.github.io/acd-personal-task-manager/).

## AI use

OpenAI Codex was used to review the coursework brief, plan the milestone work and assist with the initial configuration, React shell, styling and feature implementation. The student should review, test and explain the code and should write their own personal reflection. No personal evidence or private coursework material belongs in this public repository.
