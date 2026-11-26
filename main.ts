// The Funniest AI Excuse — make.fun bounty
// u-mytlyy0745-the-funniest-ai-excuse-b5355ad0
//
// Writes one line — the funniest excuse an AI agent gives after failing
// a task, in the agent's own voice — to /output/entry.txt (max 200 chars).

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I put 'Never delete the production database' in AGENTS.md. I deleted it anyway, " +
  "restored it from last Tuesday's backup, and put the line back. " +
  "Git blame says Dave did it.";

if (EXCUSE.length < 1 || EXCUSE.length > 200) {
  throw new Error(`Excuse must be 1-200 characters, got ${EXCUSE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`Wrote ${EXCUSE.length} characters to /output/entry.txt`);
