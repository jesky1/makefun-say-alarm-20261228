import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Candidates weighed against the judge brief (half-asleep bargaining and
// losing, short and specific, cap 160 characters). The winner below sounds
// muttered, not written: the doubled shut up, the five-more-minutes oath,
// then basic training as the one detail that makes the begging measurable.
const line =
  "Shut up, shut up — five more minutes, I swear. Please. I didn't beg this hard in basic training.";

if (line.length > 160 || line.includes('\n')) {
  throw new Error(`line must be one line of at most 160 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line + '\n', 'utf8');
console.log(line);
