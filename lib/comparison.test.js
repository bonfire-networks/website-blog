const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const read = (file) => fs.readFileSync(path.join(__dirname, "..", file), "utf8");
const data = () => require("../_data/comparison.js");
const rules = () => require("./comparisonRows.js");
const tools = (d) => d.kinds.flatMap((k) => k.tools);

test("every app answers every row, except the newer ones where its whole group is unchecked", () => {
  const d = data();
  for (const [page, view] of Object.entries(d.views)) {
    for (const id of view) {
      const kind = d.kinds.find((k) => k.id === id);
      assert.ok(kind, `${page} shows an unknown group: ${id}`);
      for (const row of Object.keys(d.rows)) {
        assert.ok(d.bonfire.cells[row], `Bonfire has no answer for ${row}`);
        const missing = kind.tools.filter((t) => !t.cells[row]).map((t) => t.name);
        const skippable = d.newerRows.includes(row) && missing.length === kind.tools.length;
        assert.ok(!missing.length || skippable, `no answer for ${row}: ${missing}`);
      }
    }
  }
  for (const app of [d.bonfire, ...tools(d)]) {
    for (const [row, [word]] of Object.entries(app.cells)) {
      assert.ok(d.rows[row], `${app.name}: unknown row ${row}`);
      assert.ok(d.words[word], `${app.name}, ${row}: unknown answer ${word}`);
    }
  }
});

test("each app is listed once, and the compare page holds no data of its own", () => {
  const names = tools(data()).map((t) => t.name);
  assert.equal(new Set(names).size, names.length);
  assert.doesNotMatch(read("compare.njk"), /\bcells:|\baxes:/);
});

test("all three pages use the shared table", () => {
  for (const page of ["compare.njk", "vs-atmosphere.njk", "vs-mastodon.njk"]) assert.match(read(page), /include "home\/comparison-table\.njk"/);
});

