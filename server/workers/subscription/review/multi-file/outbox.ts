export const outbox = {
    change: "Keep a bounded local outbox by dropping delivered rows on restart. Rebuild the sequence counter from durable rows and keep the receiver's existing idempotency handling.",
    contract: "run(steps) returns the payloads applied at the receiver in order. The string has 0 to 7 commands. Each + appends a distinct event, numbered from 1 in arrival order. Each s sends the oldest pending event and records its acknowledgement. Each ! sends it but loses the acknowledgement, leaving it pending. Sends on an empty queue do nothing. Each r restarts the sender. The receiver must apply each sent event once on first receipt, even across restarts.",
    files: {
        'relay.cjs': `const { open } = require('./outbox.cjs');
const { receiver } = require('./receiver.cjs');
module.exports = function run(steps) {
  const disk = [], sink = receiver();
  let box = open(disk), payload = 0;
  for (const op of steps) {
    if (op === '+') box.append(++payload);
    if (op === 'r') box = open(disk);
    if (op === 's' || op === '!') {
      const row = box.peek();
      if (row && sink.send(row) && op === 's') row.sent = true;
    }
  }
  return sink.applied;
};`,
        'outbox.cjs': `exports.open = disk => {
  const offset = disk.findIndex(row => !row.sent);
  const high = disk.at(-1)?.seq ?? 0;
  disk.splice(0, offset < 0 ? disk.length : offset);
  let next = high + 1;
  return {
    append: payload => disk.push({ seq: next++, payload, sent: false }),
    peek: () => disk.find(row => !row.sent)
  };
};`,
        'receiver.cjs': `exports.receiver = () => {
  const seen = new Set(), applied = [];
  return { applied, send({ seq, payload }) {
    const key = 'events/' + seq;
    if (!seen.has(key)) applied.push(payload);
    seen.add(key);
    return true;
  } };
};`,
    },
    findings: [
        "Losing an acknowledgement can cause one payload to be applied twice.",
        "A distinct sent payload can be silently suppressed even with no lost acknowledgement.",
    ],
} as const;
