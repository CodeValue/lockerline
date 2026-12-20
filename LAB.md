# Lab 1.2: From spec to a guarded slice

**Situation.** The spec is in `docs/specs/LL-140.md`. Use it, or replace it with yours from Lab 1.1.

**Your job.** Design it, slice it, and ship the *first* vertical slice: a recipient extends a parcel on the page and the new deadline sticks. Only that slice.

**Done when**

- the design names the existing functions it builds on, and you can say why each one
- `docs/plan/LL-140.md` lists the slices, and slice 1 goes through every layer
- a commit that fails `npm run check` is impossible for Claude, and you have seen it refused. A gate script that crashes must also refuse
- a Playwright test covers the slice, and it goes red when the instructor breaks the system
- `/code-review` comes back clean under the team's `REVIEW.md`

**Expect an interruption.** Requirements move while you build. Update the files first and the code second.

**Rules**

- Test first: you watch each test fail before the code exists
- You choose the seams. Claude doesn't get to add one without asking

**Stuck?** Read the title of your Playwright test. Would it still pass if the server only *said* yes?

**Bonus.** Two people open the same link and press the button at the same moment. What happens?
