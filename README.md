# Daymark

A personal task manager for 5COSC026W. The initial React and TypeScript shell supports Home, Tasks and a missing-page fallback. The task list is still under development.

## Run locally

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev` and follow the printed URL including `/acd-personal-task-manager/`. Run `npm run build` to type-check and build, then `npm run preview` to inspect the production bundle.

Vite uses the repository path for assets. HashRouter keeps the route after the hash so browser refreshes request the same HTML file on GitHub Pages.

## AI use

OpenAI Codex reviewed the brief, planned the milestones and generated the initial configuration, React shell and styling. All code in this initial version was AI-assisted.

## Data and checks

Each record in `public/data/tasks.json` has a unique string ID, a title, a priority (low, medium or high) and a boolean completion flag. Run `npm test` to execute the Vitest data checks once in Node. GitHub Actions runs the tests and build before publishing the [Pages preview](https://zbluearrow.github.io/acd-personal-task-manager/) from main.
