# Lab 2.4: Debug an intermittent failure across services

**Situation.** `docs/incidents/INC-07.md`. Some scans never reach the ledger. Others reach it twice. Only when it's busy. Eitan already knows what it is.

**Your job.** Find the one cause that explains the missing records *and* the doubled ones, and prove it.

**Done when**

- one command shows the problem and prints how many scans are lost and doubled
- `docs/incidents/INC-07-log.md` holds at least three competing hypotheses. Each has an experiment that could have killed it, and the result
- Eitan's theory is among them and gets a fair trial
- a test fails before your fix and passes after it, and the one command from the first line now prints zeros
- another pair has read your log and tried to break the conclusion

**Rules**

- No fix before the root cause is written down
- An experiment that can't come out against you isn't one. Write the expected result before you run it
- "Claude read the code and thinks" is a hypothesis, not evidence

**Stuck?** Take one lost scan. Follow it through every log, and read the last line that mentions it slowly.

**Bonus.** Your fix changes how the same scan is recognised. What happens to a retry that is in flight while you deploy?
