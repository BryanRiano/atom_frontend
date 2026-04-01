# atom_frontend

Angular 17 SPA for the technical challenge: email-only sign-in / registration, task list with CRUD, responsive layout with Angular Material. Uses a **hexagonal-style** split: domain ports, application facades, HTTP adapters, and lazy-loaded feature routes.

## API contract

The UI talks to the backend over HTTPS JSON. The **authoritative OpenAPI** spec lives in the backend repository (`openapi.yaml` at repo root); keep the same `apiBaseUrl` and paths when deploying both apps separately.

Summary:

- `GET /v1/users/by-email?email=` — user lookup
- `POST /v1/users` — register (`accessToken` in body)
- `POST /v1/auth/login` — login for existing user (`accessToken`)
- `GET|POST|PATCH|DELETE /v1/tasks` — JWT required (`Authorization: Bearer …`)

## Layout

```
src/app/
  core/
    domain/           # Models + port interfaces
    application/      # AuthFacade, TaskFacade (no HttpClient)
    infrastructure/   # HTTP gateways, session token store
    guards/           # authGuard, loginGuard
    interceptors/     # Attaches Bearer for /v1/tasks
    tokens/           # InjectionTokens for ports
  features/
    login/            # Lazy route /login
    tasks/            # Lazy route /tasks
  shared/directives/  # e.g. appAutoFocus
```

## Prerequisites

- Node.js 20
- npm
- Running backend (Firebase emulator or deployed Cloud Function)

## Configuration

Edit [`src/environments/environment.ts`](src/environments/environment.ts) for local development. The default base URL matches the Functions emulator pattern:

`http://127.0.0.1:5001/<PROJECT_ID>/us-central1/api`

Replace `<PROJECT_ID>` with the value from your Firebase project (same as `.firebaserc`).

Production builds replace this file with [`src/environments/environment.prod.ts`](src/environments/environment.prod.ts) — set `apiBaseUrl` to your live function URL, e.g. `https://us-central1-<PROJECT>.cloudfunctions.net/api`.

## Scripts

| Command | Description |
|--------|-------------|
| `npm start` | Dev server (http://localhost:4200) |
| `npm run build` | Production build → `dist/atom-frontend/browser` |
| `npm test` | Karma + Chrome (use `ng test --browsers=ChromeHeadless` in CI) |

## Firebase Hosting (optional)

1. `cp .firebaserc.example .firebaserc` and set the project id.
2. `npm run build`
3. `firebase deploy --only hosting`

Ensure **CORS** on the API includes your Hosting origin (`https://<project>.web.app`).

## CI

GitHub Actions runs `npm ci`, `ng build`, and headless tests on push/PR (see `.github/workflows/ci.yml`).
