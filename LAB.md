# Lab 2.5: Audit and extend blast-radius

**Situation.** `mods/blast-radius` is Anthropic's sample mod that holds a risky shell command and shows what it would touch. It runs inside Claude Code, with your permissions, outside any sandbox.

**Your job.** Decide whether you'd let it on your machine. Then teach it one more command your team is afraid of. In this repo that's `npm run db -- reset`.

**Done when**

- you can say, from `claude plugin validate`, what the mod listens to and what it can do, and you've found the line in that output that should worry you about a safety mod
- the new command is held, the pane says what would be lost with real numbers from the data folder, and cancelling keeps the data
- a harmless neighbour, such as `npm run db -- status`, isn't held

**Rules**

- Have Claude write the change. You review it like any dependency
- Load it for one session with `--plugin-dir`. Don't install it

**Stuck?** The mod already has a list of things it recognises, and a measuring step for each.

**Bonus.** What happens to the command if the mod itself crashes? Make the answer "nothing runs".
