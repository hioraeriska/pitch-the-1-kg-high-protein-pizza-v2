import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Pitch the 1 kg High-Protein Pizza — one short pitch arguing why a
// cook should bake it: what goes in, how a whole kilo still lands a
// genuinely high protein count, and why it is worth baking.
const PITCH =
  "Weigh it yourself: 1,000g on the kitchen scales, 164g of protein on the tracker, and not one gram of it tastes like a compromise. The dough is 200g flour, 200g cottage cheese and one egg. The top is 180g chicken, 150g mozzarella, 30g parmesan, 60g turkey pepperoni, 80g passata and 50g mushrooms, 12 minutes at 240°C. The crust blisters, the pepperoni curls into cups, the cheese pulls in strings. A whole kilo of pizza — and the only diet food in the room is the salad you forgot to make.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
