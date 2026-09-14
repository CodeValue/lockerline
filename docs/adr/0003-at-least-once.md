# 0003 At-least-once delivery, record once

Accepted, September 2026. The broker may deliver an event twice. The ledger drops an event whose key it already has. Whoever builds the event is responsible for a key that is the same for the same scan and different for different scans.
