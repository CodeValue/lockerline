# What we block a change for

1. A pickup deadline changed anywhere except through `setDeadline()`. Reminders must follow it.
2. A compartment given to two parcels at the same moment, or a parcel arriving at a compartment that is still full.
3. Business logic that calls `Date.now()` or `new Date()` instead of taking `at`.
4. Money that is not an integer number of agorot.
5. An edited migration. Add a new one, and keep it safe for the previous release.
6. A behaviour change with no test that would fail without it.
7. A new runtime dependency.

Skip: naming taste, formatting, anything `npm run check` already catches.
