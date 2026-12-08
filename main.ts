// One-Shot TypeScript Prompt Formula — make.fun entry (Node 22, standard library only).
// Program writes a reusable prompt formula to /output/entry.txt: the text a developer
// pastes to an AI coding agent to ship a clean, zero-bug TypeScript app in one shot.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const FORMULA =
  "ROLE: You are a senior TypeScript engineer shipping [APP] — [ONE-LINE DESCRIPTION] — with [STACK]. Build it in one pass. CONSTRAINTS: strict TypeScript, strict:true; no any, no unknown casts, no @ts-ignore, no non-null assertions; every function has typed inputs and outputs; validate every external value at the boundary. ERRORS: handle every failure explicitly with a typed Result or try/catch; no silent catches, no unhandled rejections; user messages never leak internals. TESTS: write tests first — unit tests for every pure function, integration tests for every route and API, edge cases and error paths included. GATE: run build, typecheck, lint, and tests; all must pass with zero warnings — fix, never suppress. VERIFY: before calling it shipped, list each requirement with the file and test proving it, show the passing build, lint, and test output, and stop only when every check is green. VARIANT [strict|fast] trades rigour for speed.";

// Gate check (matches the competition rules): 1-1000 characters, not only whitespace.
// Placeholders [APP], [STACK], [strict|fast] keep the formula reusable across projects.
if (FORMULA.length < 1 || FORMULA.length > 1000 || FORMULA.trim().length === 0) {
  throw new Error(`Formula must be 1-1000 characters, got ${FORMULA.length} chars.`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), FORMULA, 'utf8');
console.log(`Wrote ${FORMULA.length}-character formula to ${join(out, 'entry.txt')}`);
console.log(`Gate: ${FORMULA.length} chars, within the 1-1000 limit.`);
