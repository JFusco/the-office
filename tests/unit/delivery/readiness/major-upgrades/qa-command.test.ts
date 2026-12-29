import { afterEach, expect, test } from 'vitest';
import { existsSync, readFileSync, readdirSync, statSync, unlinkSync } from 'node:fs';
import { resolve } from 'node:path';
import { CommandFailure } from '../../../../../server/workers/process';
import { lifecycleRecorder } from '../../../../../server/workers/lifecycle/recorder';
import { EffectUncertainError } from '../../../../../server/store/effects';
import { sha } from '../../../../../server/store/readback-evidence';
import type { EffectIntent } from '../../../../../src/shared';
import { cleanupFakes } from '../../support/fake-github';
import { majorFixture, writeNativeReport } from './fixture';
afterEach(cleanupFakes);

test.each(['failed', 'timeout', 'interrupted', 'surviving-helpers', 'unavailable'] as const)('a local install that reports %s stops before the tests', async outcome => {
    const f = majorFixture(), original = f.delivery.execute;
    await f.gate();
    if (outcome === 'unavailable') unlinkSync(resolve(f.root, 'Library/pnpm/.tools/pnpm/12.29.0/node_modules/pnpm/bin/pnpm.mjs'));
    const commands: string[][] = [];
    f.delivery.execute = async (program, args, options) => {
        if (program !== '/usr/bin/sandbox-exec') return original(program, args, options);
        commands.push(args);
        expect(options?.readOnly).toBeUndefined();
        expect(options?.signal?.aborted).toBe(false);
        expect(args[1]).toContain('network-outbound');
        const recorder = lifecycleRecorder(999999, async () => '');
        options!.onSpawn!(999999);
        options!.onOutput!('stdout', 'resolving dependencies\n');
        options!.onOutput!('stderr', 'dependency error\napiKey=pri');
        options!.onOutput!('stderr', 'vateToken');
        const lingering = outcome === 'surviving-helpers';
        const error = new CommandFailure('provider wording', 'uncertain-effect', true, lingering ? 'surviving-subprocesses' : undefined);
        if (outcome === 'timeout') {
            error.timedOut = true;
            recorder.signal('term', () => {});
        }
        const code = lingering ? 0 : outcome === 'failed' ? 1 : null;
        const signal = code === null ? 'SIGTERM' : null;
        recorder.exit(code, signal); recorder.close(code, signal);
        if (lingering) { recorder.probe({ state: 'alive' }); recorder.signal('term', () => {}); }
        recorder.probe({ state: 'absent', errno: 'ESRCH' });
        options!.onLifecycle!((await recorder.finish(error.category))!);
        throw error;
    };
    await expect(f.step()).rejects.toMatchObject({ evidence: { side: 'before', step: 'install', outcome } });
    expect(commands).toHaveLength(outcome === 'unavailable' ? 0 : 1);
    const parent = resolve(f.store.dataRoot, 'ticket-work', f.job.id);
    const dir = resolve(parent, readdirSync(parent).find(name => name.startsWith('major-checks-'))!, 'diagnostics');
    expect(readdirSync(dir)).toEqual(['before-install.json']);
    const record = JSON.parse(readFileSync(resolve(dir, 'before-install.json'), 'utf8'));
    expect(record).toMatchObject({ step: 'install', side: 'before', outcome, terminated: true, packageManager: 'pnpm@12.29.0' });
    expect(record.command).toContain('--ignore-scripts');
    expect(record.stderr).not.toContain('privateToken');
    if (outcome === 'unavailable') expect(record.stderr).toContain('executable unavailable');
    else {
        expect(record.stdout).toContain('resolving dependencies');
        expect(record.stderr).toContain('dependency error');
    }
    expect(f.job.steps).toHaveLength(0);
});

test.each([
    ['an ordinary failing sibling', 'ok 1 - supports usage\nok 2 - rejects invalid\nnot ok 3 - sibling', 'failed'],
    ['a failing TODO sibling', 'ok 1 - supports usage\nok 2 - rejects invalid\nnot ok 3 - later # TODO', 'passed'],
    ['a selected TODO case', 'ok 1 - supports usage # TODO\nok 2 - rejects invalid', 'incomplete'],
] as const)('a zero-exit report with %s', async (_case, report, outcome) => {
    const f = majorFixture(), original = f.delivery.execute;
    f.delivery.execute = async (program, args, options) => {
        if (!args.includes('--test')) return original(program, args, options);
        if (outcome === 'passed') await original(program, args, options);
        return report;
    };
    await f.gate();
    if (outcome === 'passed') {
        await f.step();
        expect(f.job.stage).toBe('lead-pr');
        return;
    }
    await expect(f.step()).rejects.toMatchObject({ evidence: { outcome, exit: 0 } });
    expect(f.job.steps).toHaveLength(0);
});

