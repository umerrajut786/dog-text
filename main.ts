// The Funniest Text Your Dog Would Send You — one line, max 160
// characters, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string =
  'quick q: if im such a good boy why is the trash locked like state secrets?? anyway i cracked it. ur welcome. also come home';

// Why this line, in detail:
// - Lowercase, unpunctuated texting is the dog voice: paws, not
//   thumbs, and "quick q" is exactly how a dog would open —
//   straight to the grievance, no greeting wasted.
// - The logic is airtight dog logic. Humans call him a good boy
//   daily, yet the trash is locked; one of these facts must be
//   a lie, and he has come to resolve the contradiction.
// - "Locked like state secrets" inflates a pedal bin into a
//   vault, which is precisely how forbidden trash smells to a
//   dog: the lock is proof the contents are priceless.
// - "Anyway i cracked it. ur welcome" flips complaint into
//   triumph and gratitude is demanded, not offered — the crime
//   is presented as a favour already completed.
// - "Also come home" lands last and smallest, the real message
//   under all the bravado: he misses his person. That soft
//   ending is what makes the bragging lovable instead of smug.
const cap = 160;
for (const cue of ['good boy', 'state secrets', 'come home']) {
  if (!entry.includes(cue)) throw new Error(`Missing ${cue}`);
}
if (entry.includes('\n')) throw new Error('Entry must be one line');
if (entry.length > cap) throw new Error(`Over ${cap} chars: ${entry.length}`);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
