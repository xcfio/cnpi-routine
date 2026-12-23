# Routine

Routine is a web app for finding and viewing class routines for Chapainawabganj Government Polytechnic Institute. Select a department, semester, and shift, then optionally choose a section to see the matching schedule.

## Features

- Search routines by department, semester, shift, and optional section.
- View schedules with the associated teacher information.
- Share routine selections through their URL.
- Switch between light and dark themes.

## Requirements

- Node.js `>=26.2`
- pnpm `^12.29.0`

## Getting started

Install dependencies and start the development server:

```bash
pnpm install
node --run dev
```

Open [http://localhost:7700](http://localhost:7700).

## Available scripts

Run project scripts with `node --run`:

| Command               | Description                                  |
| --------------------- | -------------------------------------------- |
| `node --run dev`      | Start the development server on port `7700`. |
| `node --run build`    | Create a production build.                   |
| `node --run start`    | Serve the production build.                  |
| `node --run test`     | Run the TypeScript no-emit check.            |
| `node --run lint`     | Run Oxlint.                                  |
| `node --run fmt:test` | Check formatting with Prettier.              |

## Configuration

Set `NEXT_PUBLIC_SITE_URL` to the canonical public URL when deploying. If unset, the app uses `https://routine-cnpi.netlify.app`.

## Routine API

`GET /api/routine` accepts `department`, `semester`, and `shift` query parameters, plus the optional `section` parameter. A successful response contains `routine` and `teacher` arrays. Invalid input returns `422`; a valid selection without a matching routine returns `404`.

The routine data is bundled in `src/static/routine.json` and loaded by `src/static/routine.ts`.

## Technical details

- **Stack:** Next.js 16 App Router, React 19, TypeScript 7, and Tailwind CSS 4.
- **Validation:** TypeBox defines the shared query and data schemas. The search form adapts the query schema with `typebox-to-valibot` for form validation.
- **Data source:** Routine and teacher records are bundled from `src/static/routine.json` and checked against their TypeBox schemas when loaded; the app does not require a database for routine lookups.
- **Client state:** `/routine` reads the selection from URL query parameters, fetches routine data with SWR, and uses Zustand persistence for the selected query (`sessionStorage`) and routine response cache (`localStorage`).

### Routine API behavior

```text
GET /api/routine?department=...&semester=...&shift=...&section=...
```

The `section` parameter is optional. The endpoint converts and validates the query before filtering and sorting matching records. Responses are:

- `200` with `{ "routine": [...], "teacher": [...] }` when a match is found. Successful responses use `max-age=3600` and `s-maxage=86400` cache directives.
- `422` with validation errors when the query is invalid.
- `404` when the query is valid but no matching routine exists.

### Source map

- `src/app/(main)/page.tsx` — routine search form and URL navigation.
- `src/app/(main)/routine/page.tsx` — query parsing, loading states, and routine display flow.
- `src/app/api/routine/route.ts` — routine lookup endpoint.
- `src/schema/` — TypeBox schemas shared by the UI and API.
- `src/static/routine.json` — bundled routine and teacher records.

## License

This project is available under the [MIT License](LICENSE).

## Links

| Resource    | URL                                          |
| ----------- | -------------------------------------------- |
| Website     | https://routine-cnpi.netlify.app             |
| GitHub      | https://github.com/xcfio/cnpi-routine        |
| Bug reports | https://github.com/xcfio/cnpi-routine/issues |
| Email       | hello@xcfio.com                              |

---

Made with ❤️ by [Omar Faruk](https://github.com/xcfio)
