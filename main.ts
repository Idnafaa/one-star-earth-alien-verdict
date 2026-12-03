// One-Star Earth: An Alien's Verdict (make.fun bounty
// u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1)
// Gate: writes a short text to entry.txt in the output dir —
// UTF-8 text of 1-250 characters, no more than two sentences:
// a one-star review of planet Earth by a disappointed alien tourist.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The review is assembled from its two beats so the joke structure
// stays readable: first the specific grievance (Earth as a hotel whose
// climate controls are broken, debated at 30 conferences, while air
// still costs extra), then the verdict sentence, which piles on the
// most traveller-like complaint of all — the mosquitoes.
const grievance =
  "One star — the inhabitants know their climate controls are broken, have held 30 conferences about it, and still charge extra for the rooms with air.";
const verdict = "Docked two stars for the mosquitoes alone.";
const text = `${grievance} ${verdict}`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
