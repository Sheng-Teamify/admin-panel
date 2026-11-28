# Teamify Admin

Admin panel for Teamify, built with React, TypeScript, Vite and Tailwind CSS.

## Scripts

```bash
npm install
npm run dev       # start the dev server
npm run build     # type check and build to dist/
npm run lint      # lint the source
npm test          # run unit tests
```

## Structure

```
src/
  components/   shared UI, layout and feedback components
  data/         seed data used until the API is connected
  features/     one folder per screen (auth, dashboard, users, businesses, reports, settings)
  lib/          small helpers
  store/        state stores
  types/        domain models
```

Demo login: `admin@teamify.app` with any password of 8 or more characters.
