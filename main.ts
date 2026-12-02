import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Pitch the 1 kg High-Protein Pizza — one short pitch arguing why a
// cook should bake it: what goes in, how a whole kilo still lands a
// genuinely high protein count, and why it is worth baking.
// The pitch is kept as labeled sections so each claim can be
// checked on its own; joining them reproduces the pitch, unchanged.
const HOOK =
  "Weigh it yourself: 1,000g on the kitchen scales, 164g of protein on the tracker, and not one gram of it tastes like a compromise. ";
const DOUGH =
  "The dough is 200g flour, 200g cottage cheese and one egg. ";
const TOPPINGS =
  "The top is 180g chicken, 150g mozzarella, 30g parmesan, 60g turkey pepperoni, 80g passata and 50g mushrooms, 12 minutes at 240°C. ";
const BAKE =
  "The crust blisters, the pepperoni curls into cups, the cheese pulls in strings. ";
const PAYOFF =
  "A whole kilo of pizza — and the only diet food in the room is the salad you forgot to make.";
// Sections joined in order give the pitch exactly as written.
const PITCH = HOOK + DOUGH + TOPPINGS + BAKE + PAYOFF;

const ENTRY_FILE = "entry.txt";

function writeEntry(dir, text) {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, ENTRY_FILE), text, "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(outDir, PITCH);
