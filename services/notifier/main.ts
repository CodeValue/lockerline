import { now } from "../../packages/core/clock.ts";
import { dataPath } from "../../packages/core/config.ts";
import { createLog } from "../../packages/core/log.ts";
import { openDb } from "../../packages/domain/db.ts";
import { expireOverdue } from "../../packages/domain/parcels.ts";
import { sendDueReminders } from "../../packages/domain/reminders.ts";

const TICK_MS = 5000;
const log = createLog("notifier");
const db = openDb(dataPath("lockerline.db"));

setInterval(() => {
  try {
    const at = now();
    const sent = sendDueReminders(db, at);
    const expired = expireOverdue(db, at);
    if (sent || expired.length) log.info("tick", { sent, expired });
  } catch (error) {
    log.error("tick failed", { error: String(error) });
  }
}, TICK_MS);
