# Lab 2.2: Rescue a degraded setup

**Situation.** This branch is the same system, plus a year of good intentions: a `CLAUDE.md` everyone added to, five MCP servers, and a colleague's exported session in `history/` that "has all the context". The task is small: `docs/tickets/LL-160.md`.

**Your job.**

1. **Baseline.** Start a session the way this team does: have Claude read everything in `history/`, then ask for LL-160. Write down what `/context` says and keep the diff on a branch
2. **Rescue.** Cut what loads at startup without losing a single rule that still matters. Then do LL-160 again in a fresh session
3. **Handoff.** The instructor interrupts you with decisions halfway through the second run. Finish the ticket in a *third* session that knows only what your files tell it

**Done when**

- you have two numbers side by side: tokens before the first prompt, before and after
- you found the two rules that contradict each other, and you can prove which one is right
- all five MCP servers still answer when they're needed, and none of them costs you when they're not
- the instructor's checker passes on the third session's code

**Rules**

- Deleting `CLAUDE.md` isn't a rescue. For each rule you remove, know where it went: a scoped rule, a skill, a hook, a doc, or nowhere because the code already says it
- The third session gets no hints from you by hand

**Stuck?** `/context` tells you what's big. It doesn't tell you what's wrong.

**Bonus.** Which of the old rules would you turn into a hook, and which one is a lint rule in disguise?
