// main.ts — entry program for make.fun's "One-Line Tech Roast".
//
// The entry is one line roasting technology / AI, capped at 160 characters.
// The program writes that line, byte for byte, to /output/entry.txt.
// Writing a fixed string is deterministic, so two runs produce identical files.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Every AI model promises to replace you, then asks you to write a better prompt so it can.";

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`line is ${chars} characters, outside the 1-160 cap`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  // Read the file back: the gate counts exactly what is on disk, so confirm
  // the write landed whole before reporting success.
  if (!existsSync(target) || readFileSync(target, "utf8") !== LINE) {
    throw new Error(`${target} does not match the entry line after writing`);
  }
  console.log(`wrote ${target} (${chars} characters, verified on read-back)`);
}

main();
