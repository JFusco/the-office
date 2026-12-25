const { basename } = require('node:path');
const { spawnSync } = require('node:child_process');
// Check sandbox inheritance in every descendant. Only synthetic arguments
// travel back to the observer, which discards them after validation.
const result = spawnSync('/usr/bin/true', [], { stdio: 'ignore' });
console.log(JSON.stringify({ name: basename(process.argv0), denied: result.error?.code === 'EPERM', args: process.argv.slice(2) }));
