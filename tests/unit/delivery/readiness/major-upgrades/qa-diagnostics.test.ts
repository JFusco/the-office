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

test.each([
    ['stdout', false], ['stdout', true], ['stderr', false], ['stderr', true],
] as const)('an oversized single line keeps useful %s text (final newline %s)', (stream, newline) => {
    const log = qaTranscript();
    const prefix = 'Installation failed with apiKey=fixture';
    const rest = 'PrivateValue ' + 'x'.repeat(70000 - prefix.length - 'PrivateValue '.length);
    log.onOutput(stream, prefix);
    log.onOutput(stream, rest + (newline ? '\n' : ''));
    const output = log.output('');
    expect(output[stream]).toContain('Installation failed with apiKey=[redacted]');
    expect(output[stream]).toContain('[output truncated]');
    expect(output[stream]).not.toMatch(/fixture|PrivateValue/);
    expect(output[stream].length).toBeLessThanOrEqual(65536);
    expect(output[stream === 'stdout' ? 'stderr' : 'stdout']).toBe('');
});

test.each([
    ['stdout', 'TAP version 13\n', '\n'], ['stderr', '', '\nInstall stopped.\n'],
    ['stderr', 'Lockfile is up to date\n', '\nInstall stopped.\n'],
] as const)('retain oversized %s diagnostics between %j and %j', (stream, before, after) => {
    const log = qaTranscript();
    // Put the long text before the credential so it survives redaction.
    log.onOutput(stream, before + 'ERR_PNPM ' + 'x'.repeat(70000) + ' apiKey=fixture');
    log.onOutput(stream, 'PrivateValue' + after);
    const text = log.output('')[stream];
    expect(text.startsWith(before + 'ERR_PNPM ')).toBe(true);
    expect(text.endsWith(' apiKey=[redacted]' + after)).toBe(true);
    expect(text).toContain('[output truncated]');
    expect(text).not.toMatch(/fixture|PrivateValue/);
    expect(text.length).toBeLessThanOrEqual(65536);
});

test.each(['', '# preceding output\n'.repeat(2500)])('the failing Vitest leaf survives a long suite (case %#)', prefix => {
    const passing = '    ok 1 - other feature # time=1.00ms\n'.repeat(1200);
    const failure = '    not ok 2 - usage\n      message: rejected input';
    const stream = prefix + 'TAP version 13\n1..1\nnot ok 1 - usage.test.ts # time=1.00ms {\n' +
        passing + failure + '\n' + passing + '}\n';
    const { stdout } = qaTranscript().output(stream);
    expect(stdout.includes(failure)).toBe(true);
    expect(stdout).toContain('[output truncated]');
    expect(stdout.length).toBeLessThanOrEqual(65536);
});

test('a failed suite hook remains visible when there is no failing leaf', () => {
    const padding = '# ordinary output\n'.repeat(2500);
    const suite = 'not ok 1 - usage.test.ts # time=1.00ms {\n    message: setup failed';
    const { stdout } = qaTranscript().output(padding + suite + '\n}\n' + padding);
    expect(stdout.includes(suite)).toBe(true);
    expect(stdout.length).toBeLessThanOrEqual(65536);
});

test('the reserved TAP excerpt skips TODO points', () => {
    const log = qaTranscript();
    const padding = '# ordinary output\n'.repeat(2500);
    log.onOutput('stdout', padding + 'not ok 1 - expected failure # TODO\n' + padding +
        '    not ok 2 - actual failure\n      message: actual cause\n' + padding);
    const { stdout } = log.output('');
    expect(stdout).toContain('not ok 2 - actual failure\n      message: actual cause');
    expect(stdout).toContain('[output truncated]');
    expect(stdout).not.toContain('expected failure');
    expect(stdout.length).toBeLessThanOrEqual(65536);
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
