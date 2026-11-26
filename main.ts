// Funniest Sign on a Haunted Server Room Door — make.fun bounty
// u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a
// One sign line for the door of a haunted server room: written like a real
// warning sign, with the haunting kept specific — a server that died years
// ago, still answers ping, and is the only one who knows the root password.
// Node stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "WARNING: The server in Rack 3 died in 2019. It still answers ping — and it's the only one who knows the root password.";

// Length guard: the sign must fit the 120-character gate, stay one line,
// and not be blank.
if (entry.length < 1 || entry.length > 120 || entry.includes("\n") || !entry.trim()) {
  throw new Error(`Entry invalid: ${entry.length} chars (1-120, single line)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);
