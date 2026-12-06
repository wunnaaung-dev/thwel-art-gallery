// Works around a Next.js static-export bug on Windows: segment prefetch files
// are written as nested folders (__next.pin/$d$slug/__PAGE__.txt) because the
// path uses "\" separators, while the client requests the flat, dot-separated
// name (__next.pin.$d$slug.__PAGE__.txt). On Linux/macOS (e.g. Vercel) the
// output is already flat and this script does nothing.
import fs from "node:fs/promises";
import path from "node:path";

const OUT = path.resolve("out");
let fixed = 0;

async function walk(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith("__next.")) await flatten(dir, full, entry.name);
    else if (entry.name !== "_next") await walk(full);
  }
}

async function flatten(parent, dir, prefix) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const name = `${prefix}.${entry.name}`;
    if (entry.isDirectory()) await flatten(parent, full, name);
    else {
      await fs.copyFile(full, path.join(parent, name));
      fixed++;
    }
  }
  await fs.rm(dir, { recursive: true, force: true });
}

await walk(OUT);
if (fixed) console.log(`fix-export-segments: flattened ${fixed} prefetch files`);
