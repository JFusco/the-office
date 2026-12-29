import { readFileSync, existsSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { CommandFailure } from '../../../../../server/workers/process';
import { stoppedDeliveryTitle } from '../../../../../server/conversations/stopped-delivery-title';
import { deliveryRetryDecision } from '../../../../../server/delivery/attempts/delivery-retry';
import { requeuePRReview } from '../../../../../server/scheduling/review-transitions';
import { sha } from '../../../../../server/store/readback-evidence';
import type { StageResult } from '../../../../../src/shared';
import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { majorFixture } from './fixture';

vi.mock('../../../../../server/delivery/readiness/publisher-wait', () => ({ publisherWait: async () => undefined }));
afterEach(cleanupFakes);

async function scheduledMajor() {
    const f = majorFixture(), { job, delivery, store, pr } = f;
    const bot = { id: 351979519, login: 'pin-courier[bot]' };
    job.mergeAuthorization = { head: job.head, at: store.clock.now().toISOString() } as typeof job.mergeAuthorization;
    Object.assign(pr, { user: bot });
    Object.assign(pr.base, { repo: pr.head.repo });
    const execute = delivery.execute, api = delivery.api;
    delivery.execute = async (program, args, opts) => {
        if (program === 'gh' && args[1].includes('/pulls/200/commits')) return JSON.stringify([[{
            sha: job.head, author: bot, committer: { login: 'web-flow' },
            commit: { message: 'bump vite\n\nOffice-Update-Type: major', verification: { verified: true } },
        }]]);
        return execute(program, args, opts);
    };
    delivery.api = async path => {
        if (path.includes('/check-runs')) return { total_count: 1, check_runs: [
            { id: 1, head_sha: job.head, status: 'completed', conclusion: 'success' }] };
        if (path.endsWith('/status')) return { sha: job.head, state: 'pending', total_count: 0, statuses: [] };
        return api(path);
    };
    await claimedDelivery(store, job, () => delivery.merge(job));
    expect(job.stage).toBe('validate');
    return f;
}

test('a signed green major visits QA and Lead via the scheduled stages before any merge write', async () => {
    const { store, job, delivery } = await scheduledMajor();
    await claimedDelivery(store, job, () => delivery.step(job));
    expect(job.stage, job.detail).toBe('lead-pr');
    await claimedDelivery(store, job, () => delivery.step(job));
    expect(job.stage, job.detail).toBe('merge');
    expect(job.steps.map(s => s.stage)).toEqual(['major-checks', 'major-review']);
    expect(job.mergeAttempt).toBeUndefined();
});

test.each([
    ['lead', 'read release notes', false, 'unclassified', 'Major review is incomplete'],
    ['qa', 'inspect files', false, 'unclassified', 'Major QA case selection is incomplete'],
    ['qa', 'inspect files', true, 'uncertain-effect', 'Unresolved external writes require readback'],
    ['qa', 'edit pull request', false, 'uncertain-effect', 'Unresolved external writes require readback'],
] as const)('%s reports %s with uncertainty %s', async (role, action, uncertain, kind, detail) => {
    const { store, job, delivery, engine } = await scheduledMajor();
    const step = () => claimedDelivery(store, job, () => delivery.step(job));
    if (role === 'lead') await step();
    const original = delivery.execute;
    const sandbox = vi.fn();
    delivery.execute = async (program, args, options) => {
        if (program === '/usr/bin/sandbox-exec') sandbox();
        return original(program, args, options);
    };
    const receipt = { id: 'reported', action, target: 'fixture', verified: false, uncertain, detail: 'Worker observation' };
    const run = engine.agents.run;
    const worker = vi.spyOn(engine.agents, 'run').mockImplementationOnce(async (...args) => {
        expect(args[0]).toBe(role);
        const result = await run(...args);
        (result as StageResult).receipts.push(receipt);
        const work = store.state.workLog!.at(-1)!;
        const dir = resolve(store.dataRoot, 'sessions', work.id);
        const saved = JSON.stringify({ session: work.sessionId, provider: work.provider, result });
        writeFileSync(resolve(dir, 'result.json'), saved);
        writeFileSync(resolve(dir, 'execution-completion.json'), JSON.stringify({
            workerId: work.id, session: work.sessionId, provider: work.provider, resultSha256: sha(saved),
        }));
        return result;
    });
    await step();
    expect(job).toMatchObject({ status: 'blocked', stop: { kind } });
    expect(job.detail).toContain(detail);
    expect(stoppedDeliveryTitle(job).startsWith('Read back ')).toBe(kind === 'uncertain-effect');
    expect(sandbox).not.toHaveBeenCalled();
    if (kind === 'uncertain-effect') {
        expect(job.steps).toHaveLength(1);
        expect(job.steps[0]).toMatchObject({ stage: 'major-checks-refused', workerId: store.state.workLog!.at(-1)!.id });
        expect(job.steps[0].result).toEqual(await worker.mock.results[0].value);
    } else if (role === 'lead') {
        expect(job.steps.map(s => s.stage)).toEqual(['major-checks']);
        expect(requeuePRReview(store, job)).toContain('Read-only PR reassessment queued');
        expect(job.status).toBe('queued');
    } else {
        expect(job.steps).toHaveLength(0);
    }
});

test.each(['before', 'after'] as const)('a stdout-only %s failure is saved and passed to the next authorized worker', async side => {
    const { store, job, delivery, live, pr, engine } = await scheduledMajor();
    const original = delivery.execute, worker = vi.spyOn(engine.agents, 'run');
    const step = () => claimedDelivery(store, job, () => delivery.step(job));
    delivery.execute = async (program, args, options) => {
        if (args.includes('--test') && options?.cwd?.endsWith('/' + side)) {
            options.onSpawn!(999999);
            options.onOutput!('stdout', '# earlier completed test output\n'.repeat(2500));
            options.onOutput!('stdout', 'ok 1 - supports usage\nok 2 - rejects invalid\nnot ok 3 - unrelated sibling\n');
            options.onOutput!('stdout', '  message: expected a valid result\n  apiKey=fixture');
            options.onOutput!('stdout', 'PrivateValue\n');
            throw Object.assign(new CommandFailure('no provider diagnostic', 'uncertain-effect', true), { nativeExitCode: 1 });
        }
        return original(program, args, options);
    };
    await step();
    expect(job).toMatchObject({ stage: 'validate', status: 'blocked', steps: [], stop: { kind: 'local-qa',
        localQA: { step: 'test', side, outcome: 'failed', exit: 1 } } });
    expect(deliveryRetryDecision(store, job, store.clock.now()).state).toBe('none');
    expect(stoppedDeliveryTitle(job)).toContain('Tests failed (exit 1) ' + side);
    const path = resolve(store.dataRoot, 'ticket-work', job.id, job.stop!.localQA!.diagnostic);
    expect(path).not.toContain('.office-scratch');
    expect(existsSync(resolve(path, '../..', side + '.json'))).toBe(false);
    const bytes = readFileSync(path);
    expect(bytes.length).toBeLessThan(70 * 1024);
    const record = JSON.parse(bytes.toString());
    expect(record).toMatchObject({ step: 'test', side, exit: 1, signal: null, group: 999999, terminated: true,
        sha: side === 'before' ? live.base : pr.merge_commit_sha, head: job.head, candidate: expect.stringMatching(/^[a-f0-9]{64}$/),
        executable: expect.stringContaining('node'), packageManager: 'pnpm@12.29.0', runtime: process.version,
        command: ['--test', '--test-reporter=tap', 'usage.test.ts'], stdout: expect.stringContaining('not ok 3'), stderr: '',
        cases: [{ id: 'positive', title: 'supports usage' }, { id: 'negative', title: 'rejects invalid' }] });
    expect(record.stdout).toContain('expected a valid result');
    expect(record.stdout).toContain('[output truncated]');
    expect(record.stdout).toContain('apiKey=[redacted]');
    expect(record.stdout).not.toContain('fixturePrivateValue');
    expect(record.stdout.length).toBeLessThanOrEqual(64 * 1024);
    delivery.execute = original;
    job.status = 'queued';
    await step();
    expect(worker.mock.calls.at(-1)![1]).toContain(path);
    expect(job.stage, job.detail).toBe('lead-pr');
});

test('an unresolved write still owns the stop when the local test fails during the same stage', async () => {
    const { store, job, delivery } = await scheduledMajor();
    const original = delivery.execute;
    delivery.execute = async (program, args, options) => {
        if (args.includes('--test')) {
            store.putEffect({ id: 'original', work: { projectId: store.project.id, kind: 'delivery', id: job.id }, attemptId: job.id,
                operation: 'github-pr-comment', target: job.prUrl, authorization: 'office-harness', payload: {}, expectedState: {},
                status: 'uncertain', createdAt: '', dispatchedAt: store.clock.now().toISOString(), verifiedAt: '', receipt: null, error: '', elapsedMs: null });
            throw Object.assign(new CommandFailure('local exit', 'uncertain-effect', true), { nativeExitCode: 1 });
        }
        return original(program, args, options);
    };
    await claimedDelivery(store, job, () => delivery.step(job));
    expect(job.stop?.kind).toBe('uncertain-effect');
    expect(stoppedDeliveryTitle(job)).toBe('Read back ' + job.key + ' delivery');
    expect(store.getEffect('original')).toMatchObject({ operation: 'github-pr-comment', status: 'uncertain' });
    expect(job.steps).toHaveLength(0);
});
