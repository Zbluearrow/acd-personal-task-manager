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

## Features

- Simulated sign-in with a protected task area and sign-out.
- Task data loaded from a dedicated service with loading, error, retry and empty states.
- Search by task title, task details and a not-found route.
- Create and edit forms with controlled inputs, inline validation and disabled invalid submission.
- Confirmed deletion, immediate in-memory updates and feedback after each operation.
- Responsive Home and Tasks layouts with shared typed UI components, keyboard-friendly controls and ARIA labels.

## How task data works

The starting tasks are fetched from `public/data/tasks.json` through `src/services/tasks.ts`. Zustand in `src/stores/taskStore.ts` owns the current in-memory list. Creating, editing and deleting a task update that list immediately, and the pages show a short status message after each operation.

This is deliberately frontend-only. There is no backend, database or real authentication service. The simulated sign-in token is held in memory by `src/stores/authStore.ts`; it is not written to localStorage, sessionStorage or cookies. Signing out or reloading removes the session. Reloading also fetches the original JSON again: CRUD changes are session-only and are not persisted.

## State and security decisions

- Global task and authentication state uses Zustand because several routes need the same session and task list.
- Form fields and search text use React `useState` because they only belong to one screen.
- The app renders user-entered task titles as React text, not with `dangerouslySetInnerHTML`. This avoids an unnecessary HTML injection path, but it is not a substitute for a server-side security review.
- The demo has no server, real identity provider, durable storage or authorization boundary. It should not be used for sensitive data.

## Checks and deployment

Run `npm test` for the Vitest checks and `npm run build` for the TypeScript and Vite production build. GitHub Actions runs both commands before publishing the [live Daymark site](https://zbluearrow.github.io/acd-personal-task-manager/).

The public repository is the source of truth for code and automated checks. Keep personal screenshots and other private coursework evidence outside the repository. For the responsive evidence, capture the live site at 375px and 1280px widths, including Home and Tasks, and record the real date and browser/device details. Do not claim a screenshot, Lighthouse result or manual check until you have actually completed it.

## AI use

OpenAI Codex was used to review the coursework brief, plan the milestone work and assist with the initial configuration, React shell, styling, features, tests and documentation. The student must review, test and explain the code and must write their own personal reflection. This disclosure describes the approximate areas of assistance; it does not claim that Codex had personal experiences or wrote the student's reflection. No personal evidence or private coursework material belongs in this public repository.
