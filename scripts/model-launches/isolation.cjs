const { spawnSync } = require('node:child_process');
const { readFileSync } = require('node:fs');
const { connect } = require('node:net');
const assert = require('node:assert/strict');

assert.equal(spawnSync('/usr/bin/true', [], { stdio: 'ignore' }).error?.code, 'EPERM');
assert.throws(() => readFileSync('/etc/hosts'), { code: 'EPERM' });
// No listener. A refused connection is not proof of enforced isolation.
const socket = connect(1, '127.0.0.1');
socket.once('connect', () => { throw Error('Network available'); });
socket.once('error', error => {
    assert.equal(error.code, 'EPERM');
    console.log('denied');
});
