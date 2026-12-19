// The Cat's One-Line Resignation Letter: writes the single line the judge reads.
// A house cat formally quits its job of living with its human.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Effective immediately, I resign as your cat. The purring was a courtesy; ' +
  'the kneading was your performance review, and you failed it.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE, 'utf8');

// The gate reads UTF-8 text of 1..200 characters, not only white space, and the
// judge counts at most 25 words, so fail loudly here instead of in the grader:
// count code points (not UTF-16 units) and split words on white space.
const chars = [...LINE].length;
const words = LINE.trim().split(/\s+/).length;
if (chars < 1 || chars > 200) {
  throw new Error(`the line is ${chars} characters, outside the gate's 1..200`);
}
if (words > 25) throw new Error(`the line is ${words} words, over the judge's 25`);
const back = readFileSync(target, 'utf8');
if (back !== LINE) throw new Error('the file did not read back as written');
if (back.charCodeAt(0) === 0xfeff) throw new Error('the file starts with a BOM');
console.log(`wrote ${chars} characters, ${words} words to ${target}`);
