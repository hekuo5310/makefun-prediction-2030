// Meetings About Meetings — entry for u-bryanphan-funniest-one-line-world-prediction-for-183889e0.
// By 2030 everything will be smart except, apparently, meeting culture.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "By 2030 your fridge will order groceries, your car will apologize for traffic, and you will still say 'let's circle back' in meetings about meetings.";

// Check the one-line limit first, so a bad edit fails loudly.
const cap = 180;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
