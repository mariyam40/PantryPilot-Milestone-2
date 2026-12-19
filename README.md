# PantryPilot

A responsive kitchen workspace that helps home cooks plan meals around ingredients they already own.

## Problem and inspiration

[TastyPlan on Product Hunt](https://www.producthunt.com/products/tastyplan) demonstrates demand for personalized meal planning and shopping support. PantryPilot focuses on a small household pantry, showing ingredient matches and turning selected recipes into a weekly plan and grocery list.

## Features

- Overview with pantry and planning counts
- Add, edit and remove pantry ingredients
- Browse starter recipes and search TheMealDB
- Plan meals by weekday and build a checklist from recipe ingredients
- Generate practical meal ideas from pantry contents using OpenAI
- Local browser storage for pantry, plans and shopping lists
- Responsive navigation and layouts

## Run locally

Requirements are Node.js 20 or newer and npm.

1. Run `npm install`.
2. Copy `.env.example` to `.env.local` and set `OPENAI_API_KEY` to your own OpenAI API key. The optional `OPENAI_MODEL` defaults to `gpt-4o-mini`.
3. Run `npm run dev`.
4. Open http://localhost:3000.

The app works without an API key for pantry management, planning and recipe search. AI generation requires a configured key and provider access. API usage may incur charges.

## Architecture

- `app/` contains Next.js routes and the server endpoint for AI suggestions.
- `components/Store.jsx` provides shared state with React Context, hooks and local storage.
- `components/Workspace.jsx` contains reusable navigation, cards, forms and views.
- `lib/data.js` contains starter recipes and pantry data.
- Tailwind CSS is loaded through PostCSS and used alongside responsive styles in `app/globals.css`.

TheMealDB search uses its public development endpoint. Recipe data is fetched on demand. Starter recipe images are local assets. Data is stored per browser and is not synchronized across devices.

## Deployment

Push the project to a GitHub repository, then import it into Vercel. Set `OPENAI_API_KEY` and optionally `OPENAI_MODEL` in the project's environment settings and deploy. The production build command is `npm run build`.

## Submission

Include your GitHub repository URL, deployed URL and screenshots of the overview, pantry and recipe discovery pages. Capture screenshots from the deployed app after configuring AI access.