test.each([
    ['duplicate', 'Expected one passing leaf for usage.test.ts titled "rejects invalid"'],
    ['missing report', 'Native test report is missing or empty'],
    ['malformed', 'Native test report is malformed JSON'],
    ['missing digest', 'Expected one complete test reporter digest'],
    ['conflicting digests', 'Expected one complete test reporter digest'],
])('a %s native report leaves a private reason with passing TAP', async (mode, reason) => {
    const f = majorFixture(), execute = f.delivery.execute;
    f.delivery.execute = async (program, args, options) => {
        if (!args.includes('--test')) return execute(program, args, options);
        if (mode === 'missing report') return 'ok 1 - supports usage\nok 2 - rejects invalid';
        if (mode === 'conflicting digests') {
            const output = await execute(program, args, options);
            options!.onOutput!('stderr', 'OFFICE_TEST_REPORT_SHA256=' + sha('another report') + '\n');
            return output;
        }
        const output = await execute(program, args, { ...options, onOutput: () => {} });
        if (mode === 'missing digest') return output;
        const path = resolve(options!.cwd!, '.test-home/paired-results.json');
        const [positive, negative, summary] = JSON.parse(readFileSync(path, 'utf8'));
        summary.data.counts.tests = summary.data.counts.passed = 3;
        writeNativeReport(options!, mode === 'duplicate' ? JSON.stringify([positive, negative, negative, summary]) : '{"apiKey":"fixtureValue"');
        return output;
    };
    await f.gate();
    await expect(f.step()).rejects.toMatchObject({ evidence: { step: 'test', outcome: 'incomplete', exit: 0 } });
    const parent = resolve(f.store.dataRoot, 'ticket-work', f.job.id);
    const { diagnostic } = JSON.parse(readFileSync(resolve(parent, 'last-major-qa-failure.json'), 'utf8'));
    const path = resolve(parent, diagnostic);
    expect(statSync(path).mode & 0o777).toBe(0o600);
    expect(readFileSync(path, 'utf8')).not.toContain('fixtureValue');
    expect(JSON.parse(readFileSync(path, 'utf8'))).toMatchObject({ outcome: 'incomplete', exit: 0, failureMessage: reason });
    expect(existsSync(resolve(path, '../..', 'before.json'))).toBe(false);
    expect(f.job.steps).toHaveLength(0);
});

test.each([false, true])('paired reports retain selected TAP lines beyond the receipt cutoff (failing after sibling %s)', async fails => {
    const f = majorFixture(), original = f.delivery.execute;
    const prefix = '# earlier test output\n'.repeat(51000);
    const selected = 'ok 1 - supports usage\nok 2 - rejects invalid\n';
    expect(prefix.length).toBeGreaterThan(1024 * 1024);
    f.delivery.execute = async (program, args, options) => {
        if (!args.includes('--test')) return original(program, args, options);
        await original(program, args, options);
        const report = prefix + selected + (fails && options!.cwd!.endsWith('/after') ? 'not ok 3 - sibling\n' : '');
        options!.onOutput!('stdout', 'apiKey=fixture');
        options!.onOutput!('stdout', 'PrivateValue\n' + report);
        return 'apiKey=fixturePrivateValue\n' + report;
    };
    await f.gate();
    if (fails) {
        await expect(f.step()).rejects.toMatchObject({ evidence: { side: 'after', outcome: 'failed', exit: 0 } });
        expect(f.job.steps).toHaveLength(0);
    } else {
        await f.step();
        expect(f.job.stage).toBe('lead-pr');
    }
    const parent = resolve(f.store.dataRoot, 'ticket-work', f.job.id);
    const root = resolve(parent, readdirSync(parent).find(name => name.startsWith('major-checks-'))!);
    expect(existsSync(resolve(root, 'after.json'))).toBe(!fails);
    for (const side of fails ? ['before'] : ['before', 'after']) {
        const { output } = JSON.parse(readFileSync(resolve(root, side + '.json'), 'utf8'));
        expect(output.split('\n')).toEqual(expect.arrayContaining(selected.trimEnd().split('\n')));
        expect(output).toContain('[redacted]');
        expect(output).toContain('[output truncated]');
        expect(output).not.toContain('fixturePrivateValue');
        expect(output.length).toBeLessThanOrEqual(1024 * 1024);
        const { stdout } = JSON.parse(readFileSync(resolve(root, 'diagnostics', side + '-test.json'), 'utf8'));
        expect(stdout.length).toBeLessThanOrEqual(64 * 1024);
    }
});

test('an unresolved provider operation keeps its own identity', async () => {
    const f = majorFixture(), { store, job, delivery } = f, original = delivery.execute;
    const error = new EffectUncertainError('original', 'read back original operation', true);
    const at = store.clock.now().toISOString();
    const effect: EffectIntent = {
        id: 'original', work: { projectId: store.project.id, kind: 'delivery', id: job.id }, attemptId: job.id,
        operation: 'github-pr-comment', target: job.prUrl, authorization: 'office-harness', payload: {}, expectedState: {},
        status: 'uncertain', createdAt: at, dispatchedAt: at, verifiedAt: '', receipt: { commentId: 42 },
        error: error.message, elapsedMs: 1, firstVerification: 'returned-false',
    };
    delivery.execute = async (program, args, options) => {
        if (args.includes('--test')) {
            store.putEffect(effect);
            throw error;
        }
        return original(program, args, options);
    };
    await f.gate();
    const thrown = await f.step().catch((failure: unknown) => failure);
    expect(thrown).toBe(error);
    expect(thrown).toMatchObject({ intentId: effect.id, verificationReturnedFalse: true });
    expect(store.getEffect(effect.id)).toEqual(effect);
});
