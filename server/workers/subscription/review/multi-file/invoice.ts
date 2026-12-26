export const invoice = {
    change: "Share the decimal-hours rate calculator between the invoice preview and the final bill. Merge two time entries at the same rate before pricing the line.",
    contract: "run(plan, first, second) returns integer cents. The plan is 'basic' or 'plus', with hourly rates exactly 2010 or 2870 cents respectively. Each entry is 1 to 30 whole minutes. Bill the combined time once, prorating the hourly rate exactly and rounding to the nearest cent with half cents rounded up. Use Node.js binary64 arithmetic when tracing the implementation.",
    files: {
        'invoice.cjs': `const { combine } = require('./entries.cjs');
const { subtotal } = require('./rates.cjs');
module.exports = function run(plan, first, second) {
  const line = combine(plan, [first, second]);
  return Math.round(subtotal(line) * 100);
};`,
        'entries.cjs': `exports.combine = (plan, entries) => {
  const minutes = entries.reduce((sum, value) => sum + value, 0);
  return { plan, quantity: minutes / 60 };
};`,
        'rates.cjs': `const price = { basic: 2010, plus: 2870 };
exports.subtotal = ({ plan, quantity }) => {
  const dollars = price[plan] / 100;
  return quantity * dollars;
};`,
    },
    findings: [
        "A basic invoice can come out one cent short.",
        "A plus invoice can come out one cent short.",
    ],
} as const;
