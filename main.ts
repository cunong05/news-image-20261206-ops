// news-image-20261206-ops entry (Node 22, standard library only).
// The front page is the entry.png beside this file; the program copies it
// to /output/entry.png. Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = new URL("./entry.png", import.meta.url);

// Deterministic sanity check before copying: entry.png must be a whole PNG
// of at most 1 MiB and 1024x1024 (the gate's limits), read from its IHDR.
const buf = readFileSync(src);
const pngSig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!pngSig.every((v, i) => buf[i] === v)) throw new Error("entry.png is not a PNG");
if (buf.length > 1048576) throw new Error(`entry.png is ${buf.length} bytes (max 1048576)`);
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
if (width > 1024 || height > 1024) throw new Error(`entry.png is ${width}x${height} (max 1024x1024)`);
// The file must end with a whole IEND chunk, so a truncated PNG is caught
// here instead of being handed to the gate as a valid-looking image.
const iend = Buffer.from([0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);
if (!buf.subarray(buf.length - 12).equals(iend)) throw new Error("entry.png is truncated (no IEND chunk)");

mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.png"));
console.error(`copied entry.png (${buf.length} bytes, ${width}x${height})`);
