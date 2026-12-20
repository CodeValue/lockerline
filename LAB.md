# Lab 2.3: A codebase-wide migration with a dynamic workflow

**Situation.** `docs/tickets/LL-170.md`. One deprecated function, callers all over the repo. The build will tell you a careless migration is fine. The build is wrong.

**Your job.** Get Claude to write a dynamic workflow that migrates every caller and tries to prove itself wrong. Read the script before it runs, and change it.

**Done when**

- `daysBetween` no longer exists, and `npm run check` is green
- every report prints exactly what it printed before
- the script you approved isn't the one Claude first wrote. You can name what you changed and why
- it has a phase whose agents are paid to find a call site that behaves differently, not to agree
- you stopped the run halfway and resumed it, and can say which agents ran twice

**Rules**

- Compare the two functions yourself before you prompt. Two minutes, no Claude
- Decide what "exactly as before" is measured against before anything changes
- Keep it small: one agent per file is plenty. Send the easy work to a smaller model

**Stuck?** Two numbers can both be valid and mean different things. How would an agent notice?

**Bonus.** Save the workflow for the team and make it take the function name as an argument.
