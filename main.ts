// elevator-excuse: the elevator explains itself, first person, one line.
import { mkdirSync, writeFileSync } from 'node:fs';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line =
  "I stopped between 7 and 8 because Gary mashes 'close door' like it owes him money, and for once I wanted him to sit with that choice.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${line}\n`, 'utf8');
console.log(`elevator-excuse: entry.txt written (${line.length}/160 characters)`);
