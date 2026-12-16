// Lease Renewed at 6:47 - make.fun entry.
// Author: xiaoxi68ui
// Node 22, standard library only. Writes the entry text
// to $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt
// in the grader.
//
// The bounty: one funny line, at most 280 characters,
// the excuse your bed gave for not letting you get up,
// in the bed's own voice. Judge weighs bed voice first,
// then a sharp twist, concrete bed detail, quotability.
//
// Built from the small-bounty postmortem formula for
// excuse one-liners: act the scene out, do not explain
// it; one precise clock time; a second party in frame
// who witnesses or steals; escalate to an institution;
// end on a consequence, not an adjective.
//
// Five candidates drafted, four crowded motifs killed:
// 1. "five more minutes, the blanket is warm" - the
//    brief's own example, half the field will say it.
// 2. "gravity doubled overnight, blame physics" -
//    guessable from the bounty title alone.
// 3. "your alarm is lying and the pillow betrayed
//    you" - both named in the brief, median take.
// 4. "you made me this comfortable, memory foam
//    remembers" - explains the joke, no scene.
// 5. Kept: the bed as landlord renewing a lease at
//    6:47, pillow as witness, blanket as notary, and
//    the cat already moved into the warm dent - a
//    legal proceeding plus a theft, in bed detail.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry =
  'No. At 6:47 I renewed your lease for one more hour; ' +
  'the pillow witnessed it, the blanket notarized it, ' +
  'and the cat has already moved into your warm dent.';

// Voice guard: the bed must speak in first person and
// name its own furniture, or the judge's first criterion
// (the bed itself talking) is not met on the page.
for (const marker of ['I renewed', 'pillow', 'blanket', 'dent']) {
  if (!entry.includes(marker)) {
    throw new Error(`entry lost its bed voice: ${marker}`);
  }
}

// Gate guard, checked before writing: one line of
// UTF-8 text, 1-280 characters, no padding, no links.
const chars = [...entry].length;
if (chars < 1 || chars > 280 ||
    entry.trim() === '' || entry !== entry.trim() ||
    entry.includes('\n') || entry.includes('http')) {
  throw new Error(
    `entry must be one line of 1-280 chars, got ${chars}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, 'entry.txt');
writeFileSync(outFile, entry + '\n', 'utf8');

console.log(`wrote ${outFile}: ${chars} chars`);
