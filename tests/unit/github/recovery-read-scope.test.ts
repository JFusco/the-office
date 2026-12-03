import { afterEach, expect, test, vi } from 'vitest';
import { openPullInventory } from '../../../server/delivery/intake/pr-inventory';
import { withGitHubOperation, withGitHubSource, type Runner } from '../../../server/github/call-scope';
import { GitHubCalls } from '../../../server/github/github-calls';
import { RecoveryReadEvidence } from '../../../server/github/recovery-read-evidence';
import { beginRecoveryReadList, beginRecoveryReadVisit, withRecoveryReadList, startRecoveryReadPass, withRecoveryReadPass, finishRecoveryReadPoll } from '../../../server/github/recovery-read-scope';
import { PollTrace } from '../../../server/scheduling/poll-timings';
import { withAssignment } from '../../../server/workers/assignment-context';
import type { WorkClaim } from '../../../src/contracts/work';

afterEach(() => vi.restoreAllMocks());
const project = 'selected', repository = 'private-owner/private-repo';
const selection = { id: project, repository, repo: 'private-repo-path' };
const inventory = (github: GitHubCalls) => ({ store: { project: selection }, execute: github.run }) as Parameters<typeof openPullInventory>[0];
const claim: WorkClaim = { id: 'private-claim', owner: 'private-owner', work: { id: 'private-request', kind: 'reconciliation', projectId: project },
    status: 'running', stage: 'poll', claimedAt: new Date(0).toISOString(), endedAt: '' };

function observe<T>(github: GitHubCalls, work: () => Promise<T>, claimToUse = claim, now = () => 2) {
    const trace = new PollTrace(claimToUse.work.id, null, 1, now);
    trace.start();
    return withAssignment(claimToUse, 'operations', () => withGitHubSource('pr-observation', async () => {
        const pass = github.recoveryReads && startRecoveryReadPass(github.recoveryReads, trace, claimToUse);
        try { return await withRecoveryReadPass(pass, work); }
        finally { trace.finish('completed'); finishRecoveryReadPoll(pass, trace, 'completed'); }
    }, { project }));
}

function reports(github: GitHubCalls) {
    const { recoveryReadAttribution: evidence, ...legacy } = github.report() as ReturnType<GitHubCalls['report']> & {
        recoveryReadAttribution?: ReturnType<RecoveryReadEvidence['report']>;
    };
    return { evidence, legacy };
}

test('the tagged list uses exact witnessed meter units and keeps semantic verdicts independent', async () => {
    const preSpawn = new Error('private pre-spawn error');
    const refused = new Error('You have exceeded a secondary rate limit (HTTP 429)');
    const partial = new Error('HTTP 502');
    const responses = ['[[{"number":42}],[]]', '[[],{}]', preSpawn, partial, refused];
    const gh: Runner = vi.fn(async (_program, _args, options) => {
        const value = responses.shift()!;
        if (value === preSpawn) throw value;
        options?.onSpawn?.(200);
        if (value instanceof Error) throw value;
        return value;
    });
    let now = 1;
    const github = new GitHubCalls(gh, 'test-instance', () => now, undefined, project);
    await observe(github, async () => {
        now++;
        const visit = beginRecoveryReadVisit();
        expect(await openPullInventory(inventory(github), visit, 'firstLook')).toEqual([{ number: 42 }]);
        await expect(openPullInventory(inventory(github), visit, 'originalPrCreateEffect')).rejects.toThrow('inventory is incomplete');
        await expect(openPullInventory(inventory(github), visit, 'postSalvage')).rejects.toBe(preSpawn);
        await expect(openPullInventory(inventory(github), visit, 'postSalvage')).rejects.toBe(partial);
        await expect(openPullInventory(inventory(github), visit, 'postSalvage')).rejects.toBe(refused);
    });
    const { evidence, legacy } = reports(github);
    expect(evidence).toMatchObject({ hourly: {
        firstLook: { physical: { invocations: 1, attempts: 2, pages: 2 }, logical: { accepted: 1 } },
        originalPrCreateEffect: { physical: { invocations: 1, attempts: 2, pages: 2 }, logical: { rejected: 1 } },
        postSalvage: { physical: { invocations: 2, attempts: 2, pages: 0, unknown: 2, failures: 1, refusals: 1 }, logical: { failed: 3 } },
    }, unallocated: { invocations: 0 } });
    expect(legacy.totals).toMatchObject({ invocations: 4, attempts: 6, pages: 4, unknown: 2 });
    expect(JSON.stringify(evidence)).not.toMatch(/private|number|https/);
});

