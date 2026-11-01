# MieRide Admin — frontend

The new MieRide admin panel, replacing `MieRideAdminNew`. It talks to the NestJS API (`/api/v1`).

**What is built:**

- The app frame from the design: logo, main menu (icon rail), sub menu and top bar.
- Sign-in.
- **Workspace → Bookings**, wired to the new dispatch.
- **Helpdesk** — all seven screens of `Support-Helpdesk-Design.pdf`: Conversations (four tabs), one
  conversation, Quick replies, and Settings (Categories & routing, Teams, SLA rules).
- **Payments → User Payments**, **Growth → Geo Deals** and **Operation** (Ride Setup, Pricing Model,
  Service Areas, Driver Settings, Cancellation).

Every other menu entry, tab and detail link opens a **"coming soon"** screen until it is built.

The code is organised **by page**. Each page has an entry file, `src/pages/<page>/index.tsx`, and a
folder of the same name, `src/components/<page>/`, with that page's components and code. Layouts work
the same way. The UI is built on **Radix primitives**, styled with the design's tokens.

## Contents

- [Stack](#stack)
- [Getting started](#getting-started)
- [Scripts](#scripts)
- [Environment variables](#environment-variables)
- [Project structure](#project-structure)
- [Pages, layouts and their components](#pages-layouts-and-their-components)
- [UI components](#ui-components)
- [What is built](#what-is-built)
- [How it fits together](#how-it-fits-together)
- [Conventions](#conventions)
- [Recipe: building a coming-soon screen](#recipe-building-a-coming-soon-screen)
- [Deployment](#deployment)
- [Known gaps](#known-gaps)

## Stack

| Concern         | Library                                                                                        |
| --------------- | ---------------------------------------------------------------------------------------------- |
| Build           | Vite 8, TypeScript 6 (strict, `noUncheckedIndexedAccess`)                                      |
| UI              | React 19, Radix primitives (`radix-ui`), Tailwind CSS 4, lucide-react icons, Nunito Sans       |
| Routing         | React Router 8 (data router: lazy routes, middleware, error boundaries)                        |
| Server state    | TanStack Query 5 (devtools in development)                                                     |
| HTTP            | axios, through one shared client (`src/apis/client`)                                           |
| Client state    | Zustand 5 (the signed-in session, the selected province)                                       |
| Forms           | React Hook Form + Zod 4                                                                        |
| Toasts          | sonner                                                                                         |
| API mocks       | MSW 2: in the browser during development, in Node during tests                                 |
| Tests           | Vitest 5, Testing Library, jsdom                                                               |
| Lint and format | ESLint 10 (typescript-eslint, react-hooks with React Compiler rules, TanStack Query), Prettier |
| Packages        | pnpm, like `mieride-backend`                                                                   |

## Getting started

```sh
nvm use          # Node 24 (anything ≥ 22.22 works)
pnpm install
pnpm dev         # http://localhost:5173
```

`pnpm dev` runs against the **mock API** by default (`VITE_API_MOCKING=enabled` in `.env.development`),
so you need no backend. The password for both mock accounts is `password123`:

- `admin@mieride.test` is John Doe, a superadmin.
- `ops@mieride.test` may only use the Bookings page. Use it to see permission checks.

**Against the real NestJS API.** Create `.env.development.local` with `VITE_API_MOCKING=disabled` and
point `VITE_API_BASE_URL` at the API.

## Scripts

| Command          | What it does                                                      |
| ---------------- | ----------------------------------------------------------------- |
| `pnpm dev`       | Dev server with hot reload                                        |
| `pnpm build`     | Type-check, then build to `dist/`                                 |
| `pnpm preview`   | Serve `dist/` locally                                             |
| `pnpm typecheck` | TypeScript only                                                   |
| `pnpm lint`      | ESLint (`pnpm lint:fix` to fix what it can)                       |
| `pnpm format`    | Prettier: formats files and sorts Tailwind classes                |
| `pnpm test`      | Vitest in watch mode (`pnpm test:run` runs once)                  |
| `pnpm check`     | typecheck + lint + format check + tests. Run it before every push |

## Environment variables

`.env.example` documents every variable. Vite loads `.env`, `.env.[mode]` and `.env.[mode].local`.
Files ending in `.local` are git-ignored; put personal overrides there.

| Variable                | Required | Example                          | Purpose                                                                      |
| ----------------------- | -------- | -------------------------------- | ---------------------------------------------------------------------------- |
| `VITE_API_BASE_URL`     | yes      | `http://localhost:3000/api/v1`   | NestJS API, including `/api/v1`                                              |
| `VITE_STORAGE_BASE_URL` | yes      | `https://api.mieride.ca/storage` | Where uploaded files are served. The API returns relative paths              |
| `VITE_APP_NAME`         | no       | `MieRide Admin`                  | Tab title                                                                    |
| `VITE_API_TIMEOUT_MS`   | no       | `30000`                          | Request timeout                                                              |
| `VITE_API_MOCKING`      | no       | `enabled`                        | Development only: answer requests that have a mock handler in the browser    |
| `DEV_PROXY_TARGET`      | no       | `https://staging-api.example`    | Dev server only: proxy `/api` and `/storage` to one origin, so no CORS setup |

- Every `VITE_*` value ends up in the browser bundle. Never put a secret in one.
- `src/config/env.ts` validates them at startup. Read them from `env`, never from `import.meta.env`.
- A new variable goes in three places: `src/config/env.ts`, `src/types/env.d.ts` and `.env.example`.
- `pnpm build` stops if either required URL is missing.

## Project structure

```text
src/
├── main.tsx                 entry: font, styles, mocks (dev only), <App>
├── app/
│   ├── app.tsx              providers + router
│   ├── provider.tsx         React Query, Radix tooltips, toasts, devtools
│   ├── routes.ts            every route: path, permission, layout, lazily loaded page
│   ├── router.ts            the browser router built from routes.ts
│   └── root-layout.tsx      router plumbing: <Outlet> + scroll restoration
│
├── pages/                   ONE FOLDER PER PAGE: index.tsx is the page
│   ├── login/               sign-in
│   ├── bookings/            Workspace → Bookings (tabs; Current Group is built)
│   ├── coming-soon/         every route that isn't built yet
│   └── not-found/
├── layouts/                 ONE FOLDER PER LAYOUT: index.tsx is the layout
│   ├── app-layout/          top bar + main menu + sub menu around every signed-in page
│   └── auth-layout/         brand panel beside the sign-in page
├── components/
│   ├── login/               the login page's form, API calls, hook and form rules
│   ├── bookings/            the Bookings page's parts, API calls, hooks, utils, config
│   ├── app-layout/          the app layout's parts: brand, menus, top bar, province select
│   └── common/              components several pages use
│       ├── ui/              the Radix-based UI kit (see "UI components")
│       └── feedback/        loading, empty, error, not-found, coming-soon screens
│
│  shared code, used by more than one page:
├── apis/client/             the HTTP client every call goes through: http, ApiError, toFormData
├── auth/                    session, route guards, permissions, <Can>
├── config/                  env, paths, navigation (the menus), query keys, React Query, locale
├── types/                   types several places use: API resources, env variables
├── utils/                   cn, date and time formatting, storageUrl, setServerErrors
│
├── assets/brand/            logo mark and wordmark
├── mocks/                   the mock API (MSW), one handler file per API resource
├── styles/globals.css       Tailwind import + the design's tokens
└── testing/                 test setup and render helper
```

## Pages, layouts and their components

Every page, meaning every route, has two folders with the same name:

```text
pages/bookings/
├── index.tsx                    the page: puts the screen together; the only file the router loads
└── index.test.tsx               the page's test

components/bookings/
├── current-group-panel.tsx      the page's parts (its components) sit at the top of the folder
├── booking-groups-table.tsx
├── bookings.types.ts            types used by several files of this page
├── apis/                        the API calls this page makes, with their React Query options
├── hooks/                       the page's hooks: filters kept in the URL
├── utils/                       the page's helpers, pure functions with their own tests
└── config/                      the page's constants: tabs, page size, regions
```

- **`pages/<page>/index.tsx`** puts the screen together. It holds page-level work: the page title,
  reading route params, loading the page's data, the loading / error / empty states, and the requests
  a form sends. Keep it short; move anything bigger into `components/<page>/`.
- **`components/<page>/`** holds the rest. Create only the subfolders the page needs; a small page may
  have no components folder at all (coming soon, not found).
- **Layouts work the same way.** `layouts/<layout>/index.tsx` is the frame a group of pages renders in
  (`<Outlet />` is where the page goes), and `components/<layout>/` holds its parts.

**Where does something go?**

1. Start in the page's (or layout's) folder in `components/`.
2. When a second page needs it, move it to the shared place of the same kind:

   | Kind             | For one page                        | Shared by several pages                 |
   | ---------------- | ----------------------------------- | --------------------------------------- |
   | Component        | `components/<page>/`                | `components/common/` (`ui`, `feedback`) |
   | Hook             | `components/<page>/hooks/`          | `src/hooks/`                            |
   | API call         | `components/<page>/apis/`           | `src/apis/`                             |
   | Helper           | `components/<page>/utils/`          | `src/utils/`                            |
   | Constant, config | `components/<page>/config/`         | `src/config/`                           |
   | Type             | `components/<page>/<page>.types.ts` | `src/types/`                            |

   `src/hooks/` doesn't exist yet: create it with the first hook two pages share.

3. **Query keys always live in `src/config/query-keys.ts`**, even when only one page uses them, so any
   page can refresh another page's data without importing it.

**Pages and layouts stay independent.** The linter enforces three rules:

- Only `src/app/routes.ts` imports a page or a layout.
- A page or layout imports only its own folder in `components/` (and `components/common`).
- Everything else imports no page's or layout's folder. Inside a `components/<page>/` folder, files
  import each other with relative paths.

## UI components

`components/common/ui/` is the UI kit. Every interactive piece wraps a **Radix primitive** (from the
`radix-ui` package) and styles it with the design tokens. Radix provides keyboard support, focus
handling and ARIA.

| Component                                           | Radix primitive | Where it's used                        |
| --------------------------------------------------- | --------------- | -------------------------------------- |
| `Button` (`asChild` renders a link as a button)     | Slot            | everywhere                             |
| `Select…`                                           | Select          | province, user region                  |
| `Tabs…`                                             | Tabs            | booking status tabs                    |
| `DropdownMenu…`                                     | DropdownMenu    | account menu                           |
| `Popover…`                                          | Popover         | booking filters                        |
| `RadioGroup…`                                       | RadioGroup      | pickup date                            |
| `Tooltip…`                                          | Tooltip         | main menu labels, full addresses       |
| `Dialog…`                                           | Dialog          | every dialog; 512px wide on Helpdesk   |
| `Sheet…`                                            | Dialog          | route overview, Helpdesk team members  |
| `Collapsible…`                                      | Collapsible     | the Helpdesk's tool trace              |
| `Avatar…`                                           | Avatar          | riders, account                        |
| `Label`                                             | Label           | form fields                            |
| `Separator`                                         | Separator       | pagination                             |
| `Pagination`                                        | (Button, Label) | ‹ 1 of 12 › with "Go to page"          |
| `Input`, `Textarea`, `Badge`, `Skeleton`, `Spinner` | none            | plain elements; Radix has no primitive |

`Badge` carries six tones: `neutral`, `assured`, `saver`, and `success` / `warning` / `danger` for a
status chip. Only `danger` is filled — a breach is not a warning, and a filled amber chip beside a
filled red one makes neither of them the one to read first.

Rules:

- **Need a new widget** (dialog, checkbox, switch…)? Wrap the Radix primitive in a new file in
  `common/ui/`, the way `select.tsx` does. Don't hand-build one.
- **Style with the tokens** in `src/styles/globals.css`, not raw colours: `bg-chrome` (the dark
  frame), `bg-accent` (MieRide lime), `bg-background`, `text-muted-foreground`, `bg-assured` /
  `bg-saver` and so on.
- Toasts use sonner (`toast.success(…)`). Icons come from lucide-react only.
- Every page renders one `<h1>`. It may be visually hidden (Radix `VisuallyHidden`), as on Bookings,
  where the design has no visible title. A status screen inside a page, like a tab that is coming soon,
  gets `embedded`: its heading is then an `<h2>`.

## What is built

### The frame (`layouts/app-layout`)

- **Brand, top left:** the logo on a lime tile and the MIE RIDE wordmark.
- **Top bar:**
  - The greeting ("Good Morning, John Doe") and the clock, both on Toronto time
    (`src/config/locale.ts`).
  - The province select, loaded from `GET /admin/provinces` and remembered in the browser.
  - Notifications and the account menu (Profile, Sign out).
- **Main menu:** Dashboard, Workspace, Helpdesk, Payments, Directory, Outreach, Growth, Operation and
  Administration. The section of the current page is lime.
- **Sub menu:** the current section's pages. Workspace has Bookings, Driver Availability and Out of Area.

The menus come from `src/config/navigation.ts`. Add a section or a page there.

### Workspace → Bookings

- **Tabs:** Upcoming Group, Current Group, Assigned, Accepted, Manual, Missed, Enroute, Hold, Completed
  and Cancelled. They come from `components/bookings/config/booking-tabs.ts`, each with its permission
  from the `permissions` table (Hold has none yet). Tabs the admin may not view are hidden. Only
  **Current Group** is built; the others say "coming soon".
- **Current Group** lists today's and tomorrow's pooled groups:
  - **Endpoint:** `POST /admin/groups/search` with `group_type: "current"`, ported from Laravel
    `get-sharing-booking-group`. It refreshes every 30 s.
  - **Paging:** in the URL. Pages come from the API.
  - **Pickup date filter:** sent to the API as `booking_date`. The dates offered come from
    `POST /admin/groups/upcoming-dates`.
  - **User Region:** sent as `booking_city` and also applied on screen (see [Known gaps](#known-gaps)).
  - **Search:** filters the groups on screen.
  - **Columns:**
    - "Sharing Assured" / "Sharing Saver" comes from `trip_guarantee`.
    - "Pickup at" / "Drop-off at" comes from `time_choice`, with the booking's date and time as
      stored (already Toronto time).
    - "View" opens the booking's details, which is coming soon.

### Helpdesk

Three sub-menu rows, seven routes, one page (`src/pages/helpdesk/index.tsx`), built against
`Support-Helpdesk-Design.pdf` rev 2. The backend plan behind it is
`mieride-backend/docs/support-desk-plan.md`.

| Route                               | Screen                                                                                                                            |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `/helpdesk/conversations/:tab`      | Inbox · Assigned to me · Escalated by ELAYA · Resolved. Four presets on one list call, five metric tiles, six filters, pagination |
| `/helpdesk/conversations/SR-000123` | one conversation: the merged transcript, the tool trace, the three context cards, the composer, and D1/D2/D3                      |
| `/helpdesk/quick-replies`           | the two-pane list, plus D4 and D5                                                                                                 |
| `/helpdesk/settings/categories`     | the routing table and D6                                                                                                          |
| `/helpdesk/settings/teams`          | teams, the member sheet, D7 and D8                                                                                                |
| `/helpdesk/settings/sla`            | the four SLA rules, read-only                                                                                                     |

Three things about it are worth knowing before changing it:

- **`/helpdesk/conversations/:tab` and `/helpdesk/conversations/:reference` are the same route.**
  Two identical path patterns rank equally in React Router and would resolve by declaration order,
  so only one is registered and the page decides from the VALUE: `inbox` is one of four tab names,
  anything else is a reference. `src/app/routes.ts` says so at the registration.
- **Phases 0 to 2 of the backend plan are live; the conversation screen is not.** The list, the
  metrics, the reasons, Claim, teams, members, the routing table and the quick-reply calls all hit
  the real API. The nine calls behind the conversation screen do not exist yet and are answered by
  `src/mocks/support.handlers.ts`. Every one of them is listed in
  [BACKEND-NOTES.md](BACKEND-NOTES.md).
- **The queue is live over the socket and re-reads every 30 s.** The socket payload is a nudge, not
  a row: a row has nine columns, three of them derived against the reader's clock, so the client
  invalidates and re-reads rather than patching. `VITE_SOCKET_ENABLED=false` turns the socket off
  and leaves the polling, which is how tests run.

## How it fits together

### Calling the API

```text
pages/bookings/index.tsx
  → components/bookings/current-group-panel.tsx
    → useQuery(currentGroupsQuery(filters))                 components/bookings/apis/booking-groups.api.ts
      → searchBookingGroups('current', filters, signal)     components/bookings/apis/booking-groups.api.ts
        → http.post('/admin/groups/search', body, …)        src/apis/client/http.ts
          → NestJS API
```

The NestJS API answers exactly as the Laravel API it replaces:

```text
{ "status": "success", "statusCode": "200", "message": "…", "data": … }
```

The shared client, `http`, deals with the quirks, so pages don't have to:

- It adds `Authorization: Bearer <token>` while an admin is signed in.
- It sends JSON by default. For a request with files, pass `toFormData(values)` as the body.
- It rejects with **`ApiError`** and nothing else:
  - `kind` says what went wrong. `http` is a 4xx or 5xx status. `business` is **HTTP 200 with
    `status: "failure"`**, e.g. `Incorrect password`. `network`, `timeout` and `cancelled` mean no
    response arrived.
  - `fieldErrors` holds the validator's messages, whether the route puts them under `errors` or `data`.
- On a 401 it ends the session. The admin sees the login page, then comes back to where they were.

API functions type the response as it is on the wire: keep the field names, DECIMAL values as
strings, TINYINT(1) as `0 | 1`. Map paging keys to `Paginated<T>`, because they differ per route.
To find an endpoint: `docs-out/port/classification.json`, in the MieRide workspace next to this
repository, maps each Laravel route to its NestJS method and path and lists its request fields.

### Where errors show

| Situation                     | Where the admin sees it                                                        |
| ----------------------------- | ------------------------------------------------------------------------------ |
| A page's first load fails     | The page's own error state, with a retry button                                |
| A background refresh fails    | A toast. The page keeps its older data                                         |
| A mutation fails              | A toast, unless the mutation sets `meta: { errorToast: false }`                |
| A form submit fails           | On the form: `setServerErrors(form, error)` puts each API message on its field |
| The token is rejected (401)   | One "session expired" toast, then the login page                               |
| A page the admin may not open | The 403 screen, inside the frame                                               |
| A bug in a component          | The route error screen (with the stack trace in development)                   |

### Sign-in and the session

1. The login page posts email and password to `/auth/admin/sessions`. With the returned token it loads
   `/admin/profile/permissions`, then stores the session: token, admin, superadmin flag and permissions.
2. `useSessionStore` (`src/auth`, Zustand) keeps the session in `localStorage` and in step across tabs.
3. `RequireAuth` and `RequireGuest` are layout routes: signed-out visitors go to `/login`, signed-in
   admins away from it.
4. The React Query cache is cleared whenever the signed-in admin changes.

`signOut()` forgets the token. The API has no sign-out endpoint, so the token itself is not revoked.

### Permissions

Permission names come from the `permissions` table, e.g. `booking.dashboard.sharing_ride.view`. A
superadmin holds all of them.

```tsx
<Can permission="booking.dashboard.sharing_ride.view">…</Can>          // show or hide part of a page
{ path: paths.bookingsTab, middleware: [requirePermission('…')], … }    // a whole page: 403 without it
```

These checks decide what the panel **shows**. The API makes its own authorization decisions.

### Routing

- Paths live in `src/config/paths.ts`. Build links with `generatePath(paths.bookingsTab, { tab })`.
- `src/app/routes.ts` lists every page and its layout. A screen that isn't built is one line:
  `comingSoon(paths.helpdesk, 'Helpdesk')`.
- List filters and paging live in the URL (`useSearchParams`); see `use-current-group-filters.ts`.
- Import from `react-router`. `RouterProvider` alone comes from `react-router/dom`.

### Server state, forms, mocking, testing

- **React Query:** a page's `apis/` file exports its API functions and their query options
  (`currentGroupsQuery(filters)`). A mutation gets a hook in `hooks/` (`use-sign-in.ts`). Keys come
  from `src/config/query-keys.ts`. Pass the query's `signal` to the API function.
- **Forms:** React Hook Form + a Zod schema in the page's `config/`. Field names are the API's, so
  `setServerErrors` puts API errors on the right fields. The page sends the request; the form collects
  values.
- **Mocks:** `src/mocks/` answers like the backend, one file per API resource, **including its gaps**
  (no search, `booking_city` ignored). They run in the browser when `VITE_API_MOCKING=enabled`, and
  in every test. Production builds never include them.
- **Tests:**
  - `src/app/app.test.tsx` drives the whole app: sign-in, menus, coming soon, sign-out.
  - `pages/bookings/index.test.tsx` covers the Bookings page.
  - Pure helpers have unit tests next to them.
  - `renderRoutes()` (`src/testing/test-utils.tsx`) mounts routes with the app's providers.

## Conventions

- **File and folder names are kebab-case.** A page's folders match (`pages/bookings`,
  `components/bookings`).
- **Named exports only.** Page components end in `Page`, layouts in `Layout`, hooks start with `use`.
- **A `.tsx` file exports only components** (fast refresh). Constants, schemas and helpers go in `.ts`.
- **Imports:** relative inside a `components/<page>/` folder; `@/…` for everything else.
- **Never import axios** outside `src/apis/client`.
- **API types mirror the wire format.** The one exception is paging, which maps to `Paginated<T>`.
- **One source of truth per kind of state**: server data in React Query, filters in the URL, the
  session in `useSessionStore`, UI state in the component.
- **Buttons default to `type="button"`.** Only a form's main action is `type="submit"`.

## Recipe: building a coming-soon screen

Out of Area as the example.

1. Find the screen it replaces in `MieRideAdminNew` (Out Of Area, `/out-of-area`). Note the endpoints
   it calls and the permission it checks (`booking.dashboard.out_of_area.view`). Look the endpoints up
   in `classification.json`.
2. Create `src/components/out-of-area/` with its parts, `apis/` (query options, keys added to
   `src/config/query-keys.ts`), and `hooks/`, `utils/`, `config/` as needed.
3. Create `src/pages/out-of-area/index.tsx` exporting `OutOfAreaPage`.
4. In `src/app/routes.ts`, replace `comingSoon(paths.outOfArea, …)` with the page, adding
   `middleware: [requirePermission('booking.dashboard.out_of_area.view')]`.
5. Give the menu item the same permission in `src/config/navigation.ts`.
6. If the endpoint isn't ready, mock it in `src/mocks/`.
7. Write `src/pages/out-of-area/index.test.tsx`, then run `pnpm check`.

A Bookings tab works the same way: build its panel in `components/bookings/` and render it for its key
in `pages/bookings/index.tsx`. **Upcoming Group** only needs `group_type: 'upcoming'`, because
`searchBookingGroups` already takes it.

## Deployment

- `pnpm build` writes static files to `dist/`. The build environment must set `VITE_API_BASE_URL` and
  `VITE_STORAGE_BASE_URL`. React and React Router ship in their own chunk, which stays cached across
  releases.
- `public/_redirects` sends every path to `index.html` (Netlify / Cloudflare Pages format, as in the
  current admin). Other hosts need an equivalent rewrite.
- The API must allow the panel's origin: `HTTP_CORS_ORIGINS` in `mieride-backend`.

## Known gaps

Every gap found while building a screen is written up in
[BACKEND-NOTES.md](BACKEND-NOTES.md), one section per area — the Bookings screens first, then the
Helpdesk's eleven. The rest of this section is the Bookings-era summary.

**Found in the API, needing backend work:**

- **Search:** `POST /admin/groups/search` has no search parameter. It didn't have one in Laravel
  either; the old admin's search sent a `search_key` that was ignored. The panel filters the groups on
  screen.
- **User Region:** the same endpoint validates `booking_city` (`ontario`, `thunder_bay`) but never
  filters by it, in Laravel or NestJS. The panel sends it and also filters the groups on screen. A
  group counts as Thunder Bay when one of its bookings starts or ends there, the rule the old admin
  uses to mark Thunder Bay trips.
- **Notifications:** the admin endpoints aren't ported yet (`missing` in the classification), so the
  bell opens "coming soon".
- **Province:** no endpoint takes a province yet, so the top bar's province filters nothing today.

**Decisions made while reading the design:**

- **Row layout:** row 1 of the mockup shows a group without a booking id or rider, unlike the other
  rows. Every group here lists its bookings. The table adds Booking ID and Rider headers so every column
  lines up.
- **Hold tab:** no permission or booking status exists for it yet.
- **Saver badge colour:** its text is darker than the mockup's, to meet WCAG AA contrast.

**Not included yet:** realtime updates (the old admin used Laravel Echo / Reverb; this list polls every
30 s), Firebase / OneSignal push, Twilio voice, rich-text editors, maps and charts.
