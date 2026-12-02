import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { expect, test } from 'vitest';
import { compareSource, immutablePublisherEdition, readCapturedVersion, verifyDocument } from '../../../server/maintenance/source-comparison';
import { missingSourceKey, type ManifestRow } from '../../../server/maintenance/source-observation';
import { spawnCommand } from '../../../server/workers/spawn-command';
import { sha } from '../../../server/store/readback-evidence';

test('the scanner wire fixture resolves literal Unicode code-point passage bounds in both runtimes', () => {
    const dir = mkdtempSync(join(tmpdir(), 'office-source-fixture-'));
    try {
        const fixture = JSON.parse(readFileSync(resolve('tests/fixtures/source-evidence.json'), 'utf8'));
        const path = join(dir, 'document.html');
        writeFileSync(path, fixture.html);
        const actual = JSON.parse(execFileSync('python3', ['-I', '-S', '-B', resolve('server/maintenance/read-accessibility-document.py')], {
            input: JSON.stringify({ path, url: fixture.url, locators: fixture.locators }), encoding: 'utf8',
        }));
        expect(actual.text).toBe(fixture.text);
        const record = { edition: null, sha256: sha(fixture.text), representation: sha(fixture.html), links: [], linkAssociations: [],
            passages: { scope: { ids: fixture.locators.scope, start: fixture.start, end: fixture.end, sha256: sha(fixture.passage) } } };
        expect(verifyDocument(record, fixture.locators, actual)).toEqual({ scope: fixture.passage });
        const shifted = structuredClone(record);
        shifted.passages.scope.start++;
        expect(() => verifyDocument(shifted, fixture.locators, actual)).toThrow('locator map');
    } finally {
        rmSync(dir, { recursive: true, force: true });
    }
});

test('an observed passage survives split UTF-8 stdout while the historical baseline stays unavailable', async () => {
    const root = mkdtempSync(join(tmpdir(), 'office-split-source-'));
    try {
        const fixture = JSON.parse(readFileSync(resolve('tests/fixtures/source-evidence.json'), 'utf8'));
        const observed = { edition: null, sha256: sha(fixture.text), representation: sha(fixture.html), links: [], linkAssociations: [],
            passages: { scope: { ids: fixture.locators.scope, start: fixture.start, end: fixture.end, sha256: sha(fixture.passage) } } };
        const baseline = sha('Synthetic unavailable historical text');
        const row: ManifestRow = { observation: { url: fixture.url, status: 'changed', locators: fixture.locators, baseline,
            sha256: observed.sha256 }, reviewed: null, observed, expectedLinks: null };
        const original = structuredClone(row);
        const delivered: string[] = [];
        const execute: Parameters<typeof readCapturedVersion>[4] = (program, args, options) => {
            const projection = execFileSync(program, args, { input: options?.input });
            const split = projection.indexOf(Buffer.from('😀')) + 1;
            expect(split).toBeGreaterThan(1);
            const ack = join(root, 'first-chunk-read');
            const writer = `
                const fs = require('node:fs');
                const [encoded, offset, ack] = process.argv.slice(1);
                const bytes = Buffer.from(encoded, 'base64');
                process.stdout.write(bytes.subarray(0, Number(offset)));
                const timer = setInterval(() => {
                    if (!fs.existsSync(ack)) return;
                    clearInterval(timer);
                    process.stdout.write(bytes.subarray(Number(offset)));
                }, 5);
            `;
            return spawnCommand(process.execPath, ['-e', writer, projection.toString('base64'), String(split), ack], {
                cwd: root, timeout: 5000, readOnly: true,
                onOutput(stream, text) {
                    if (stream !== 'stdout') return;
                    delivered.push(text);
                    if (delivered.length === 1) writeFileSync(ack, '');
                },
            });
        };
        const result = await compareSource(row, root, execute, (source, version, locators, directory, run) =>
            readCapturedVersion(source, version, locators, directory, run, fixture.html));
        expect(delivered.length).toBeGreaterThanOrEqual(2);
        expect(delivered.join('')).toContain(fixture.text);
        expect(result.observed).toMatchObject({ proof: 'sealed-capture', sha256: observed.sha256 });
        expect(result.scopes).toEqual([{ fragment: 'scope', ids: fixture.locators.scope, reviewed: null,
            observed: fixture.passage, changed: false }]);
        expect(result.gaps).toEqual([expect.objectContaining({ side: 'reviewed', fragment: 'scope',
            key: missingSourceKey(fixture.url, 'reviewed', baseline, fixture.locators) })]);
        expect(row).toEqual(original);
    } finally {
        rmSync(root, { recursive: true, force: true });
    }
});

test('immutable publisher references preserve authority and the requested work', () => {
    const source = 'https://www.w3.org/TR/example/';
    expect(immutablePublisherEdition(source, 'https://www.w3.org/TR/2024/REC-example-20240101/')).toBe(true);
    expect(immutablePublisherEdition(source, source)).toBe(false);
    expect(immutablePublisherEdition(source, 'https://www.w3.org/TR/2024/REC-other-20240101/')).toBe(false);
    expect(immutablePublisherEdition(source, 'https://example.com/TR/2024/REC-example-20240101/')).toBe(false);
});

test('document-wide APG association evidence does not authorize an unchanged fragment', async () => {
    const url = 'https://www.w3.org/WAI/ARIA/apg/patterns/';
    const locators = { first: ['example.first'], second: ['example.second'], '': ['example.index'] };
    const first = 'First link';
    const second = 'Second link';
    const text = first + ' ' + second;
    const version = (destination: string) => {
        const links = [url + destination, url + 'second/'];
        return {
            edition: null, sha256: sha(text), representation: sha(destination),
            passages: {
                first: { ids: locators.first, start: 0, end: first.length, sha256: sha(first) },
                second: { ids: locators.second, start: first.length + 1, end: text.length, sha256: sha(second) },
                '': { ids: locators[''], start: 0, end: text.length, sha256: sha(text) },
            },
            links, linkAssociations: [[sha(first), links[0]], [sha(second), links[1]]] as [string, string][],
        };
    };
    const reviewed = version('first/');
    const observed = version('new-first/');
    const row: ManifestRow = {
        observation: { url, status: 'current', locators, baseline: reviewed.sha256, sha256: observed.sha256 },
        reviewed: { locators, document: reviewed, origin: { run: 1, attempt: 1, revision: 'a'.repeat(40) } },
        observed, expectedLinks: observed.links,
    };
    const result = await compareSource(row, '', async () => '', async () => ({
        passages: { first, second, '': text }, method: 'sealed-capture',
    }));
    expect(result.links?.associationsChanged).toBe(true);
    expect(result.scopes).toEqual(expect.arrayContaining([
        expect.objectContaining({ fragment: 'second', changed: false }),
        expect.objectContaining({ fragment: '', changed: true }),
    ]));
});
