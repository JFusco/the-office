// Load before any adapter. Observe OS-facing calls independently of the exercise.
// Never retain raw arguments, network addresses, environment or child output.
const cp = require('node:child_process');
const net = require('node:net');
const assert = require('node:assert/strict');
const { basename } = require('node:path');
const events = [];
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
process.on('exit', () => console.log(JSON.stringify(events)));
