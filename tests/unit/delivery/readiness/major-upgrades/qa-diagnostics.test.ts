import { afterEach, expect, test } from 'vitest';
import { readFileSync, statSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { previousQA, qaTranscript, saveQACommand } from '../../../../../server/delivery/readiness/major-upgrades/qa-diagnostics';
import { cleanupFakes } from '../../support/fake-github';
import { majorFixture } from './fixture';
afterEach(cleanupFakes);

test('redaction spans decoded chunks on each stream and discards an oversized partial credential at the capture limit', () => {
    const log = qaTranscript();
    for (const channel of ['stdout', 'stderr'] as const) {
        log.onOutput(channel, 'not ok 3 - case\nBearer ex');
        log.onOutput(channel, 'ampleToken\npassword=hi');
        log.onOutput(channel, 'ddenValue\nghp_abc');
        log.onOutput(channel, 'sensitive\nhttps://user:' + 'sensitive'.repeat(10000));
        log.onOutput(channel, '@example.org/path');
    }
    for (const stream of Object.values(log.output(''))) {
        expect(stream).toContain('not ok 3 - case');
        expect(stream).toContain('[redacted]');
        expect(stream).not.toMatch(/exampleToken|hiddenValue|sensitive|ghp_/);
        expect(stream).toContain('[output truncated]');
        expect(stream.length).toBeLessThan(66000);
    }
});

test('the prior failure is private, candidate-specific and ignored on replacement', async () => {
    const f = majorFixture();
    await f.gate(); await f.step();
    const { root, candidate } = f.job.steps[0].major!;
    const input = { candidate, head: f.job.head, base: f.live.base, after: f.pr.merge_commit_sha };
    const parent = resolve(root, '..');
    const next = resolve(parent, 'major-checks-other');
    expect(() => saveQACommand(next, { ...input, side: 'after', step: 'test', outcome: 'failed', exit: 1,
        signal: null, group: 123, terminated: true, stdout: 'not ok 1', stderr: '',
        executable: process.execPath, packageManager: 'pnpm@12.29.0', command: ['--test'], cases: [] })).toThrow('Tests failed');
    const path = resolve(next, 'diagnostics/after-test.json');
    expect(statSync(path).mode & 0o777).toBe(0o600);
    expect(JSON.parse(readFileSync(path, 'utf8')).stdout).toBe('not ok 1');
    expect(previousQA(parent, input)).toContain(path);
    expect(previousQA(parent, { ...input, candidate: 'moved' })).toBe('');
    writeFileSync(path, 'replaced');
    expect(previousQA(parent, input)).toBe('');
});
