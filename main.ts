// Loaf Achieved — entry program.
// Writes the finished picture (assets/entry.png, 1024x1024) to
// /output/entry.png for the make.fun image judge.
import { readFileSync, writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "assets", "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.png");

const png = readFileSync(source);

// Gate checks, mirrored locally so a bad asset fails loudly here
// instead of silently scoring zero: PNG signature, 1024x1024, <= 1 MiB.
const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
for (let i = 0; i < signature.length; i++) {
  if (png[i] !== signature[i]) throw new Error("assets/entry.png is not a PNG");
}
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry must be 1024x1024, got ${width}x${height}`);
}
if (png.length > 1024 * 1024) {
  throw new Error(`entry must be at most 1 MiB, got ${png.length} bytes`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, png);
chmodSync(outFile, 0o644);
console.log(`wrote ${outFile} (${png.length} bytes, ${width}x${height})`);
