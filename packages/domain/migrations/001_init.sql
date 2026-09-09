CREATE TABLE lockers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  zone TEXT NOT NULL
);

CREATE TABLE parcels (
  id TEXT PRIMARY KEY,
  token TEXT NOT NULL UNIQUE,
  recipient TEXT NOT NULL,
  phone TEXT NOT NULL,
  size TEXT NOT NULL CHECK (size IN ('S', 'M', 'L')),
  chilled INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL,
  locker_id TEXT NOT NULL REFERENCES lockers (id),
  compartment_id TEXT,
  expected_at INTEGER NOT NULL,
  ready_at INTEGER,
  pickup_deadline INTEGER
);

CREATE TABLE compartments (
  id TEXT PRIMARY KEY,
  locker_id TEXT NOT NULL REFERENCES lockers (id),
  size TEXT NOT NULL,
  chilled INTEGER NOT NULL DEFAULT 0,
  occupied_by TEXT REFERENCES parcels (id),
  promised_to TEXT REFERENCES parcels (id)
);
