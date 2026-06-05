# Enterprise-style feature architecture (minimal demo)

This app is organized for **long-term scaling**: features own their UI, logic, and data access; shared code lives in clearly named top-level layers under `src/`.

## Folder tree (high level)

```text
app/                      # Expo Router: root/auth/app navigators only (thin)
src/
  config/                 # Environment + runtime config
  theme/                  # Tokens + ThemeProvider (light/dark ready)
  services/               # Shared data layer (Axios client, interceptors)
  components/             # Shared UI primitives
  hooks/                  # Cross-feature hooks (e.g. hydration fallback)
  navigation/             # Route documentation / linking helpers
  store/                  # Barrel exports for Zustand stores
  utils/                  # Shared utilities (errors, etc.)
  auth/                   # Feature: authentication
  dashboard/              # Feature: dashboard
  profile/                # Feature: profile
```

Each feature follows the same internal shape:

```text
feature/
  screens/
  components/
  hooks/
  services/
  types/
  utils/
  state/
  constants/
```

## Layers

| Layer            | Responsibility                                      |
| ---------------- | --------------------------------------------------- |
| UI               | Screens + feature/local components                  |
| Business logic   | Hooks, Zustand stores, orchestration                |
| Data             | `services/*Api.ts`, Axios client, typed responses   |
| Shared           | `src/components`, `src/theme`, `src/utils`, `src/config` |

## Libraries

- **Expo Router** — file-based routing; `app/` stays thin and imports from `src/`.
- **TypeScript** — strict mode.
- **Axios** — centralized client, interceptors, typed errors (`AppError`).
- **Zustand** — feature-scoped stores; `persist` demo for auth + profile prefs.
- **ESLint + Prettier + Husky + lint-staged** — formatting and pre-commit checks.

## Naming conventions

- **Screens**: `*Screen.tsx` in `screens/`.
- **Stores**: `useXxxStore` in `state/`.
- **API modules**: `xxxApi` object in `services/`.
- **Hooks**: `useXxx` in `hooks/`.
- **Types**: `types/index.ts` or colocated types for small features.

## Scaling guidance

- Keep **feature imports** pointing “inward” (feature code may use `src/services`, `src/theme`, etc.).
- Avoid **features importing sibling features**; lift shared contracts to `src/` or a `src/shared/` module if needed.
- Add **repositories** under `src/services` when APIs grow (API → repository → hook → screen).

## Commands

- **Web**: `npm run web`
- **Lint**: `npm run lint`
- **Format**: `npm run format`

Copy `.env.example` values into your Expo env workflow (`EXPO_PUBLIC_*`).

**Husky:** Git hooks are configured under `.husky/`. If `npm install` is run from this folder without a `.git` directory, run `git init` at your monorepo root (e.g. `E:\rn_apps`) and run `npx husky` from there, or point Husky at this app as documented in the Husky v9 docs.
