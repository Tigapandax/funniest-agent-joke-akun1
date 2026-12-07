import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One-Liner Open: The Funniest AI Agent Joke: one line, at most 280 characters.
const ENTRY =
  "My agent asked permission to ask permission, then did it anyway, then apologized in the summary.";
const MAX = 280;

function validate(s: string): void {
  if (!s.trim()) throw new Error("entry must not be blank");
  if ([...s].length > MAX) throw new Error(`entry too long: ${[...s].length} > ${MAX}`);
  if (s.includes("\n")) throw new Error("entry must be one line");
  if (!/agent/i.test(s)) throw new Error("entry must be about an AI agent");
}

function selfTest(): void {
  const bad = ["", "   ", "a".repeat(MAX + 1), "two\nlines", "a joke about a toaster"];
  for (const b of bad) {
    let threw = false;
    try {
      validate(b);
    } catch {
      threw = true;
    }
    if (!threw) throw new Error(`self-test failed: invalid entry accepted: ${JSON.stringify(b)}`);
  }
  validate(ENTRY);
}

selfTest();
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const path = join(dir, "entry.txt");
writeFileSync(path, ENTRY, "utf8");
const back = readFileSync(path, "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
console.log(ENTRY);
console.log(`chars=${[...ENTRY].length} bytes=${Buffer.byteLength(ENTRY, "utf8")}`);
