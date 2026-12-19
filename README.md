# mramos.dev

My personal website, built with [React](https://react.dev/) and [Blueprint](https://blueprintjs.com/), bundled with [Vite](https://vite.dev/), and hosted on Firebase Hosting.

## Getting started

Use the Node version in `.nvmrc` (the current LTS release line, Node 24):

```bash
nvm use
npm install
```

## Available scripts

### `npm start`

Runs the app in development mode at [http://localhost:3000](http://localhost:3000). The page reloads as you edit.

### `npm test`

Runs the tests with [Vitest](https://vitest.dev/) in watch mode. `npm run test:ci` runs them once, as CI does before every build.

### `npm run lint`

Checks the code with [ESLint](https://eslint.org/) (configured in `eslint.config.js`). CI runs it before every build.

### `npm run build`

Type-checks the project, then builds it for production into the `build` folder, which Firebase Hosting serves.

### `npm run preview`

Serves the production build locally so you can check it before deploying.

## Releasing

The site's version comes from `version` in `package.json` and is shown in the About dialog. Bump it (for example with `npm version minor --no-git-tag-version`) in any change you deploy, so the live site shows which release it's running.

## Deployment

GitHub Actions deploys the site to Firebase Hosting:

- Every pull request gets a preview channel, linked in a comment on the PR, that expires after 2 days.
- Every push to `main` deploys to the live site.
- Dependabot PRs (and PRs from forks) run the lint, test and build checks but skip the preview deploy, because GitHub doesn't give them the Firebase credentials.

Security headers, including the Content Security Policy, are set in `firebase.json`. The policy only allows scripts, styles and other resources from the site itself, so loading anything from another domain (fonts, analytics, embeds) means adding that domain to it.
