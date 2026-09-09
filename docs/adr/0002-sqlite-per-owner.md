# 0002 One database per owner

Accepted, September 2026. Operations data and the ledger live in separate SQLite files. The ledger learns about scans only through events, so it can be rebuilt from them.
