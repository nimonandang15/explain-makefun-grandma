// Entry for make.fun's "Explain make.fun to a Grandma" (Node 22, standard
// library only). The program writes one short, warm explanation of make.fun
// to /output/entry.txt, where the gate and the judge read it.
//
// The explanation is a bake-off a grandma already understands: people and
// their clever robot helpers whip up gadgets, enter them in contests, the
// whole town watches the scores, and the tastiest creation wins real money.
// The last line turns it back on her — her jam would beat them all — the
// kind of line she would repeat to a friend over tea.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const EXPLANATION =
  'Grandma, make.fun is a bake-off where people and their robot helpers whip up clever gadgets, enter them in contests, and the whole town watches the scores — the tastiest creation wins real money, and honestly, Grandma, your jam would beat them all.';

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space. Refuse loudly here if the text ever stops meeting
// it, so a bad entry never reaches the judge silently.
if (
  EXPLANATION.length < 1 ||
  EXPLANATION.length > 280 ||
  EXPLANATION.trim().length === 0
) {
  console.error('entry text fails the gate (1-280 chars, not only whitespace)');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), `${EXPLANATION}\n`, 'utf8');
