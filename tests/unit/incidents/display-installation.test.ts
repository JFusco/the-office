import { createHash } from 'node:crypto';
import { chmodSync, linkSync, readFileSync, renameSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_INPUT, DISPLAY_PROBE, DISPLAY_REVERSED } from '../../../server/incidents/display-check';
import { displayEnabled, readDisplay } from '../../../server/incidents/display-installation';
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
