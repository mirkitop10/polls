# Poll application

Starter template with Vite, HTML, CSS and JavaScript utilities.

## Getting started

```sh
npm install
cp .env.example .env
npm run dev
```

In `.env`, replace `https://example.com` with `https://poll.onivers.com`, without a trailing slash. Restart Vite after changing it. The `.env` file is ignored by Git.

## Project structure

- `index.html`: views, forms and HTML templates.
- `src/main.js`: application logic (navigation, API calls, voting and poll creation).
- `src/polls.css`: provided styles.
- `src/config.js`: API URL from the environment.
- `src/utils/dom.js`: DOM helpers.
- `src/utils/messages.js`: `showMessage(selector)` and `hideMessages()` toggle feedback messages defined in HTML.
- `src/utils/polls.js`: `renderPolls(polls)`, `renderPoll(poll)`, `updatePoll(poll)` and `disableVote()` handle templates and results; navigation and API calls are left to the application.
- `src/utils/fetch.js`: `loadJson`, `loadJsonUrls` and `postJson`.
- `src/utils/uuid.js`: UUID generation; localStorage persistence is part of the assignment.
- `src/assets/`: logo and favicon.

## Build

`npm run build` generates the production files in `dist/`.
`npm run preview` serves them locally.
