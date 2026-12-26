export const search = {
    change: "Share in-flight directory searches across tabs. A refresh drops the lookup for new callers, but existing callers still receive their original response.",
    contract: "run(steps) resolves to the ordered list of request numbers observed by callers in call order. The string has 0 to 7 commands. Each q queries the same directory and must join the current unfinished request or start one if none. Each r refreshes, detaching the current request without starting one. Each f finishes the oldest unfinished request (including detached ones), doing nothing if none. Number actual requests from 1. After all commands, finish any remaining requests in order. Use native promises, FIFO microtasks and no other activity.",
    files: {
        'tabs.cjs': `const { transport } = require('./transport.cjs');
const { directory } = require('./directory.cjs');
module.exports = async function run(steps) {
  const api = transport(), service = directory(api), calls = [];
  for (const op of steps) {
    if (op === 'q') calls.push(service.query());
    if (op === 'r') service.refresh();
    if (op === 'f') api.finish();
    await Promise.resolve();
  }
  api.flush();
  return Promise.all(calls);
};`,
        'directory.cjs': `exports.directory = api => {
  let current;
  return {
    refresh() { current = undefined; },
    query() {
      if (!current) {
        const request = api.start();
        current = request.finally(() => {
          if (current === shared) current = undefined;
        });
        const shared = current;
      }
      return current;
    }
  };
};`,
        'transport.cjs': `exports.transport = () => {
  let issued = 0;
  const wait = [];
  const finish = () => wait.shift()?.();
  return {
    start() {
      const number = ++issued;
      return new Promise(resolve => wait.push(() => resolve(number)));
    },
    finish,
    flush() { while (wait.length) finish(); }
  };
};`,
    },
    findings: [
        "Finishing a detached request can make two callers who should share its replacement receive different numbers.",
        "A query immediately following completion of the current request can receive the just-finished request number.",
    ],
} as const;
