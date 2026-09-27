# Lockerline

The course codebase. A small parcel-locker network: four services, two web pages, two SQLite files.

```
npm ci
npx playwright install chromium     # or set PW_CHANNEL=msedge / PW_CHANNEL=chrome
npm run check
npm run e2e
npm run dev:fresh
```

Needs Node 22.18 or later and Git. `docs/architecture.md` has the picture.

Each lab has its own branch, `lab/1.1` to `lab/2.5`, with one page of instructions in `LAB.md`.
