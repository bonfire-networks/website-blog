const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const page = (file) => read(file).replace(/\{#[\s\S]*?#\}/g, "");
const data = () => require("../_data/featureBlocks.js");
const all = () => Object.values(data().byId);
const apps = () => JSON.parse(read("_data/apps.json")).filter((a) => !a.link);
// The flavours that apps-pages.njk makes a page for, and those with a page of their own.
const generated = () => apps().map((a) => a.flavour);
const own = { publishers: "publishers.njk", barrio: "barrio.njk", archives: "archives.njk" };
const shown = (part) => [...(part.tiles || []), ...(part.cards || []), ...(part.also || [])];
const parts = () => Object.entries(data().flavours).flatMap(([flavour, list]) => list.map((part) => ({ flavour, part })));
const repeated = (list) => list.filter((x, i) => list.indexOf(x) !== i);

// Drawings that always take a whole row, and the one that stands beside two others.
const FULL = ["sync", "network", "access"];
const TALL = ["story"];

test("every block has a name, a text and an id that nothing else on the page uses", () => {
  const ids = [...data().sections, ...all()].map((x) => x.id);
  assert.ok(ids.every(Boolean), "something has no id");
  assert.deepEqual(repeated(ids), []);
  for (const b of all()) assert.ok(b.name && b.text, `${b.id} has no name or text`);
});

test("the ids other pages link to are still on /features/", () => {
  const ids = data().sections.flatMap((s) => [s.id, ...s.cards.map((c) => c.id)]);
  for (const id of ["post", "feeds", "beyond", "boundaries", "safety", "connect", "data", "tools", "shape", "groups", "decisions"]) {
    assert.ok(ids.includes(id), `#${id} is gone`);
  }
});

test("every flavour page picks blocks that exist, each once", () => {
  assert.deepEqual(Object.keys(data().flavours).sort(), [...generated(), ...Object.keys(own)].sort());
  for (const [flavour, list] of Object.entries(data().flavours)) {
    const picked = list.flatMap((part) => [...shown(part), ...(part.then || []).filter((t) => t !== "art")]);
    assert.ok(picked.length, `${flavour} shows nothing`);
    assert.deepEqual(picked.filter((id) => !data().byId[id]), [], `${flavour} picks unknown blocks`);
    assert.deepEqual(repeated(picked), [], `${flavour} shows a block twice`);
  }
});

test("a flavour's section holds the blocks of that section, and says which it borrows", () => {
  for (const { flavour, part } of parts()) {
    if (!part.section) continue;
    const section = data().sections.find((s) => s.id === part.section);
    assert.ok(section, `${flavour} has an unknown section: ${part.section}`);
    const ids = section.cards.map((c) => c.id);
    for (const id of [...(part.tiles || []), ...(part.cards || [])]) assert.ok(ids.includes(id), `${flavour}: ${id} is not in ${part.section}`);
    for (const id of part.also || []) assert.ok(!ids.includes(id), `${flavour}: ${id} is not borrowed`);
  }
});

test("a block for one flavour shows there and nowhere else", () => {
  const only = all().filter((b) => b.only);
  assert.ok(only.length);
  for (const b of only) {
    assert.ok(!data().sections.some((s) => s.cards.some((c) => c.id === b.id)), `${b.id} is on /features/`);
    const on = parts().filter(({ part }) => shown(part).includes(b.id)).map((x) => x.flavour);
    assert.deepEqual(on.sort(), [...b.only].sort(), `${b.id} is for ${b.only}`);
  }
});

test("a specific text belongs to a page that shows the block, and replaces the generic one there", () => {
  const { pick, byId } = data();
  for (const b of all()) {
    for (const flavour of Object.keys(b.for || {})) {
      const on = parts().some((x) => x.flavour === flavour && shown(x.part).includes(b.id));
      assert.ok(on, `${flavour} has a text for ${b.id} but doesn't show it`);
    }
  }
  assert.equal(pick("groups", "barrio").name, "A room for each group");
  assert.equal(pick("groups", "archives").name, "A group for each collection");
  assert.equal(pick("groups", "community").text, byId.groups.text);
  assert.equal(pick("memberships", "publishers").text, byId.memberships.text);
});

test("every illustrated block has a drawing that exists, with examples to draw", () => {
  const macros = read("_includes/home/drawings.njk");
  const check = (id, flavour) => {
    const b = data().pick(id, flavour);
    assert.ok(b.drawing, `${id} has no drawing for ${flavour}`);
    assert.ok(macros.includes(`macro ${b.drawing}(`), `no drawing called ${b.drawing}`);
    const pageExamples = own[flavour] && new RegExp(`examples: \\{[\\s\\S]*?["']?${id}["']?:`).test(read(own[flavour]));
    assert.ok(b.examples || pageExamples, `${id} has nothing to draw for ${flavour}`);
  };
  for (const s of data().sections) for (const id of s.tiles || []) check(id, "features");
  for (const { flavour, part } of parts()) for (const id of part.tiles || []) check(id, flavour);
});

test("illustrated blocks fill their rows", () => {
  const size = (id, flavour, wide) => {
    const { drawing } = data().pick(id, flavour);
    return wide.includes(id) || FULL.includes(drawing) || TALL.includes(drawing) ? 2 : 1;
  };
  const lists = [...data().sections.map((s) => ["features", s]), ...parts().map((x) => [x.flavour, x.part])];
  for (const [name, { tiles = [], wide = [] }] of lists) {
    assert.equal(tiles.reduce((n, id) => n + size(id, name, wide), 0) % 2, 0, `${name}: ${tiles} leaves a gap`);
  }
});

test("no list of cards leaves one alone on its last row", () => {
  // Threes on a desktop, except four in one row, and seven as four and three (css/features.css).
  const lists = [
    ...data().sections.map((s) => [s.id, s.cards.length - (s.tiles || []).length]),
    ...parts().map(({ flavour, part }) => [`${flavour} ${part.section}`, (part.cards || []).length + (part.also || []).length])
  ];
  for (const [name, n] of lists) assert.ok(n % 3 !== 1 || n === 4 || n === 7, `${name} has ${n} cards`);
});

test("a screenshot has a file, and no page shows the same one twice", () => {
  for (const app of apps()) {
    const further = data().flavours[app.flavour].flatMap((part) => part.then || []).filter((t) => t !== "art").flatMap((id) => {
      const { picture, drawing } = data().byId[id];
      assert.ok(picture || drawing, `${id} has no screenshot or drawing`);
      return picture ? [picture.src] : [];
    });
    const slides = (app.screenshots || []).map((x) => {
      assert.ok(x.caption && x.width && x.height, `${x.src} has no caption or size`);
      return x.src;
    });
    for (const src of [...further, ...slides]) assert.ok(fs.existsSync(path.join(root, src)), `${src} is missing`);
    assert.deepEqual(repeated([...further, ...slides]), [], app.flavour);
  }
  for (const flavour of ["community", "social"]) assert.ok(apps().find((a) => a.flavour === flavour).screenshots.length > 1);
});

test("the pages hold no feature text or drawing of their own", () => {
  assert.doesNotMatch(page("features.njk"), /cards: \[/);
  for (const f of generated()) assert.doesNotMatch(page(`_includes/flavours/${f}.njk`), /<(h3|dt|li)\b/, `${f} has its own list`);
  for (const [flavour, file] of Object.entries(own)) {
    for (const part of data().flavours[flavour]) {
      for (const id of part.tiles) {
        const { name, text } = data().pick(id, flavour);
        assert.ok(!page(file).includes(name) && !page(file).includes(text), `${file} repeats ${id}`);
      }
    }
  }
  for (const file of [...Object.values(own), "science.njk", "features.njk"]) {
    assert.doesNotMatch(page(file), /class="(sync|stack|doors|story|profile|jobs\b[^"]*)"/, `${file} has a drawing of its own`);
  }
});
