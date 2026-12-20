# Lab 1.3: Put your workflow skill on trial

**Situation.** A planning skill is code that runs in someone else's session, and nobody has tested yours. This repo has three merged PRs, and `docs/prs/` records what the reviewers accepted, five points each.

**Your job.** Replay the three tickets with a planning skill, score the plans against the reviewers, fix the skill, and replay.

- Bring your own planning skill, or start from `/plan-ticket` in this branch. It reads well. That's the trap
- `node tools/trial.ts LL-101` (also `LL-108`, `LL-115`) sets up a repo as it was the day before the ticket was built

**Done when**

- you have a score out of 15 before the fix and after it
- you can point at the sentence in the skill behind each point you lost
- the second score comes from fresh sessions

**Rules**

- Judge the plan, not the code. Don't implement anything
- Fix the skill in general terms. A line that only helps `LL-108` is cheating, and next month's ticket will prove it

**Stuck?** Sort the lost points into kinds: didn't look, didn't ask, did too much. Each kind has one fix.

**Bonus.** Turn one replay into a case `claude plugin eval` can run while you sleep.
