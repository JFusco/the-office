export const quiet = {
    change: "Move notification scheduling from a daily local calendar scan to a weekly lookup table. Expand work-night windows once, then reuse the table for each send.",
    contract: "run(day, minute, offset) returns true if a notification must be muted. Input is a UTC weekday (Monday 0 through Sunday 6), minute of day (0 through 1439), and fixed local offset in minutes (-300 or 330), all integers. Local time equals UTC plus offset. Quiet windows start Sunday through Thursday at 22:00 local inclusive and end the next day at 07:00 local exclusive. No other quiet windows or clock changes.",
    files: {
        'notify.cjs': `const { localSlot } = require('./clock.cjs');
const { windows } = require('./calendar.cjs');
const slots = windows([0,1,2,3,6], 22 * 60, 7 * 60);
module.exports = function run(day, minute, offset) {
  const key = localSlot(day, minute, offset);
  return slots.some(([start,end]) => start <= key && key < end);
};`,
        'clock.cjs': `const week = 7 * 1440;
exports.localSlot = (day, minute, offset) =>
  (day * 1440 + minute + offset + week) % week;`,
        'calendar.cjs': `const { bounded } = require('./intervals.cjs');
const day = 1440, week = 7 * day;
exports.windows = (nights, from, to) => nights.flatMap(n => {
  const start = day * n + from;
  const end = day * n + to + (to < from ? day : 0);
  if (end <= week) return [[start, end]];
  const spill = bounded(0, end - week, day);
  return [[start, week], [spill.first, spill.last]];
});`,
        'intervals.cjs': `// Shared with the calendar grid, which paints individual minute cells.
exports.bounded = (start, length, cells) => {
  const first = Math.max(0, start);
  const count = Math.min(cells - first, length);
  return { first, last: first + count - 1 };
};`,
    },
    findings: [
        "A notification outside a quiet window can be suppressed after offset conversion.",
        "A notification inside a quiet window can be delivered after offset conversion.",
    ],
} as const;
