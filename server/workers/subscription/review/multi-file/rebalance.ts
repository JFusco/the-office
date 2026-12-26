export const rebalance = {
    change: "Reduce rebalancing work by splicing a departing worker's pending batch into the remaining worker's queue. Preserve the existing priority order across transfers.",
    contract: "run(steps) returns the queue of worker 0 in its processing order, earliest ticket first. Worker 0 remains on duty. Worker 1 starts on duty. Each character of a string of 0 to 7 commands is a or b (append a ticket to worker 0 or 1, using 0 if 1 is away), - (worker 1 leaves and all its pending tickets transfer to 0) or + (worker 1 comes back). Repeated departures or returns do nothing. Ticket numbers start at 1 and increase by one for every append. Within each queue preserve ascending ticket number, even on transfer. No ticket is processed during the sequence.",
    files: {
        'dispatch.cjs': `const { lists } = require('./lists.cjs');
const { roster } = require('./roster.cjs');
module.exports = function run(steps) {
  const pending = lists(), team = roster(pending);
  let next = 1;
  for (const c of steps) {
    if (c === '+' || c === '-') team.set(c === '+');
    else pending.add(team.owner(c), next++);
  }
  return pending.read(0);
};`,
        'roster.cjs': `exports.roster = pending => {
  let present = true;
  return {
    owner: route => Number(route === 'b' && present),
    set(active) {
      if (present === active) return;
      present = active;
      if (!active) pending.move(1, 0);
    }
  };
};`,
        'lists.cjs': `exports.lists = () => {
  const queues = [[], []];
  return {
    add: (who, number) => queues[who].push(number),
    read: who => queues[who].slice(),
    move(from, to) {
      const next = queues[from].splice(0), dest = queues[to];
      if (!next.length) return;
      const index = dest.findIndex(n => n > next[0]);
      if (index < 0) dest.push(...next);
      else dest.splice(index, 0, ...next);
    }
  };
};`,
    },
    findings: [
        "An older ticket can end up behind a newer one in worker 0's queue.",
        "After a worker returns, a second departure can duplicate a ticket already transferred to worker 0.",
    ],
} as const;