test('overlapping passes keep their immutable visit and a different Office cannot consume its marker', async () => {
    let unblock!: () => void;
    const suspended = new Promise<void>(resolve => { unblock = resolve; });
    const raw: Runner = async (_program, args, options) => { options?.onSpawn?.(1); return args[1] === 'graphql' ? '{}' : '[[]]'; };
    const one = new GitHubCalls(raw, 'one', () => 2, undefined, project);
    const two = new GitHubCalls(raw, 'two', () => 2, undefined, project);
    const a = observe(one, async () => {
        const visit = beginRecoveryReadVisit();
        await suspended;
        await openPullInventory(inventory(one), visit, 'postSalvage');
        return openPullInventory(inventory(two), visit, 'firstLook');
    });
    await observe(one, async () => {
        const visit = beginRecoveryReadVisit();
        await openPullInventory(inventory(one), visit, 'preAdoption');
        await openPullInventory(inventory(one));
        await withGitHubOperation('pr-child', () => one.run('gh', ['api', 'graphql']));
        const endpoint = 'repos/' + repository + '/pulls?state=open&per_page=100';
        const list = beginRecoveryReadList(visit!, 'preAdoption', endpoint);
        await withRecoveryReadList(list, () => one.run('gh', ['api', endpoint, '--paginate', '--slurp', '--include'], { readOnly: true }));
        unblock();
    }, { ...claim, id: 'claim-two', work: { ...claim.work, id: 'request-two' } });
    await a;
    expect(reports(one).evidence).toMatchObject({ polls: [
        { purposes: { postSalvage: { logical: { accepted: 1 } }, preAdoption: { logical: { accepted: 0 } } } },
        { purposes: { preAdoption: { logical: { accepted: 1 } }, postSalvage: { logical: { accepted: 0 } } } },
    ], unallocated: { invocations: 2, pages: 2 } });
    expect(reports(two).evidence).toMatchObject({ polls: [], unallocated: { invocations: 1 } });
});

test.each(['start', 'visit', 'traversal', 'physical', 'logical', 'close', 'finish', 'report'] as const)(
    'a throwing %s hook preserves commands, errors, refusal callback and all legacy accounting', async hook => {
        const fail = new Error('You have exceeded a secondary rate limit (HTTP 429)'), broken = new Error('private observer exception');
        const run = async (enabled: boolean) => {
            const touched: string[] = [], callbacks: boolean[] = [];
            const output = vi.fn();
            const raw: Runner = async (_program, args, options) => {
                touched.push(args.join(' '));
                options?.onSpawn?.(1);
                options?.onOutput?.('stdout', '{}');
                if (args[1] === 'graphql') return '{}';
                throw fail;
            };
            const github = new GitHubCalls(raw, 'same', () => 2, undefined, enabled ? project : undefined);
            const answered = vi.spyOn(github.governor, 'answered'), refused = vi.spyOn(github.governor, 'refused');
            vi.spyOn(github.quota, 'liveWindows').mockReturnValue([]);
            const brokenHook = enabled ? vi.spyOn(github.recoveryReads!, hook).mockImplementation(() => { throw broken; }) : undefined;
            await observe(github, async () => {
                const visit = beginRecoveryReadVisit();
                const scoped = inventory(github);
                scoped.execute = (program, args, options) => github.run(program, args, { ...options, onOutput: output,
                    onGitHubRefusal: (message, receipt) => callbacks.push(message === fail.message && !!receipt?.secondary) });
                await expect(openPullInventory(scoped, visit, 'firstLook')).rejects.toBe(fail);
                expect(await github.run('gh', ['api', 'graphql'])).toBe('{}');
            });
            const { evidence, legacy } = reports(github);
            expect(answered).toHaveBeenCalledTimes(1);
            expect(refused).toHaveBeenCalledTimes(1);
            if (brokenHook) {
                expect(brokenHook).toHaveBeenCalled();
                expect(evidence?.status).toBe(hook === 'report' ? 'unavailable' : 'partial');
                if (['start', 'visit', 'traversal', 'physical'].includes(hook)) expect(evidence?.unallocated.invocations).toBe(1);
            } else expect(evidence).toBeUndefined();
            return { legacy, touched, callbacks, output: output.mock.calls };
        };
        expect(await run(true)).toEqual(await run(false));
    });


test('a list admitted without a retained handle advances loss at its exact ledger completion', async () => {
    let now = 0;
    const gh: Runner = async (_program, _args, options) => { options?.onSpawn?.(123); now = 4; return '[[]]'; };
    const github = new GitHubCalls(gh, 'same', () => now, undefined, project);
    vi.spyOn(github.recoveryReads!, 'traversal').mockReturnValue(undefined);
    now = 1;
    await observe(github, () => openPullInventory(inventory(github), beginRecoveryReadVisit(), 'firstLook'), claim, () => now);
    now = 3_600_002;
    expect(reports(github).evidence).toMatchObject({ status: 'partial', unallocated: { invocations: 1 },
        hourly: { firstLook: { physical: { invocations: 0 } } } });
    now = 3_600_004;
    expect(reports(github).evidence).toMatchObject({ status: 'complete', unallocated: { invocations: 0 } });
});
