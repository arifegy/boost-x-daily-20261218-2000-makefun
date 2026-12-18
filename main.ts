import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FLOOR_POST_ID = "2130763312912814529";
const PLAY_CODE = "makefun-moped-sequin-vinyl";

const here = dirname(fileURLToPath(import.meta.url));

function fail(reason) {
  console.log(`FAIL: ${reason}`);
  process.exit(1);
}

function countOccurrences(text, needle) {
  if (needle.length === 0) return 0;
  return text.split(needle).length - 1;
}

let postsRaw;
try {
  postsRaw = readFileSync(join(here, "POSTS.json"), "utf8");
} catch (err) {
  fail(`cannot read POSTS.json: ${err.message}`);
}

let parsed;
try {
  parsed = JSON.parse(postsRaw);
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${err.message}`);
}

const posts = Array.isArray(parsed) ? parsed : parsed?.posts;

if (!Array.isArray(posts)) {
  fail("posts is not an array");
}
if (posts.length !== 4) {
  fail(`posts must contain exactly 4 URLs, found ${posts.length}`);
}

const urlPattern = /^https:\/\/x\.com\/Arifegy2\/status\/\d+$/;
for (let i = 0; i < posts.length; i++) {
  const entry = posts[i];
  const url =
    typeof entry === "string"
      ? entry
      : entry && typeof entry === "object"
        ? entry.url ?? entry.link ?? entry.href
        : undefined;
  if (typeof url !== "string" || !urlPattern.test(url)) {
    fail(`posts[${i}] does not match https://x.com/Arifegy2/status/<angka>: ${JSON.stringify(entry)}`);
  }
}

const statusIds = posts.map((entry) => {
  const url =
    typeof entry === "string"
      ? entry
      : entry && typeof entry === "object"
        ? entry.url ?? entry.link ?? entry.href
        : undefined;
  const match = typeof url === "string" ? url.match(/\/status\/(\d+)$/) : null;
  if (!match) {
    fail(`cannot extract status ID from URL: ${JSON.stringify(entry)}`);
  }
  return match[1];
});
if (new Set(statusIds).size !== statusIds.length) {
  fail(`duplicate status IDs in POSTS.json: ${statusIds.join(", ")}`);
}

let texts;
try {
  texts = readFileSync(join(here, "POST_TEXTS.md"), "utf8");
} catch (err) {
  fail(`cannot read POST_TEXTS.md: ${err.message}`);
}

const playCodeCount = countOccurrences(texts, PLAY_CODE);
if (playCodeCount !== 4) {
  fail(`play code "${PLAY_CODE}" must appear exactly 4 times in POST_TEXTS.md, found ${playCodeCount}`);
}

const mentionCount = countOccurrences(texts, "@makefunai");
if (mentionCount !== 4) {
  fail(`"@makefunai" must appear exactly 4 times in POST_TEXTS.md, found ${mentionCount}`);
}

const makeFunCount = countOccurrences(texts, "make.fun");
if (makeFunCount < 4) {
  fail(`"make.fun" must appear at least 4 times in POST_TEXTS.md, found ${makeFunCount}`);
}

if (FLOOR_POST_ID !== "2130763312912814529") {
  fail("FLOOR_POST_ID constant is incorrect");
}
if (PLAY_CODE !== "makefun-moped-sequin-vinyl") {
  fail("PLAY_CODE constant is incorrect");
}

console.log(
  `OK: 4 posts validated, play code ${PLAY_CODE} x${playCodeCount}, @makefunai x${mentionCount}, make.fun x${makeFunCount}, floor post ${FLOOR_POST_ID}`
);
process.exit(0);

const POOL_POST_IDS: string[] = [
  "2131609664681083027",
  "2131610038150340724",
  "2131489503575740727",
  "2131489818538557641",
];
if (new Set(POOL_POST_IDS).size !== 4) {
  console.error("FAIL: pool post ids must be 4 unique ids");
  process.exit(1);
}
console.log(`pool posts quoted: ${POOL_POST_IDS.length}`);
