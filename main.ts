// One Image: Grandpa Napping Through His Own Birthday Surprise.
// One 1024x1024 PNG, at most 1 MiB: grandpa fast asleep in his
// armchair at the center, mouth open, glasses askew, party hat
// slipped sideways, Zzz rising; around him the family frozen
// between shouting and whispering — cake with lit candles held
// toward him, a finger on lips, balloons, bunting, confetti
// stopped mid-air, a kid with a confetti popper not yet fired.
//
// Variants weighed:
// 1. Close-up of grandpa's face only — sleeper reads, party does
//    not; the brief wants the celebration bursting around him.
// 2. Whole room wide shot, family small — busy, joke shrinks at
//    thumbnail size.
// 3. Grandpa center but cake on a table behind him — cake gets
//    hidden by the chair (tried; only candles peeked out).
// 4. Banner with big HAPPY BIRTHDAY text — brief says no text
//    needed; bunting says it without words.
// 5. Chosen: sleeper huge in the middle, cake in the foreground
//    with three lit candles, shushing daughter left, frozen son
//    and grandkid right, and one specific detail noticed second:
//    the dog asleep at his feet in its own party hat, mirroring
//    him with a small z of its own.
// The picture ships as entry.png beside this program; it is
// checked against the gate and copied out.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const programDir = dirname(fileURLToPath(import.meta.url));
const picturePath = join(programDir, "entry.png");
const picture = readFileSync(picturePath);

const pngSignature = [137, 80, 78, 71, 13, 10, 26, 10];
if (!pngSignature.every((byte, index) => picture[index] === byte)) {
  throw new Error("entry.png does not start with a PNG signature");
}
const width = picture.readUInt32BE(16);
const height = picture.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`the picture must be 1024x1024, got ${width}x${height}`);
}
if (picture.length > 1048576) {
  throw new Error(`the picture must be at most 1 MiB, got ${picture.length} bytes`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
copyFileSync(picturePath, join(outputDir, "entry.png"));
console.log(`grandpa still napping through the surprise, candles lit: ${width}x${height} PNG, ${picture.length} bytes`);
