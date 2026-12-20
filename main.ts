// The Funniest Text Your Dog Would Send You
// make.fun one-line entry (Node 22, standard library only).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry =
  'human. the bowl is empty. this is not a drill. also i saw a ' +
  'squirrel and i have questions. come home.';

// Guard the one-line cap so a future edit cannot invalidate the entry.
if (entry.length > 160) throw new Error(`entry too long: ${entry.length}`);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry + '\n');
console.log(entry);
