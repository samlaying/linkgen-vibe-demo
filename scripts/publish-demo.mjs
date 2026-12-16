import { cp, mkdir, readdir, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dist = join(root, "vibe", "dist");
for (const name of await readdir(dist)) {
  const target = join(root, name);
  await rm(target, { recursive: true, force: true });
  await cp(join(dist, name), target, { recursive: true });
}
await writeFile(join(root, ".nojekyll"), "");
