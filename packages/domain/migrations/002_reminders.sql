CREATE TABLE reminders (
  id INTEGER PRIMARY KEY,
  parcel_id TEXT NOT NULL REFERENCES parcels (id),
  due_at INTEGER NOT NULL,
  sent_at INTEGER
);

CREATE TABLE outbox (
  id INTEGER PRIMARY KEY,
  parcel_id TEXT NOT NULL,
  phone TEXT NOT NULL,
  text TEXT NOT NULL,
  sent_at INTEGER NOT NULL
);
