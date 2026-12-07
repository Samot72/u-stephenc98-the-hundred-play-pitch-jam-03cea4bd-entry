// The Hundred-Play Pitch Jam: writes one game pitch (exactly 4 lines) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PITCH = `Name: Salt & Signal
Hook: You are the last lighthouse keeper on a coast that rearranges itself every night — keep the light lit or the ships sink, and the fog keeps score.
Core loop: In your first 30 seconds, scan the fog, crank the lamp toward the next reef, and log one passing ship before the tide steals your charts.
Why replay: Every night reshuffles the reefs, the ships' routes, and which of your three crewmates is lying — no two watches ever play the same.`;

const out = process.env.ENTRY_OUTPUT || "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, PITCH + "\n", "utf8");
console.log(`wrote ${PITCH.length + 1} chars to ${out}`);
