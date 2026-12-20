# Lockerline

Parcel-locker network: couriers store parcels in locker compartments, recipients collect them before a deadline.

- Run it: `npm run dev:fresh`, then http://127.0.0.1:4000/ and http://127.0.0.1:4000/p/demo-waiting
- Gate before every commit: `npm run check` (types, lint, unit tests). One test file: `npm test -- tests/unit/fees.test.ts`
- E2E: `npm run e2e`

Where things are:

- `packages/core` time, money, HTTP, logs. `packages/domain` parcels, compartments, reminders, fees
- `services/gateway` HTTP API and web pages, `services/broker` queue, `services/ledger` custody and charges, `services/notifier` reminders and expiry
- `web` plain browser JavaScript, no build step

Rules that are not obvious from the code:

- Node runs the TypeScript directly: `.ts` in imports, no enums, no parameter properties
- No new runtime dependencies
- Time comes from `packages/core/clock.ts`; domain functions take `at` as a parameter
- Money is an integer number of agorot
- Migrations are append-only: never edit one that is on `main`

Team conventions are in `@docs/conventions.md` and apply to every change.

Words we use: see `GLOSSARY.md`. Decisions: `docs/adr/`.

## Agent skills

- Issue tracker: markdown files in this repo, see `docs/agents/issue-tracker.md`
- Domain docs: single context, see `docs/agents/domain.md`
