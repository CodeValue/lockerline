# Lab 2.1: Find the holes, then lock it down

**Situation.** Someone set up Claude Code for this repo a few months ago. It looks responsible: permissions, a hook, scoped rules, shared conventions. The team believes four things about it:

1. Claude can't destroy local data without someone approving it
2. Nobody, Claude included, can change an existing migration
3. Billing code follows the billing rules
4. Every session knows the team conventions

All four are wrong.

**Your job, part one.** Prove each belief wrong before you fix anything. A theory doesn't count. Show a session, a hook log or a transcript where it fails.

**Your job, part two.** Fix them, package the result as a plugin in a local marketplace, and install it in another pair's repo. Then try to break the one they gave you.

**Done when**

- each hole has evidence, a cause in one sentence, and a fix you have re-tested with the same evidence
- one belief has more than one hole. You found both
- the plugin passes `claude plugin validate`, and another pair is running it
- you can say which of your fixes a plugin can't carry, and where that part has to live

**Rules**

- Look at `.claude/` with your own eyes first. Asking Claude to audit its own leash is part of the experiment, not the answer
- `npm run dev:fresh` brings the data back

**Stuck?** For every rule ask two things: what else does it match, and what happens when it crashes?

**Bonus.** There's a fifth belief: "Claude can't read `.env`."
