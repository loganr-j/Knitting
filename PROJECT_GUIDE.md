# Expo Boilerplate Guide

This document describes the current folder structure and recommended
best practices for this Expo app.

## Folder Structure

```
expo-boilerplate/
  app/                    App routes and screens (expo-router)
    _layout.tsx           Root layout and navigation setup
    +html.tsx             Web HTML shell for Expo Router
    +not-found.tsx        404 screen for unmatched routes
    details.tsx           Details screen route
    index.tsx             Home screen route
  assets/                 App icons, splash, and static assets
  components/             Shared UI components
  store/                  App state management
  utils/                  Shared utilities (e.g., Supabase client)
  app.json                Expo app configuration
  babel.config.js         Babel config
  cesconfig.jsonc         Cursor/IDE config
  eslint.config.js        ESLint config
  global.css              Global styles (NativeWind / web)
  metro.config.js         Metro bundler config
  nativewind-env.d.ts     NativeWind type declarations
  tailwind.config.js      Tailwind / NativeWind config
  tsconfig.json           TypeScript config
  package.json            Scripts and dependencies
```

## Best Practices

### Routing and Screens

- Keep route files in `app/` and prefer small screens that compose
  reusable components from `components/`.
- Use descriptive route names and keep the `app/` folder shallow. If
  routes grow, introduce folders for logical sections.
- Keep layout logic in `app/_layout.tsx` and avoid heavy UI in layouts.

### Components

- Place reusable UI in `components/` and keep them presentational when
  possible. Pull data and state into screens or hooks.
- Prefer small components with clear props and avoid coupling to global
  state unless necessary.

### State and Data

- Keep shared state in `store/` and isolate network clients in `utils/`.
- Create small wrappers for data access (e.g., Supabase helpers) instead
  of calling APIs directly from components.

### Styling

- Use `global.css` and `tailwind.config.js` for shared styling tokens.
- Prefer consistent spacing and typography tokens; avoid ad-hoc values.

### Configuration and Environment

- Keep `app.json` as the source of truth for platform settings, and
  update `android.package` and `ios.bundleIdentifier` as needed.
- Use `.env` for secrets; never commit real credentials.

### Auth Setup Notes

- Supabase email/password and Google OAuth are used on the You tab.
- Add the app redirect URL to Supabase Auth settings:
  `expo-boilerplate://auth/callback`
- For web, also add the web redirect URL:
  `http://localhost:8081/auth/callback` (adjust if your dev server differs).
- Enable Google provider in Supabase and configure client ID/secret.

### Quality and Tooling

- Run linting regularly: `npm run lint` (if configured).
- Keep dependencies updated, and remove unused packages.

### Assets

- Store icons and splash images in `assets/` and keep sizes consistent
  with Expo recommendations.

