import { expect, test } from 'vitest';
import { CREDENTIAL_STORES, GENERIC_HOST_PATHS, credentialPresent, scanImage, type ScanItem } from '../../../../../server/overseer/guest/battery/image-scan';
import { redactEvidence } from '../../../../../server/incidents/redact-evidence';

const HOST = '/Users/someone/Projects/checkout/.claude/worktrees/synthetic-worktree';
const markers = { hostSpecific: [HOST, 'synthetic-host-name', ''], generic: GENERIC_HOST_PATHS, stores: CREDENTIAL_STORES };
const owned = (path: string, text: string): ScanItem => ({ type: 'file', path, origin: 'owned', sha256: 'a'.repeat(64), bytes: Buffer.from(text) });
const vendor = (path: string, bytes: Uint8Array): ScanItem => ({ type: 'file', path, origin: 'vendor', sha256: 'b'.repeat(64), bytes });
const TOKEN = 'ghp_' + 'A1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q7r8';

test('a clean inventory reports full coverage and nothing to fail', () => {
    const report = scanImage([
        { type: 'directory', path: 'opt/claude' }, { type: 'symlink', path: 'bin/busybox', target: 'busybox.static' },
        owned('usr/lib/python3.14/reader_init.py', 'PORT = "/dev/hvc0"\n'), vendor('opt/claude/pinned/claude', Buffer.from('plain vendor bytes')),
        { type: 'text', path: '(kernel command line claude)', text: 'console=ttynull loglevel=0 quiet panic=-1 rdinit=/init overseer.reader=claude' },
    ], markers, redactEvidence);
    expect(report).toMatchObject({ entries: 5, coverage: true, hostSpecific: [], ownedCredentials: [], ownedPaths: [], storeEntries: [], vendorConstants: [] });
    expect(report.bytesScanned).toBeGreaterThan(0);
});

test('a host-specific path fails in vendor and owned bytes, by marker index, never by value', () => {
    const report = scanImage([owned('etc/overseer/claude.json', `{"cwd":"${HOST}/x"}`), vendor('opt/codex/pinned/codex', Buffer.from(`xx${HOST}yy`)),
        { type: 'symlink', path: 'opt/link', target: `${HOST}/target` }, { type: 'text', path: '(recipe)', text: 'built on synthetic-host-name' }], markers, redactEvidence);
    expect(report.hostSpecific).toEqual([
        { path: 'etc/overseer/claude.json', marker: 0 }, { path: 'opt/codex/pinned/codex', marker: 0 }, { path: 'opt/link', marker: 0 }, { path: '(recipe)', marker: 1 },
    ]);
    expect(JSON.stringify(report)).not.toContain(HOST);
});

test('generic path literals and credential-store names are constants in vendor bytes and failures in owned bytes', () => {
    const text = 'aa/Users/bb/private/tmp/cc.credentials.json dd/Users/';
    const report = scanImage([
        vendor('opt/claude/pinned/claude', Buffer.from(text)),
        owned('usr/lib/python3.14/reader_result.py', 'HOME = "/private/var/x"\n'),
        { type: 'file', path: 'run/r/home/.credentials.json', origin: 'owned', sha256: 'c'.repeat(64), bytes: Buffer.from('{}') },
    ], markers, redactEvidence);
    expect(report.vendorConstants.map(item => [item.marker, item.offset])).toEqual([
        ['/Users/', text.indexOf('/Users/')], ['/Users/', text.lastIndexOf('/Users/')], ['/private/tmp/', text.indexOf('/private/tmp/')], ['.credentials.json', text.indexOf('.credentials.json')],
    ]);
    expect(report.vendorConstants.every(item => item.sha256 === 'b'.repeat(64))).toBe(true);
    expect(report.ownedPaths).toEqual([{ path: 'usr/lib/python3.14/reader_result.py', marker: '/private/var/' }]);
    expect(report.storeEntries).toEqual(['run/r/home/.credentials.json']);
});

test('a synthetic token in an owned file is a credential failure; vendor bytes are not scanned for patterns', () => {
    const report = scanImage([owned('opt/claude/claude', `token = "${TOKEN}"\n`), vendor('opt/codex/pinned/codex', Buffer.from(`x ${TOKEN} y`))], markers, redactEvidence);
    expect(report.ownedCredentials).toEqual(['opt/claude/claude']);
    expect(report.vendorConstants).toEqual([]);
    expect(JSON.stringify(report)).not.toContain(TOKEN);
});

test('an unreadable file is a coverage gap, and redaction placeholders already present are not new findings', () => {
    expect(scanImage([{ type: 'file', path: 'opt/x', origin: 'vendor', sha256: 'd'.repeat(64), bytes: undefined as never }], markers, redactEvidence).coverage).toBe(false);
    expect(credentialPresent('already [redacted] text', redactEvidence)).toBe(false);
    expect(credentialPresent(`key ${TOKEN}`, redactEvidence)).toBe(true);
});

test('a structural credential fails the scan and cannot appear through another marker', () => {
    const report = scanImage([
        vendor(HOST + '/' + TOKEN + '/auth.json', Buffer.from('"/Users/generic/path"')),
        { type: 'symlink', path: 'owned/link', target: HOST + '/' + TOKEN },
    ], markers, redactEvidence);
    expect(report.ownedCredentials).toEqual(['entry #1', 'entry #2']);
    expect(report.hostSpecific.map(hit => hit.path)).toEqual(['entry #1', 'entry #2']);
    expect(report.vendorConstants[0].path).toBe('entry #1');
    expect(report.storeEntries).toEqual(['entry #1']);
    expect(JSON.stringify(report)).not.toContain(TOKEN);
});
