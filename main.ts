import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Seven-Day Desk-Break Plan (5 min a day)
Day 1 - Neck & shoulders, 10:00: ear-to-shoulder stretch, 15 sec each side; shoulder rolls, 10 each way; chin tucks, hold 5 sec, repeat 5.
Day 2 - Eyes & focus, 11:00: look 20 feet away, 20 sec, repeat 3; slow blinks, 10 times; cover closed eyes with palms, 20 sec.
Day 3 - Spine & posture, 14:00: sit tall, squeeze shoulder blades, hold 10 sec, repeat 5; side stretch, arm up, lean slightly, 15 sec each side; stand, arms up, 10 sec.
Day 4 - Wrists & hands, 15:00: wrist circles, 10 each way; spread fingers, hold 5 sec, repeat 5; palms together, 10 sec.
Day 5 - Hips & legs, 16:00: seated march, knees up, 10 each side; ankle circles, 10 each way; stand, shift weight side to side, 30 sec.
Day 6 - Breathing reset, 13:00: breathe in 4 sec, out 6 sec, repeat 6; drop shoulders on each out-breath; shoulder roll.
Day 7 - Full flow, 10:30: 1 min each of Day 1 neck stretch, Day 3 posture hold, Day 2 eye rest and Day 6 breathing; stand, arms up, 3 breaths.`;

if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry length ${entry.length} is outside 1-1000 characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${entry.length} chars)`);
