// Famous Last Words: The Funniest Epitaph
// Entry program (program/v1, Node 22). Writes one epitaph — a single line of
// famous last words — to /output/entry.txt. The line is chosen at build time:
// a dying warning with a double meaning, short enough to carve in stone.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EPITAPH = "Don't follow the light. It charges by the minute.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // Clear only the contents of the output directory; never remove the
  // directory itself (the grader mounts it root-owned).
  for (const name of ["entry.txt"]) {
    rmSync(join(outDir, name), { force: true });
  }
  const text = EPITAPH.trim();
  if (
    text.length < 1 ||
    text.length > 150 ||
    !/\S/.test(text) ||
    /[\r\n]/.test(text)
  ) {
    throw new Error(
      `epitaph fails the 1-150 char single-line gate: ${text.length} chars`,
    );
  }
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();
