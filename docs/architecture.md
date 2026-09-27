# Architecture

```
scanner ──POST /scans──▶ gateway ──publish──▶ broker ──lease/ack──▶ ledger ──▶ ledger.db
recipient ─/p/:token──▶    │                                         (custody, charges)
ops ───────/──────────▶    │
                           ▼
                     lockerline.db ◀── notifier (reminders, expiry)
```

- **gateway** owns the HTTP API and the two web pages. It updates parcels straight away and publishes every scan for the ledger.
- **broker** is an at-least-once queue. A message that is not acknowledged within its lease comes back.
- **ledger** records each scan once, by its key, and charges the sender for it.
- **notifier** wakes every 5 seconds, sends due reminders and expires overdue parcels.

Each service writes JSON lines to `data/logs/<service>.jsonl`. `traceId` follows one HTTP request through all of them.
