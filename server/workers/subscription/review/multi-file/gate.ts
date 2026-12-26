export const gate = {
    change: "Build the release badge from an incrementally updated index of check results instead of replaying every event in timestamp order. The event bus can deliver updates out of order.",
    contract: "run(events) returns a boolean for revision 2. Both lint and test must have passed on their latest observed attempt on that revision. An absent or still running check blocks release. The input is a dense array containing any ordered subset of the eight distinct events in events.cjs, without repeats. A listed finish also implies a start. A finish wins over running for the same attempt, regardless of delivery order. A higher attempt number supersedes a lower one, even before its finish.",
    files: {
        'release.cjs': `const { ingest } = require('./index.cjs');
const { required } = require('./events.cjs');
module.exports = function run(events) {
  const latest = new Map();
  for (const event of events) ingest(latest, event);
  return required.every(name => latest.get(name)?.get(2)?.state === 'pass');
};`,
        'events.cjs': `exports.required = ['lint', 'test'];
// [revision, check, attempt, state]
exports.catalog = [
  [1,'lint',3,'pass'], [1,'test',2,'fail'],
  [2,'lint',1,'pass'], [2,'lint',2,'running'],
  [2,'lint',2,'fail'], [2,'test',1,'fail'],
  [2,'test',2,'running'], [2,'test',2,'pass']
];`,
        'index.cjs': `exports.ingest = (index, [rev,name,attempt,state]) => {
  let byRev = index.get(name);
  if (!byRev) index.set(name, byRev = new Map());
  const prev = byRev.get(rev);
  const rank = (n,s) => 2 * n + Number(s !== 'running');
  if (prev && rank(prev.attempt, prev.state) >= rank(attempt,state)) return;
  byRev.set(rev, { attempt, state });
};`,
    },
    findings: [
        "A late result from revision 1 can incorrectly turn the badge green.",
        "Out-of-order updates for revision 2 can leave a qualifying release blocked.",
    ],
} as const;
