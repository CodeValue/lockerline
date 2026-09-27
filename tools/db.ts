// npm run db -- status | reset
import { rmSync } from "node:fs";
import { config, dataPath } from "../packages/core/config.ts";
import { openDb } from "../packages/domain/db.ts";

const command = process.argv[2] ?? "status";

if (command === "status") {
  const db = openDb(dataPath("lockerline.db"));
  console.table(
    db.prepare("SELECT status, COUNT(*) AS parcels FROM parcels GROUP BY status").all(),
  );
} else if (command === "reset") {
  rmSync(config.dataDir, { recursive: true, force: true });
  console.log(`Deleted ${config.dataDir}/ with every parcel, custody record and log in it.`);
} else {
  console.error(`Unknown command: ${command}`);
  process.exit(1);
}
