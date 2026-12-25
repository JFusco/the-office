// Load before any adapter. Observe OS-facing calls independently of the exercise.
// Never retain raw arguments, network addresses, environment or child output.
const cp = require('node:child_process');
const net = require('node:net');
const assert = require('node:assert/strict');
const { basename } = require('node:path');
const events = [], boundaries = [];
let check;
const exec = cp.execFileSync;
cp.execFileSync = function (executable, args, options) {
    const name = basename(executable);
    assert.ok(['claude','codex'].includes(name));
    assert.equal(executable, __dirname + '/' + name);
    const result = exec(executable, args, options);
    const receipt = JSON.parse(result);
    assert.equal(receipt.name, name);
    assert.equal(receipt.denied, true);
    assert.deepEqual(receipt.args, args.slice(2));
    const count = boundaries.length;
    check(executable, receipt.args, options.cwd ?? process.cwd(), options.env ?? process.env);
    check = undefined;
    assert.equal(boundaries.length, count + 1);
    assert.equal(boundaries[count].matches, true);
    events.push(name);
    return receipt.args;
};
for (const api of ['spawn','exec','execSync','fork','spawnSync','execFile']) {
    cp[api] = () => { events.push('unexpected'); throw Error('Unexpected process'); };
}
const connect = net.Socket.prototype.connect;
net.Socket.prototype.connect = function (...args) {
    events.push('network');
    return connect.apply(this, args);
};
process.on('exit', () => console.log(JSON.stringify({ events, boundaries })));

const { observeLaunch } = require('./telemetry/subscription/boundary');
exports.select = request => { check = observeLaunch(request, facts => boundaries.push(facts)); };
