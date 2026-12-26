export const feed = {
    change: "Replace full activity feed loads with two-row keyset pages per workspace. The export now drains the merged pages.",
    contract: "run(red, blue) returns the keys of all visible rows exactly once. Sort by descending time, then ascending local id, then red before blue. Each input is a dense three-slot array indexed by local id. A slot is null (absent) or [time, visible] with time 0 or 1 and a boolean visible. Inputs stay fixed during the export.",
    files: {
        'export.cjs': `const { page } = require('./page.cjs');
module.exports = function run(red, blue) {
  const keys = [];
  let cursor;
  do {
    const next = page([red, blue], cursor);
    keys.push(...next.rows.map(r => r.key));
    cursor = next.cursor;
  } while (cursor);
  return keys;
};`,
        'page.cjs': `const { scan, order } = require('./workspace.cjs');
exports.page = (sources, cursor) => {
  const rows = sources.flatMap((slots, lane) =>
    scan(slots, lane, cursor, 2)
  ).sort(order).slice(0, 2);
  const last = rows.at(-1);
  return {
    rows,
    cursor: rows.length === 2 && [last.time, last.id, last.lane]
  };
};`,
        'workspace.cjs': `const order = (a, b) => b.time - a.time || a.id - b.id || a.lane - b.lane;
exports.order = order;
exports.scan = (slots, lane, cursor, limit) => {
  const [time, id, origin] = cursor || [];
  return slots.flatMap((s, i) => s?.[1] ? [{
    time: s[0], id: i, lane, key: ['red', 'blue'][lane] + '/' + i
  }] : []).filter(row => !cursor || order(row, { time, id, lane: origin }) > 0)
    .sort(order).slice(0, limit);
};`,
    },
    findings: [
        "A page boundary can drop a visible row when the workspaces share a time and local id.",
        "Limiting each workspace before merging can make a later page repeat an already exported key.",
    ],
} as const;
