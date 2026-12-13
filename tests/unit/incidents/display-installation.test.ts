import { createHash } from 'node:crypto';
import { chmodSync, linkSync, readFileSync, renameSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { displaySpecs, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_INPUT, DISPLAY_PROBE, DISPLAY_REVERSED } from '../../../server/incidents/display-check';
import { displayEnabled, parseUniqueJson, readDisplay, selectedDisplay } from '../../../server/incidents/display-installation';
import { check, installation, loaded, merge } from './display-fixture';

test('only the explicit private opt-in enables a check, and PAUSE stops it immediately', () => {
    const { data, dir, file } = installation();
    expect(displayEnabled(data)).toBe(true);
    writeFileSync(join(dir, 'PAUSE'), '');
    expect(displayEnabled(data)).toBe(false);
    unlinkSync(join(dir, 'PAUSE'));
    chmodSync(file, 0o644);
    expect(displayEnabled(data)).toBe(false);
    chmodSync(file, 0o600);
    chmodSync(dir, 0o770);
    expect(displayEnabled(data)).toBe(false);
    chmodSync(dir, 0o700);
    expect(displayEnabled(data)).toBe(true);
    linkSync(file, file + '.copy');
    expect(displayEnabled(data)).toBe(false);
    unlinkSync(file);
    expect(displayEnabled(data)).toBe(false);
    symlinkSync(file + '.copy', file);
    expect(displayEnabled(data)).toBe(false);
    unlinkSync(file);
    renameSync(file + '.copy', file);
    for (const value of ['{', '{}', JSON.stringify({ version: 1, probe: DISPLAY_PROBE, input: true }), JSON.stringify({ version: 2, probe: DISPLAY_PROBE })]) {
        writeFileSync(file, value);
        expect(displayEnabled(data)).toBe(false);
    }
});

test('only the exact released bytes, result and fixed counters make a reading', () => {
    const { data } = installation(), before = check(), after = check(merge, true);
    for (const proof of [before, after]) {
        const text = proof === before ? DISPLAY_REVERSED : DISPLAY_EXPECTED;
        const revision = loaded(proof), identity = () => proof.release;
        let input: unknown;
        expect(readDisplay(data, revision, identity, item => { input = item; return text; })).toEqual(proof);
        expect(input).toBe(DISPLAY_INPUT);
        expect(readDisplay(data, revision, identity, () => proof === before ? DISPLAY_EXPECTED : DISPLAY_REVERSED)).toBeNull();
        expect(readDisplay(data, revision, identity, () => 'different')).toBeNull();
        expect(readDisplay(data, revision, identity, () => { throw Error('no answer'); })).toBeNull();
        for (const manifest of [[], [...revision.manifest, ...revision.manifest], [{ ...revision.manifest[0], hash: 'd'.repeat(64) }]])
            expect(readDisplay(data, { ...revision, manifest }, identity, () => text)).toBeNull();
        expect(readDisplay(data, revision, () => ({ ...proof.release, hash: 'd'.repeat(64) }), () => text)).toBeNull();
        expect(readDisplay(data, revision, () => ({ status: 'unknown', reason: 'stale' }), () => text)).toBeNull();
    }
});

test('the real selector measures the mixed case in one of the two approved orders', () => {
    const { data } = installation();
    const bytes = readFileSync(new URL('../../../src/health/blocked-summary.ts', import.meta.url));
    const hash = createHash('sha256').update(bytes).digest('hex');
    expect([DISPLAY_BEFORE_SHA256, DISPLAY_AFTER_SHA256]).toContain(hash);
    const revision = loaded();
    revision.manifest[0].hash = hash;
    const reading = readDisplay(data, revision, () => check().release);
    expect(reading?.result).toBe(hash === DISPLAY_BEFORE_SHA256 ? 'failed' : 'passed');
});

test('the private selection must match the released file, output and check throughout observation', () => {
    const { data, file } = installation();
    const select = (probe: unknown) => writeFileSync(file, JSON.stringify({ version: 1, probe }));
    const { release } = check();
    for (const spec of displaySpecs.slice(1)) {
        select(spec.probe);
        expect(selectedDisplay(data)).toBe(spec.probe);
        expect(displayEnabled(data)).toBe(false);
        expect(readDisplay(data, loaded(), () => release)).toBeNull();
        const hash = createHash('sha256').update(readFileSync(spec.file)).digest('hex');
        const revision = { hash: release.hash, manifest: [{ path: spec.file, hash }] };
        expect(readDisplay(data, revision, () => release)).toEqual({
            probe: spec.probe, selector: hash, result: hash === spec.before ? 'failed' : 'passed', release,
        });
        const opposite = hash === spec.before ? spec.after : spec.before;
        expect(readDisplay(data, { ...revision, manifest: [{ path: spec.file, hash: opposite }] }, () => release)).toBeNull();
        expect(readDisplay(data, revision, () => { select(DISPLAY_PROBE); return release; })).toBeNull();
    }
    for (const invalid of [undefined, null, '__proto__', displaySpecs.map(s => s.probe), 'all']) {
        select(invalid);
        expect(selectedDisplay(data)).toBeUndefined();
        expect(readDisplay(data, loaded(), () => release)).toBeNull();
    }
});

test('duplicate probe members disable both display checks even with matching release files', () => {
    const { data, file } = installation();
    const { release } = check();
    const specs = displaySpecs.slice(1);
    const revision = { hash: release.hash, manifest: specs.map(spec => ({
        path: spec.file, hash: createHash('sha256').update(readFileSync(spec.file)).digest('hex'),
    })) };
    for (const [first, second] of [specs, [...specs].reverse()]) {
        writeFileSync(file, `{"version":1,"probe":"${first.probe}","probe":"${second.probe}"}`);
        expect(selectedDisplay(data)).toBeUndefined();
        for (const spec of specs) expect(displayEnabled(data, spec.probe)).toBe(false);
        expect(readDisplay(data, revision, () => release)).toBeNull();
    }
});

test('only duplicate names in the same object are ambiguous, including escaped keys', () => {
    for (const raw of ['[{"a":1},{"a":2}]', '{"a":{"a":1}}', JSON.stringify({ a: '{"a":1}', b: 'x:}' })])
        expect(parseUniqueJson(raw)).toStrictEqual(JSON.parse(raw));
    for (const raw of ['{"a":1,"a":2}', '{"a":{"x":1,"x":2}}', '{"a":1,"\\u0061":2}'])
        expect(() => parseUniqueJson(raw)).toThrow('Duplicate JSON object member');
});

test.each(displaySpecs.slice(1))('control drift suppresses $probe even when its selector still matches', spec => {
    const { data, file } = installation();
    writeFileSync(file, JSON.stringify({ version: 1, probe: spec.probe }));
    const { release } = check();
    const hash = createHash('sha256').update(readFileSync(spec.file)).digest('hex');
    const revision = { hash: release.hash, manifest: [{ path: spec.file, hash }] };
    expect(readDisplay(data, revision, () => release)?.probe).toBe(spec.probe);
    const control = vi.spyOn(spec.control!, 'read');
    try {
        control.mockReturnValueOnce(null);
        expect(readDisplay(data, revision, () => release)).toBeNull();
        control.mockImplementationOnce(() => { throw Error('unavailable'); });
        expect(readDisplay(data, revision, () => release)).toBeNull();
    } finally { control.mockRestore(); }
});
