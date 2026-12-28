// Which rows of the comparison table are worth showing (_data/comparison.js).

const same = (a, b) => a[0] === b[0] && (a[1] || "") === (b[1] || "");

// A row tells the reader something when the answer is known for at least half the apps, and the answers (Bonfire's included) are not all the same.
function isTelling(ours, theirs) {
  const known = theirs.filter((c) => c && c[0] !== "unknown");
  return known.length > 0 && known.length * 2 >= theirs.length && !theirs.every((c) => c && same(c, ours));
}

// "Acorn (Blacksky)" is Acorn in headings and addresses, "BuddyPress / WordPress" is BuddyPress.
// An app can set `short` when that name alone says too little.
const shortName = (app) => app.short || app.name.split(/ [(/]/)[0];
const appUrl = (app) => `/vs-${shortName(app).toLowerCase().match(/[a-z0-9]+/g).join("-")}/`;

// The pages built from compare.njk and vs-atmosphere.njk: the full one first, then one for each app. vs-mastodon.njk is Mastodon's own.
function comparisonPages(data) {
  const pagesFor = (url, ids) => [
    { url },
    ...data.kinds.filter((k) => ids.includes(k.id)).flatMap((k) => k.tools.map((app) => ({ url: appUrl(app), app, short: shortName(app), kind: k.id }))),
  ];
  const elsewhere = [...data.views.atmosphere, ...data.views.mastodon];
  return {
    compare: pagesFor("/compare/", data.views.compare.filter((id) => !elsewhere.includes(id))),
    atmosphere: pagesFor("/vs-atmosphere/", data.views.atmosphere),
  };
}

// One page's table, or one app's column of it: its groups, and for each row and heading the groups that hide it ("all" when every group is on show).
function comparisonView(data, page, only) {
  const kinds = data.views[page]
    .map((id) => data.kinds.find((k) => k.id === id))
    .filter(Boolean) // a group with no data yet is left out, so the site still builds; the tests report it
    .map((k) => ({ ...k, tools: k.tools.filter((t) => !only || t.name === only) }))
    .filter((k) => !only || k.tools.length);
  const groups = [...kinds, { id: "all", tools: kinds.flatMap((k) => k.tools) }];
  const bands = data.bands.map((band) => {
    const rows = band.rows.map((key) => ({
      key,
      label: data.rows[key],
      ownWords: (data.ownWords || []).includes(key),
      hide: (data.alwaysShown || []).includes(key) ? "" : groups.filter((g) => !isTelling(data.bonfire.cells[key], g.tools.map((t) => t.cells[key]))).map((g) => g.id).join(" "),
    }));
    const hide = groups.filter((g) => rows.every((r) => r.hide.split(" ").includes(g.id))).map((g) => g.id).join(" ");
    return { name: band.name, rows, hide };
  });
  return { kinds, bands, bonfire: data.bonfire, words: data.words };
}

module.exports = { isTelling, comparisonView, comparisonPages, shortName, appUrl };
