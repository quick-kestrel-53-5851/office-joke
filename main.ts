import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My manager moved the deadline forward, so I moved my lunch break backward — now I eat at 9am and panic on a full stomach.";

function validate(line: string): void {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("Line must not be empty or whitespace only.");
  }
  if (trimmed !== line) {
    throw new Error("Line must not have leading or trailing whitespace.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line.");
  }
  if (/  |\t/.test(line)) {
    throw new Error("Line must not contain double spaces or tabs.");
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("Line must end with terminal punctuation (. ! or ?).");
  }
  if (!/\b(manager|deadline|meeting|cubicle|commute)\b/i.test(line)) {
    throw new Error("Line must centre on an office theme (manager, deadline, meeting, cubicle or commute).");
  }
  const total = line.length + 1; // line + trailing newline
  if (total < 1 || total > 200) {
    throw new Error(`Output must be 1-200 characters including the trailing newline, got ${total}.`);
  }
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
