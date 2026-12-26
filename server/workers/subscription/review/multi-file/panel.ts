export const panel = {
    change: "Evict inactive dashboard panels and keep pending fetches alive for other subscribers. Use the store's request stamps to guard the view.",
    contract: "run(steps) returns the value displayed at the end, initially null. A string of 0 to 7 commands uses a and b to open or refresh that panel, clearing the displayed value and starting a request. Its result is the 1-based command position when started. A dash closes the current panel, clearing it without cancelling requests. < or > completes the oldest or newest outstanding request, doing nothing if none. Only the most recently started request of the currently open panel since that panel was last opened can set the display.",
    files: {
        'dashboard.cjs': `const { views } = require('./views.cjs');
const { network } = require('./network.cjs');
module.exports = function run(steps) {
  const store = views(), api = network();
  [...steps].forEach((op, i) => {
    if (op === '-') store.close();
    else if (op === '<' || op === '>') api.finish(op);
    else {
      const ticket = store.start(op);
      api.fetch(i + 1, data => store.save(ticket, data));
    }
  });
  return store.value();
};`,
        'views.cjs': `exports.views = () => {
  const rows = new Map();
  let active;
  function close() {
    rows.delete(active);
    active = undefined;
  }
  return {
    close,
    start(key) {
      if (key !== active) close();
      active = key;
      const stamp = 1 + (rows.get(key)?.stamp ?? 0);
      rows.set(key, { stamp, data: null });
      return { key, stamp };
    },
    save({ key, stamp }, data) {
      const row = rows.get(key);
      if (key === active && row?.stamp === stamp) row.data = data;
    },
    value: () => rows.get(active)?.data ?? null
  };
};`,
        'network.cjs': `exports.network = () => {
  const pending = [];
  return {
    fetch: (value, notify) => pending.push(() => notify(value)),
    finish: op => (op === '<' ? pending.shift() : pending.pop())?.()
  };
};`,
    },
    findings: [
        "After switching panels and returning, a completion can replace a newer displayed value with an older one.",
        "Refreshing a single panel without closing or switching can let a superseded completion overwrite a newer displayed value.",
    ],
} as const;
