import { afterEach, expect, test } from 'vitest';
import { readFileSync, readdirSync, unlinkSync } from 'node:fs';
import { resolve } from 'node:path';
import { CommandFailure } from '../../../../../server/workers/process';
import { lifecycleRecorder } from '../../../../../server/workers/lifecycle/recorder';
import { EffectUncertainError } from '../../../../../server/store/effects';
import { cleanupFakes } from '../../support/fake-github';
import { majorFixture } from './fixture';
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
    f.delivery.execute = async (program, args, options) => args.includes('--test') ? report : original(program, args, options);
    await f.gate();
    if (outcome === 'passed') {
        await f.step();
        expect(f.job.stage).toBe('lead-pr');
        return;
    }
    await expect(f.step()).rejects.toMatchObject({ evidence: { outcome, exit: 0 } });
    expect(f.job.steps).toHaveLength(0);
});

test('both passing receipts retain selected TAP cases beyond the diagnostic budget', async () => {
    const f = majorFixture(), original = f.delivery.execute;
    const prefix = Array.from({ length: 3500 }, (_, index) => 'ok ' + (index + 1) + ' - earlier case\n').join('');
    const selected = 'ok 3501 - supports usage\nok 3502 - rejects invalid\n';
    expect(prefix.length).toBeGreaterThan(64 * 1024);
    f.delivery.execute = async (program, args, options) => {
        if (!args.includes('--test')) return original(program, args, options);
        options!.onOutput!('stdout', 'apiKey=fixture');
        options!.onOutput!('stdout', 'PrivateValue\n' + prefix);
        options!.onOutput!('stdout', selected);
        return 'apiKey=fixturePrivateValue\n' + prefix + selected;
    };
    await f.gate();
    await f.step();
    expect(f.job.stage).toBe('lead-pr');
    const root = f.job.steps[0].major!.root;
    for (const side of ['before', 'after']) {
        const { output } = JSON.parse(readFileSync(resolve(root, side + '.json'), 'utf8'));
        expect(output).toContain(selected);
        expect(output).toContain('[redacted]');
        expect(output).not.toContain('fixturePrivateValue');
        const { stdout } = JSON.parse(readFileSync(resolve(root, 'diagnostics', side + '-test.json'), 'utf8'));
        expect(stdout.length).toBeLessThanOrEqual(64 * 1024);
    }
});

test('an unresolved provider operation keeps its own identity', async () => {
    const f = majorFixture(), original = f.delivery.execute;
    const error = new EffectUncertainError('original', 'read back original operation');
    f.delivery.execute = async (program, args, options) => {
        if (args.includes('--test')) throw error;
        return original(program, args, options);
    };
    await f.gate();
    await expect(f.step()).rejects.toBe(error);
});
