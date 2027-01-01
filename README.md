# Lockerline

The course codebase. A small parcel-locker network: four services, two web pages, two SQLite files. `docs/architecture.md` has the picture.

## Setup

Do this before day 1. It takes about 15 minutes, and most of that is downloading.

### You need

- Node 22.18 or later: `node --version`
- Git: `git --version`. On Windows, install Git for Windows, which includes Git Bash
- Claude Code 2.1.334 or later, signed in: `claude --version`

### Get the repo

Clone it with Git. Don't use "Download ZIP" on GitHub: the labs need the branches and tags.

```
git clone https://github.com/CodeValue/lockerline.git
cd lockerline
npm ci
npm run check
```

The last command should end without errors.

### A browser for the end-to-end tests

```
npx playwright install chromium
```

If your network blocks that download, use the browser you already have. Set `PW_CHANNEL` to `msedge` or `chrome`. Then:

```
npm run e2e
```

### Plugins

```
claude plugin install mattpocock-skills@claude-plugins-official
claude plugin install feature-dev@claude-plugins-official
claude plugin install playwright@claude-plugins-official
```

### See it run

```
npm run dev:fresh
```

Open the two addresses it prints. Stop it with Ctrl+C.

Each lab has its own branch, `lab/1.1` to `lab/2.5`, with one page of instructions in `LAB.md`. Please don't read ahead: the surprises are the course.