test("every ATmosphere and Mastodon app says where its answers come from, and when they were checked", () => {
  for (const id of ["bluesky", "atproto", "mastodon"]) {
    const kind = data().kinds.find((k) => k.id === id);
    assert.ok(kind, id);
    for (const t of kind.tools) {
      assert.match(t.checked || "", /^20\d\d-\d\d-\d\d$/, t.name);
      for (const row of Object.keys(t.cells)) {
        if (t.cells[row][0] === "unknown") continue;
        assert.match((t.sources && t.sources[row]) || "", /^https:\/\//, `${t.name}, ${row}: no source`);
      }
    }
  }
});

test("a row is hidden only when it tells the reader nothing", () => {
  const { isTelling } = rules();
  assert.equal(isTelling(["yes"], [["yes"], ["yes"]]), false, "same answer everywhere");
  assert.equal(isTelling(["yes"], [["unknown"], ["unknown"]]), false, "nothing known about the others");
  assert.equal(isTelling(["yes"], [undefined, ["no"], ["unknown"]]), true, "one different answer is enough");
  assert.equal(isTelling(["yes"], [["yes"], ["unknown"]]), false, "the only answers known are the same");
  assert.equal(isTelling(["yes"], [["no"], ["no"]]), true, "Bonfire has it, they don't");
  assert.equal(isTelling(["no"], [["yes"], ["no"]]), true, "one of them has what Bonfire lacks");
  assert.equal(isTelling(["yes", "web app"], [["yes", "branded app"]]), true, "same answer, different note");
});

test("a row or a whole heading is hidden per group, and for all of them together", () => {
  const { comparisonView } = rules();
  const d = {
    rows: { a: "A", b: "B" },
    bands: [{ name: "One", rows: ["a"] }, { name: "Two", rows: ["b"] }],
    bonfire: { cells: { a: ["yes"], b: ["yes"] } },
    kinds: [{ id: "x", tools: [{ cells: { a: ["yes"], b: ["no"] } }] }, { id: "y", tools: [{ cells: { a: ["no"], b: ["yes"] } }] }, { id: "z", tools: [] }],
    views: { page: ["x", "y"] },
  };
  const v = comparisonView(d, "page");
  assert.deepEqual(v.kinds.map((k) => k.id), ["x", "y"]);
  assert.deepEqual(v.bands.map((b) => b.rows[0].hide), ["x", "y"]);
  assert.deepEqual(v.bands.map((b) => b.hide), ["x", "y"]);
  assert.equal(comparisonView({ ...d, kinds: [d.kinds[0]], views: { page: ["x"] } }, "page").bands[0].hide, "x all");
});


test("each app has one page of its own, on the page written for its network", () => {
  const { comparisonPages } = rules();
  const d = data();
  const pages = comparisonPages(d);
  const all = [...pages.compare, ...pages.atmosphere];
  const urls = all.map((p) => p.url);
  assert.equal(new Set(urls).size, urls.length, "two pages share an address");
  for (const url of urls) assert.match(url, /^\/(compare|vs-[a-z0-9]+(-[a-z0-9]+)*)\/$/);
  assert.equal(pages.compare[0].url, "/compare/");
  assert.equal(pages.atmosphere[0].url, "/vs-atmosphere/");
  const on = (list) => list.slice(1).map((p) => p.app.name).sort();
  const listed = (ids) => d.kinds.filter((k) => ids.includes(k.id)).flatMap((k) => k.tools.map((t) => t.name)).sort();
  assert.deepEqual(on(pages.atmosphere), listed(["bluesky", "atproto"]));
  assert.deepEqual(on(pages.compare), listed(d.views.compare.filter((id) => !["bluesky", "atproto", "mastodon"].includes(id))));
  assert.ok(!urls.includes("/vs-mastodon/"), "Mastodon already has its page");
});

test("an app's page shows only its column, and its address uses the short name", () => {
  const { comparisonView, appUrl, shortName } = rules();
  const v = comparisonView(data(), "compare", "Slack");
  assert.deepEqual(v.kinds.map((k) => k.tools.map((t) => t.name)), [["Slack"]]);
  assert.equal(shortName({ name: "Acorn (Blacksky)" }), "Acorn");
  assert.equal(shortName({ name: "Mu (Eurosky)", short: "Mu (Eurosky)" }), "Mu (Eurosky)", "an app can choose its own");
  assert.equal(appUrl({ name: "Mu (Eurosky)", short: "Mu (Eurosky)" }), "/vs-mu-eurosky/");
  assert.equal(appUrl({ name: "Acorn (Blacksky)" }), "/vs-acorn/");
  assert.equal(appUrl({ name: "BuddyPress / WordPress" }), "/vs-buddypress/");
  assert.equal(appUrl({ name: "Co:app" }), "/vs-co-app/");
});

test("each app on the ATmosphere page has an introduction of its own", () => {
  const apps = data().pages.atmosphere.slice(1).map((p) => p.app);
  for (const app of apps) assert.ok(app.intro, `${app.name} has no intro`);
  assert.equal(new Set(apps.map((a) => a.intro)).size, apps.length);
});

test("who runs an app is said in its own words, and shown even when it matches Bonfire", () => {
  const { comparisonView } = rules();
  const d = data();
  for (const app of [d.bonfire, ...tools(d)]) assert.ok(app.cells.runBy && app.cells.runBy[1], `${app.name || "Bonfire"} doesn't say who runs it`);
  const row = comparisonView(d, "mastodon").bands.flatMap((b) => b.rows).find((r) => r.key === "runBy");
  assert.deepEqual([row.ownWords, row.hide], [true, ""]);
  const ads = tools(d).filter((t) => t.cells.adFree[0] !== "yes");
  for (const t of ads) assert.ok(t.cells.adFree[1], `${t.name}: say what the ads are, not just "Partly" or "No"`);
});

test("the cost row holds only the price", () => {
  const d = data();
  for (const app of [d.bonfire, ...tools(d)]) assert.doesNotMatch(app.model, /profit|\bads?\b|\brun by|owned|AGPL|GPL|VC\b/i, app.name);
});

test("every row sits under exactly one heading", () => {
  const d = data();
  assert.deepEqual(d.bands.flatMap((b) => b.rows).sort(), Object.keys(d.rows).sort());
});

test("the table stays at 39 rows or fewer, cost included, under the agreed headings", () => {
  const d = data();
  const count = Object.keys(d.rows).length + 1;
  assert.ok(count <= 39, `${count} rows`);
  assert.deepEqual(d.bands.map((b) => b.name), ["Cost and ownership", "Control over your space", "Privacy and audience", "Posting and reading", "Groups and decisions", "Moderation", "Connections", "Moving in and out", "Apps"]);
});

test("Mastodon, which has a page of its own, answers every row", () => {
  const d = data();
  const app = d.kinds.find((k) => k.id === "mastodon").tools[0];
  assert.deepEqual(Object.keys(d.rows).filter((row) => !app.cells[row]), []);
});

test("with every group on show, a row appears if any one group shows it", () => {
  const { comparisonView } = rules();
  const views = { page: ["x", "y"] };
  const d = {
    rows: { a: "A" }, bands: [{ name: "One", rows: ["a"] }], bonfire: { cells: { a: ["yes"] } }, views,
    kinds: [{ id: "x", tools: [{ cells: { a: ["no"] } }] }, { id: "y", tools: [{ cells: {} }, { cells: {} }, { cells: {} }] }],
  };
  assert.equal(comparisonView(d, "page").bands[0].rows[0].hide, "y");
});
