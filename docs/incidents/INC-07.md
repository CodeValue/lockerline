# INC-07 Custody records missing and doubled

Status: open. Severity: high, because senders are billed from custody records.

- **Sun 29 Nov** Belt scanners go live at the Lod depot. Handhelds stay everywhere else.
- **Tue 1 Dec** Ledger deploy: batches handled 8 at a time (LL-151). Queue lag at peak drops from minutes to seconds.
- **Wed 2 Dec** A sender disputes a bill: charged twice for storing one parcel.
- **Thu 3 Dec** A sender asks for proof that a parcel was stored. The ledger has its arrival and nothing after. The parcel was in the compartment.
- **Thu 3 Dec** Eitan: "Two days after we made the ledger concurrent. It checks `has()`, waits for the tariff, then writes. Classic race. I'm reverting."
- **Fri 4 Dec** Revert not deployed. Queue lag matters more this close to the holidays, and Tamar isn't convinced.
- **Sun 6 Dec** Counted by hand for one evening: about 2% of scans missing, about 1% doubled. Mornings look clean.

What we have: the code, the logs each service writes, and `npm run load`, which makes traffic like an evening peak.
