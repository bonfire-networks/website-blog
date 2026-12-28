const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const read = (file) => fs.readFileSync(path.join(__dirname, "..", file), "utf8");
const page = read("wrapped-2026.njk");
const graphics = read("wrapped-2026-graphics.njk");
const names = graphics.match(/const names='([^']+)'/)[1].split(" ");

test("the wall names each person once, by fedi handle where we know it", () => {
  assert.equal(names.length, 50);
  assert.equal(new Set(names.map((n) => n.toLowerCase())).size, names.length);
  for (const old of ["lelehier", "ccamara", "DeadSuperHero", "wakest", "ltning"]) assert.ok(!names.includes(old), old);
});

test("the counts on the page match the wall", () => {
  assert.doesNotMatch(graphics, /45 (people|names)|%45/);
  const counts = [...page.matchAll(/The names of (\d+) people and groups/g)].map((m) => Number(m[1]));
  assert.deepEqual(counts, [names.length, names.length]);
});

test("every card links somewhere, in a new tab", () => {
  for (const [cls, total] of [["cv", 12], ["ft", 8]]) {
    const cards = page.match(new RegExp(`<[a-z]+ class="${cls}[ "][^>]*>`, "g"));
    assert.equal(cards.length, total);
    for (const card of cards) {
      assert.match(card, /^<a /);
      assert.match(card, / href="[^"]+"/);
      assert.match(card, / target="_blank"/);
      assert.match(card, / rel="noopener"/);
    }
  }
});
