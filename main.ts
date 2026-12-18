// Validator for the Boost-X daily entry boost-x-daily-20261218-2000 on make.fun.
// Skeleton phase: POSTS.json holds {"posts":[]} and the play code is still the
// [PLAY_CODE] placeholder in POST_TEXTS.md. No external dependencies.
// Run from the repo directory:
//   node --experimental-strip-types main.ts
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PLAY_CODE_PLACEHOLDER: string = "[PLAY_CODE]";
const FLOOR_POST_ID: string = "2130763312912814529";
const FLOOR_POST_URL: string = `https://x.com/makefunai/status/${FLOOR_POST_ID}`;
const DEADLINE_UTC: string = "2026-12-19T20:00:00Z";
const MAX_POSTS: number = 4;
const POST_URL_PATTERN: RegExp = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/(\d+)$/;

function fail(message: string): never {
  console.log(`FAIL: ${message}`);
  process.exit(1);
}

if (BigInt(FLOOR_POST_ID) <= 0n) {
  fail("floor post id must be a positive number");
}
if (Number.isNaN(Date.parse(DEADLINE_UTC))) {
  fail("deadline is not a valid date");
}

const repoDir: string = dirname(fileURLToPath(import.meta.url));

let postsRaw: string;
try {
  postsRaw = readFileSync(join(repoDir, "POSTS.json"), "utf8");
} catch {
  fail("POSTS.json could not be read");
}

let postsData: unknown;
try {
  postsData = JSON.parse(postsRaw);
} catch {
  fail("POSTS.json is not valid JSON");
}

if (
  postsData === null ||
  typeof postsData !== "object" ||
  !Array.isArray((postsData as { posts?: unknown }).posts)
) {
  fail('POSTS.json must be an object with a "posts" array');
}

const posts: unknown[] = (postsData as { posts: unknown[] }).posts;
if (posts.length > MAX_POSTS) {
  fail(`POSTS.json holds ${posts.length} posts, more than the ${MAX_POSTS} allowed`);
}

const seenIds: Set<string> = new Set();
for (const entry of posts) {
  if (typeof entry !== "string") {
    fail("every entry in POSTS.json must be a string URL");
  }
  const match: RegExpMatchArray | null = entry.match(POST_URL_PATTERN);
  if (!match) {
    fail(`POSTS.json URL does not match the expected pattern: ${entry}`);
  }
  if (seenIds.has(match[1])) {
    fail(`POSTS.json repeats post id ${match[1]}`);
  }
  seenIds.add(match[1]);
}

let textsRaw: string;
try {
  textsRaw = readFileSync(join(repoDir, "POST_TEXTS.md"), "utf8");
} catch {
  fail("POST_TEXTS.md could not be read");
}

function countOccurrences(haystack: string, needle: string): number {
  return haystack.split(needle).length - 1;
}

for (const required of [PLAY_CODE_PLACEHOLDER, "make.fun", "@makefunai"]) {
  const count: number = countOccurrences(textsRaw, required);
  if (count !== MAX_POSTS) {
    fail(`POST_TEXTS.md must contain "${required}" exactly ${MAX_POSTS} times, found ${count}`);
  }
}

const draftLines: string[] = textsRaw
  .split("\n")
  .filter((line: string): boolean => /^[1-4]\.\s/.test(line.trim()));
if (draftLines.length !== MAX_POSTS) {
  fail(`POST_TEXTS.md must hold exactly ${MAX_POSTS} numbered drafts, found ${draftLines.length}`);
}
const draftBodies: Set<string> = new Set(draftLines.map((line: string): string => line.trim().toLowerCase()));
if (draftBodies.size !== MAX_POSTS) {
  fail("POST_TEXTS.md drafts must all be different from each other");
}

console.log(
  `OK: skeleton validated for boost-x-daily-20261218-2000 (posts=${posts.length}/${MAX_POSTS}, floor ${FLOOR_POST_URL}, deadline ${DEADLINE_UTC}, play code placeholder ${PLAY_CODE_PLACEHOLDER} x${MAX_POSTS})`,
);
process.exit(0);
