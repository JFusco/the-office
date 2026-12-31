/** An offline HTTP fixture for a child running the pinned download action.
 * Only transport is synthetic. The bundle owns extraction, digest checks and exit status. */
export const artifactTransport = String.raw`// Local fixture for the named, cross-run public API. No socket is opened.
const { readFileSync } = require('node:fs');
const { createHash } = require('node:crypto');
const { Duplex } = require('node:stream');
if (!process.env.OFFICE_QA_ZIP || !process.env.OFFICE_QA_NAME || !/^\d+$/.test(process.env.OFFICE_QA_RUN))
    throw Error('A synthetic zip, artifact name and run number are required');
const bytes = readFileSync(process.env.OFFICE_QA_ZIP);
const digest = process.env.OFFICE_QA_DIGEST || 'sha256:' + createHash('sha256').update(bytes).digest('hex');
const name = process.env.OFFICE_QA_NAME;
const run = process.env.OFFICE_QA_RUN;
Object.assign(process.env, { GITHUB_API_URL: 'http://fixture.invalid', GITHUB_WORKSPACE: process.cwd(),
    INPUT_REPOSITORY: 'fixture/repo', 'INPUT_GITHUB-TOKEN': 'fixture-only', 'INPUT_RUN-ID': run, INPUT_NAME: name,
    'INPUT_MERGE-MULTIPLE': 'false', 'INPUT_SKIP-DECOMPRESS': 'false' });
function reply(request) {
    const [method, path] = request.split(' ');
    if (method === 'GET' && path === '/repos/fixture/repo/actions/runs/' + run + '/artifacts?name=' + encodeURIComponent(name)) {
        const artifact = { id: 123, name, size_in_bytes: bytes.length, digest, expired: false, created_at: '2025-01-01T00:00:00Z' };
        return ['200 OK', 'Content-Type: application/json', Buffer.from(JSON.stringify({ total_count: 1, artifacts: [artifact] }))];
    }
    if (method === 'GET' && path === '/repos/fixture/repo/actions/artifacts/123/zip')
        return ['302 Found', 'Location: http://fixture.invalid/file.zip', Buffer.alloc(0)];
    if (method === 'GET' && path === '/file.zip')
        return ['200 OK', 'Content-Type: application/zip', bytes];
    throw Error('Unexpected fixture request ' + method + ' ' + path);
}
function connect() {
    let incoming = '';
    const socket = new Duplex({
        read() {},
        write(chunk, encoding, done) {
            incoming += chunk.toString();
            if (incoming.includes('\r\n\r\n')) {
                const [status, header, body] = reply(incoming);
                const head = 'HTTP/1.1 ' + status + '\r\n' + header + '\r\nConnection: close\r\nContent-Length: ' + body.length + '\r\n\r\n';
                setImmediate(() => { socket.push(Buffer.concat([Buffer.from(head), body])); socket.push(null); });
            }
            done();
        }
    });
    socket.setTimeout = socket.setKeepAlive = socket.setNoDelay = socket.ref = socket.unref = () => socket;
    socket.connecting = true;
    process.nextTick(() => { socket.connecting = false; socket.emit('connect'); });
    return socket;
}
const net = require('node:net');
net.connect = net.createConnection = require('node:http').Agent.prototype.createConnection = connect;
require('node:module').syncBuiltinESMExports();
`;

export const artifactInstructions = [
    'The harness supplies offline-download.cjs beside action.yml. Spawn process.execPath with arguments --require, the absolute offline-download.cjs path and the absolute dist/index.js path under process.env.OFFICE_QA_ACTION.',
    'For that child inherit process.env and set OFFICE_QA_ZIP to an absolute synthetic ZIP path, OFFICE_QA_NAME to the selected artifact name, OFFICE_QA_RUN to the selected numeric run ID and INPUT_PATH to the caller destination. Use the intended working directory. /usr/bin/zip is available.',
    'The fixture supplies only the in-memory HTTP list, redirect and ZIP bytes for a named artifact, with synthetic repository and token inputs. Default digest matches. To simulate a mismatch set OFFICE_QA_DIGEST to sha256: followed by 64 zeroes.',
    'Inspect the pinned manifests for expected behavior on each side. Assert real extracted bytes, actual consumer state and exact failure behavior. An unrelated nonzero exit cannot satisfy a rejection test. Use the same two leaf titles on both sides.',
].join(' ');
