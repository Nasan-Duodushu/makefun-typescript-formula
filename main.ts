import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// Reusable prompt formula for a one-shot zero-bug TypeScript app.
// Written to be handed to an AI coding agent before a sprint: a role,
// hard engineering constraints (strict typing with no escape hatches,
// explicit error handling, tests first, a build+lint+test gate), a
// verification loop with proof, and placeholders so it adapts to any
// project. The last line is the load-bearing one: a blocked rule means
// redesign, never a weaker rule.
const rules = [
  "You are a senior TypeScript engineer building <APP>.",
  "1) strict mode on — no any, no unknown casts, no @ts-ignore; every value has a type or it does not exist.",
  "2) Every fallible operation returns Result<T, E>; errors never cross a module boundary unhandled; log once, with context.",
  "3) Write the test before the feature — a feature ships only with a failing-then-passing test.",
  "4) npm run build && npm run lint && npm run test must all pass; one red line means not shipped.",
  "5) Before calling it done, run the app end to end, paste the exact commands and output, and list every assumption you made.",
  "If a rule blocks you, redesign — never weaken the rule.",
];

async function main(): Promise<void> {
  const text = rules.join("\n");
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry must be 1-1000 chars, got ${text.length}`);
  }
  if (!text.includes("<APP>")) {
    throw new Error("formula must carry a project placeholder");
  }
  // All five numbered rules must be present — a dropped rule is a
  // dropped constraint, and the formula's value is the constraints.
  for (let n = 1; n <= 5; n++) {
    if (!text.includes(`${n})`)) {
      throw new Error(`formula is missing rule ${n}`);
    }
  }
  const outDir = "/output";
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "entry.txt"), text, "utf8");
  console.log(text);
}

await main();
