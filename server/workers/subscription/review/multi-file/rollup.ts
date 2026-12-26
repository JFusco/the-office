export const rollup = {
    change: "Cache workspace totals between dashboard renders. Collect dependencies automatically when a value is computed and invalidate only affected entries after a write.",
    contract: "run(steps) returns the total shown at every dashboard render, in order. Initially there are no open issues. A string of 0 to 7 commands uses a and b to add one open issue in the corresponding workspace. Each p previews workspace a without changing counts or producing output. Each d renders the dashboard, which must show the current total in a and b. All calls are synchronous.",
    files: {
        'dashboard.cjs': `const { rollups } = require('./rollups.cjs');
const { cache } = require('./cache.cjs');
module.exports = function run(steps) {
  const view = rollups(cache()), history = [];
  for (const op of steps) {
    if (op === 'd') history.push(view.total());
    else if (op === 'p') view.count('a');
    else view.add(op);
  }
  return history;
};`,
        'rollups.cjs': `exports.rollups = memo => {
  const open = {a: 0, b: 0};
  const count = id => memo.load('workspace/' + id, () => {
    memo.track(id);
    return open[id];
  });
  return {
    count,
    total: () => memo.load('dashboard', () => count('a') + count('b')),
    add(id) { open[id]++; memo.expire(id); }
  };
};`,
        'cache.cjs': `exports.cache = () => {
  const entries = new Map(), scopes = [];
  return {
    track(id) { for (const deps of scopes) deps.add(id); },
    load(key, compute) {
      if (entries.has(key)) return entries.get(key).value;
      const deps = new Set();
      scopes.push(deps);
      const value = compute();
      scopes.pop();
      entries.set(key, { deps, value });
      return value;
    },
    expire(id) {
      for (const [key, entry] of entries)
        if (entry.deps.has(id)) entries.delete(key);
    }
  };
};`,
    },
    findings: [
        "Even if nobody uses preview, a dashboard render can undercount after additions to both workspaces.",
        "If only b receives additions and nobody uses preview, a dashboard render can undercount.",
    ],
} as const;
