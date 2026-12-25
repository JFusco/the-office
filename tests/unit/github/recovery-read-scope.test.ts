import { afterEach, expect, test, vi } from 'vitest';
import { apiRoute } from '../../../server/office/http/api-routes';
import { DATA, ROOT } from '../../../server/office/config';
import { officeCapacity } from '../../../server/office/projects';
import { releaseIdentity } from '../../../server/office/release-identity';
import { appPrincipals } from '../../../server/github/identity/app-readiness';
import * as recoveryScope from '../../../server/github/recovery-read-scope';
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
const endpoint = 'repos/' + repository + '/pulls?state=open&per_page=100';
const listArgs = () => ['api', endpoint, '--paginate', '--slurp'];
const HOUR = 3_600_000;
const noFirstLook = { physical: { invocations: 0, pages: 0 }, logical: { accepted: 0, rejected: 0, failed: 0 } };
function gate() {
    let open!: () => void;
    const wait = new Promise<void>(resolve => { open = resolve; });
    return { wait, open };
}
const inventory = (github: GitHubCalls) => ({ store: { project: selection }, execute: github.run }) as Parameters<typeof openPullInventory>[0];
const claim: WorkClaim = { id: 'private-claim', owner: 'private-owner', work: { id: 'private-request', kind: 'reconciliation', projectId: project },
    status: 'running', stage: 'poll', claimedAt: new Date(0).toISOString(), endedAt: '' };

function observe<T>(github: GitHubCalls, work: () => Promise<T>, claimToUse = claim, now = () => 2, claimRunning = () => true) {
    const trace = new PollTrace(claimToUse.work.id, null, 1, now);
    trace.start();
    return withAssignment(claimToUse, 'operations', () => withGitHubSource('pr-observation', async () => {
        const pass = github.recoveryReads && startRecoveryReadPass(github.recoveryReads, trace, claimToUse, claimRunning);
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
        const args = [...listArgs(), '--include'];
        const list = beginRecoveryReadList(visit!, 'preAdoption', project, args);
        await withRecoveryReadList(list, () => one.run('gh', args, { readOnly: true }));
        unblock();
    }, { ...claim, id: 'claim-two', work: { ...claim.work, id: 'request-two' } });
    await a;
    expect(reports(one).evidence).toMatchObject({ polls: [
        { purposes: { postSalvage: { logical: { accepted: 1 } }, preAdoption: { logical: { accepted: 0 } } } },
        { purposes: { preAdoption: { logical: { accepted: 1 } }, postSalvage: { logical: { accepted: 0 } } } },
    ], hourly: { firstLook: noFirstLook }, unallocated: { invocations: 2, pages: 2 } });
    expect(reports(two).evidence).toMatchObject({ polls: [], hourly: { firstLook: noFirstLook }, unallocated: { invocations: 1 } });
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
                if (['start', 'visit', 'traversal', 'physical', 'logical'].includes(hook)) {
                    expect(evidence).toMatchObject({ unallocated: { invocations: 1 }, hourly: { firstLook: noFirstLook } });
                }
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

test.each(['logical', 'physical after mutation', 'meter setup'] as const)('%s failure leaves success and spawned refusal in the ledger only', async hook => {
    const refusal = new Error('You have exceeded a secondary rate limit (HTTP 429)');
    const run = async (enabled: boolean) => {
        let now = 0;
        const callbacks: unknown[] = [];
        const raw = vi.fn<Runner>().mockImplementation(async (_program, _args, options) => {
            options?.onSpawn?.(4);
            options?.onOutput?.('stdout', '[[]]');
            if (raw.mock.calls.length === 2) throw refusal;
            return '[[{"number":42}]]';
        });
        const github = new GitHubCalls(raw, 'same', () => now, undefined, enabled ? project : undefined);
        const evidence = github.recoveryReads;
        const physical = evidence?.physical.bind(evidence);
        const failure = () => { throw new Error('observer failed'); };
        const broken = enabled ? hook === 'meter setup' ? vi.spyOn(recoveryScope, 'recoveryReadMeter').mockImplementation(failure)
            : hook === 'logical' ? vi.spyOn(evidence!, 'logical').mockImplementation(failure)
                : vi.spyOn(evidence!, 'physical').mockImplementation((...args) => { physical!(...args); return failure(); }) : undefined;
        const scoped = inventory(github);
        scoped.execute = (program, args, options) => github.run(program, args, {
            ...options, onSpawn: pid => callbacks.push(['spawn', pid]), onOutput: (...output) => callbacks.push(output),
            onGitHubRefusal: (message, receipt) => callbacks.push([message, receipt?.secondary]),
        });
        now = HOUR + 1;
        await observe(github, async () => {
            const visit = beginRecoveryReadVisit();
            expect(await openPullInventory(scoped, visit, 'firstLook')).toEqual([{ number: 42 }]);
            await expect(openPullInventory(scoped, visit, 'firstLook')).rejects.toBe(refusal);
        }, claim, () => now);
        expect(raw).toHaveBeenCalledTimes(2);
        if (broken) expect(broken).toHaveBeenCalledTimes(2);
        const report = reports(github);
        if (enabled) expect(report.evidence).toMatchObject({ status: 'partial',
            unallocated: { invocations: 2, pages: 1, refusals: 1 }, hourly: { firstLook: noFirstLook } });
        return { callbacks, legacy: report.legacy };
    };
    expect(await run(true)).toEqual(await run(false));
});

test('a metered list awaiting validation has settled and loses attribution if the verdict cannot prove its claim', async () => {
    let now = 0, failProof = false;
    const metered = gate(), validate = gate();
    const github = new GitHubCalls(async (_program, _args, options) => {
        options?.onSpawn?.(4);
        return '[[{"number":42}],[]]';
    }, 'same', () => now, undefined, project);
    const scoped = inventory(github);
    scoped.execute = async (...args) => {
        const stdout = await github.run(...args);
        metered.open();
        await validate.wait;
        return stdout;
    };
    now = HOUR + 1;
    const read = observe(github, async () => {
        const rows = await openPullInventory(scoped, beginRecoveryReadVisit(), 'firstLook');
        expect(reports(github).evidence).toMatchObject({
            status: 'partial', diagnostics: { inFlight: 0, partialTraversals: 1 },
            hourly: { firstLook: noFirstLook }, polls: [{ endedAt: null, purposes: { firstLook: noFirstLook } }],
            unallocated: { invocations: 1, attempts: 2, pages: 2 },
        });
        return rows;
    }, claim, () => now, () => {
        if (failProof) throw new Error('claim lookup failed');
        return true;
    });
    await metered.wait;
    try {
        expect(reports(github).evidence).toMatchObject({
            status: 'complete', diagnostics: { inFlight: 0, partialTraversals: 1 },
            hourly: { firstLook: { physical: { invocations: 1, pages: 2 }, logical: noFirstLook.logical } },
        });
    } finally {
        failProof = true;
        validate.open();
    }
    await expect(read).resolves.toEqual([{ number: 42 }]);
    const { evidence, legacy } = reports(github);
    expect(legacy.totals).toMatchObject({ invocations: 1, attempts: 2, pages: 2 });
    expect(evidence).toMatchObject({ status: 'partial', hourly: { firstLook: noFirstLook },
        polls: [{ purposes: { firstLook: noFirstLook } }], unallocated: { invocations: 1, attempts: 2, pages: 2 } });
});

test.each(['receipt already pending', 'executor delayed'] as const)('a %s stays unallocated until its receipt expires after closure', async mode => {
    let now = 0;
    const admitted = gate(), dispatch = gate(), dispatched = gate(), finish = gate();
    const raw = vi.fn<Runner>().mockImplementation(async (_program, _args, options) => {
        options?.onSpawn?.(4);
        admitted.open();
        dispatched.open();
        await finish.wait;
        return '[[]]';
    });
    const github = new GitHubCalls(raw, 'same', () => now, undefined, project);
    if (mode === 'receipt already pending') vi.spyOn(github.recoveryReads!, 'close').mockImplementationOnce(() => { throw new Error('close failed'); });
    const scoped = inventory(github);
    if (mode === 'executor delayed') scoped.execute = async (...args) => {
        admitted.open();
        await dispatch.wait;
        return github.run(...args);
    };
    let read!: Promise<any[]>;
    now = 1;
    await observe(github, async () => {
        read = openPullInventory(scoped, beginRecoveryReadVisit(), 'firstLook');
        await admitted.wait;
        now = 10;
    }, claim, () => now);
    expect(reports(github).evidence).toMatchObject({
        diagnostics: { inFlight: 0, partialTraversals: 1 }, polls: [{ endedAt: 10, outcome: 'completed' }],
    });
    now = 11;
    await observe(github, async () => {}, claim, () => now);
    dispatch.open();
    await dispatched.wait;
    now = 20;
    finish.open();
    await expect(read).resolves.toEqual([]);
    expect(raw).toHaveBeenCalledTimes(1);
    expect(reports(github).evidence).toMatchObject({ diagnostics: { inFlight: 0 }, polls: [
        { purposes: { firstLook: noFirstLook } }, { purposes: { firstLook: noFirstLook } },
    ], unallocated: { invocations: 1 }, status: 'partial' });
    now = HOUR + 11;
    expect(reports(github).evidence).toMatchObject({ status: 'partial', unallocated: { invocations: 1 } });
    now = HOUR + 20;
    expect(reports(github).evidence).toMatchObject({ status: 'complete', unallocated: { invocations: 0 } });
});

test('a duplicate dispatch keeps coverage partial through the duplicate receipt timestamp', async () => {
    let now = 0;
    const finish = gate();
    const raw = vi.fn<Runner>().mockImplementation(async (_program, _args, options) => {
        options?.onSpawn?.(1);
        if (raw.mock.calls.length === 2) await finish.wait;
        return '[[]]';
    });
    const github = new GitHubCalls(raw, 'same', () => now, undefined, project);
    const scoped = inventory(github);
    scoped.execute = async (program, args, options) => {
        const first = await github.run(program, args, options);
        now = 10;
        const duplicate = github.run(program, args, options);
        now = 20;
        finish.open();
        await duplicate;
        return first;
    };
    now = 1;
    await observe(github, () => openPullInventory(scoped, beginRecoveryReadVisit(), 'firstLook'), claim, () => now);
    expect(reports(github).evidence).toMatchObject({
        hourly: { firstLook: { physical: { invocations: 1 }, logical: { accepted: 1 } } },
        status: 'partial', unallocated: { invocations: 1 },
    });
    now = HOUR + 11;
    expect(reports(github).evidence).toMatchObject({ status: 'partial', unallocated: { invocations: 1 } });
    now = HOUR + 20;
    expect(reports(github).evidence).toMatchObject({ status: 'complete', unallocated: { invocations: 0 } });
});

test('an over-age traversal is lost with or without an intervening health report', async () => {
    const run = async (sample: boolean) => {
        let now = 0;
        const github = new GitHubCalls(async (_program, _args, options) => {
            options?.onSpawn?.(1);
            now = HOUR + 9;
            if (sample) github.report();
            now++;
            return '[[]]';
        }, 'same', () => now, undefined, project);
        now = 1;
        await observe(github, () => openPullInventory(inventory(github), beginRecoveryReadVisit(), 'firstLook'), claim, () => now);
        return reports(github).evidence;
    };
    const snapshot = await run(true);
    expect(snapshot).toMatchObject({ hourly: { firstLook: noFirstLook }, status: 'partial', unallocated: { invocations: 1 } });
    expect(await run(false)).toEqual(snapshot);
});

test.each(['refused admission', 'stale handles'] as const)('%s leaves a gap until the active capture settles and its receipt expires', async mode => {
    let now = 0;
    const entered = gate(), finish = gate();
    const raw = vi.fn<Runner>().mockImplementation(async (_program, _args, options) => {
        options?.onSpawn?.(4);
        entered.open();
        await finish.wait;
        return '[[{"number":42}],[]]';
    });
    const github = new GitHubCalls(raw, 'same', () => now, undefined, project);
    const recorder = github.recoveryReads!;
    const failedBegin = mode === 'refused admission' ? vi.spyOn(recorder, 'beginGap').mockImplementationOnce(() => {
        throw new Error('gap registration failed');
    }) : undefined;
    if (failedBegin) vi.spyOn(recorder, 'start').mockReturnValueOnce(undefined);
    now = 1;
    const read = observe(github, () => openPullInventory(inventory(github), beginRecoveryReadVisit(), 'firstLook'), claim, () => now);
    await entered.wait;
    try {
        if (failedBegin) {
            expect(failedBegin).toHaveBeenCalledTimes(1);
            expect(reports(github).evidence?.polls).toEqual([]);
        } else {
            expect(reports(github).evidence).toMatchObject({ diagnostics: { inFlight: 1 }, polls: [{ endedAt: null }] });
        }
        now = HOUR + 1;
        expect(reports(github).evidence).toMatchObject({ status: 'partial', polls: [] });
        now += HOUR + 1;
        expect(reports(github).evidence).toMatchObject({ status: 'partial', polls: [] });
    } finally {
        finish.open();
    }
    await expect(read).resolves.toEqual([{ number: 42 }]);
    expect(raw).toHaveBeenCalledTimes(1);
    const completion = now;
    now += HOUR - 1;
    expect(reports(github).evidence).toMatchObject({ status: 'partial', polls: [],
        hourly: { firstLook: noFirstLook }, unallocated: { invocations: 1, attempts: 2, pages: 2 } });
    now = completion + HOUR;
    expect(reports(github).evidence).toMatchObject({ status: 'complete', unallocated: { invocations: 0, pages: 0 } });
});

test('pin, ambient project and actual inventory project exclusions preserve complete coverage', async () => {
    let now = 0;
    const raw = vi.fn<Runner>().mockImplementation(async (_program, _args, options) => {
        options?.onSpawn?.(1);
        return '[[]]';
    });
    const github = new GitHubCalls(raw, 'same', () => now, undefined, project);
    now = HOUR + 1;
    await observe(github, async () => {
        const visit = beginRecoveryReadVisit();
        await withGitHubSource('it', async () => {
            expect(beginRecoveryReadVisit()).toBeUndefined();
            await openPullInventory(inventory(github), visit, 'firstLook');
        }, { project, pin: true });
        await withGitHubSource('pr-observation', async () => {
            expect(beginRecoveryReadVisit()).toBeUndefined();
            await openPullInventory(inventory(github), visit, 'firstLook');
        }, { project: 'other' });
        const foreign = { ...inventory(github), store: { project: { id: 'other', repository: 'other/repo', repo: 'other' } } } as ReturnType<typeof inventory>;
        await openPullInventory(foreign, visit, 'firstLook');
    }, claim, () => now);
    expect(raw).toHaveBeenCalledTimes(3);
    expect(raw.mock.calls[2]?.[1][1]).toBe('repos/other/repo/pulls?state=open&per_page=100');
    expect(reports(github).legacy.totals.invocations).toBe(3);
    expect(reports(github).evidence).toMatchObject({ status: 'complete', polls: [{ coverage: 'complete' }],
        hourly: { firstLook: noFirstLook }, unallocated: { invocations: 1 } });
});

test.each(['unmarked inventory', 'direct copy'] as const)('a nested %s cannot take the outer invocation marker', async mode => {
    const raw = vi.fn<Runner>().mockImplementation(async (_program, _args, options) => {
        options?.onSpawn?.(1);
        return raw.mock.calls.length === 1 ? '[[],[]]' : '[[{"number":42}]]';
    });
    const github = new GitHubCalls(raw, 'same', () => 2, undefined, project);
    const scoped = inventory(github);
    scoped.execute = async (program, args, options) => {
        if (mode === 'unmarked inventory') await openPullInventory(inventory(github));
        else await github.run(program, [...args], options);
        return github.run(program, args, options);
    };
    await observe(github, async () => {
        expect(await openPullInventory(scoped, beginRecoveryReadVisit(), 'firstLook')).toEqual([{ number: 42 }]);
    });
    expect(raw).toHaveBeenCalledTimes(2);
    expect(reports(github).evidence).toMatchObject({
        hourly: { firstLook: { physical: { invocations: 1, pages: 1 }, logical: { accepted: 1 } } },
        unallocated: { invocations: 1, pages: 2 },
    });
});

test.each(['before beginGap', 'after beginGap', 'before endGap'] as const)('%s failure leaves coverage recoverable at the lost receipt expiry', async mode => {
    let now = 0;
    const raw = vi.fn<Runner>().mockImplementation(async (_program, _args, options) => {
        options?.onSpawn?.(1);
        return '[[{"number":42}]]';
    });
    const github = new GitHubCalls(raw, 'same', () => now, undefined, project), evidence = github.recoveryReads!;
    const begin = evidence.beginGap.bind(evidence);
    const broken = vi.spyOn(evidence, mode === 'before endGap' ? 'endGap' : 'beginGap').mockImplementationOnce(gap => {
        if (mode === 'after beginGap') begin(gap);
        throw new Error('gap hook failed');
    });
    vi.spyOn(evidence, 'traversal').mockReturnValueOnce(undefined);
    now = HOUR + 1;
    await observe(github, async () => {
        const visit = beginRecoveryReadVisit();
        const scoped = inventory(github);
        scoped.execute = (...args) => { now += 3; return github.run(...args); };
        expect(await openPullInventory(scoped, visit, 'firstLook')).toEqual([{ number: 42 }]);
    }, claim, () => now);
    expect(broken).toHaveBeenCalledTimes(1);
    expect(raw).toHaveBeenCalledTimes(1);
    expect(reports(github).evidence).toMatchObject({ status: 'partial', unallocated: { invocations: 1 },
        hourly: { firstLook: noFirstLook } });
    now = 2 * HOUR + 3;
    expect(reports(github).evidence).toMatchObject({ status: 'partial', unallocated: { invocations: 1 } });
    now++;
    expect(reports(github).evidence).toMatchObject({ status: 'complete', unallocated: { invocations: 0 } });
    await observe(github, () => openPullInventory(inventory(github), beginRecoveryReadVisit(), 'firstLook'), claim, () => now);
    expect(reports(github).evidence).toMatchObject({ status: 'complete', polls: [{ coverage: 'complete',
        purposes: { firstLook: { logical: { accepted: 1 } } } }] });
});

test('the disabled runner invokes no capture hooks and preserves the full health response and call contract', async () => {
    const at = Date.parse('2026-12-03T12:00:00Z'), timestamp = new Date(at).toISOString();
    vi.spyOn(Date, 'now').mockReturnValue(at);
    vi.spyOn(process, 'uptime').mockReturnValue(12);
    const refusal = new Error('You have exceeded a secondary rate limit (HTTP 429)');
    const app = appPrincipals(() => undefined, () => undefined);
    const run = async (enabled: boolean) => {
        const callbacks: unknown[] = [];
        const onOutput = (stream: 'stdout' | 'stderr', body: string) => callbacks.push([stream, body]);
        const onLine = (line: string) => callbacks.push(['line', line]);
        const onSpawn = (pid: number) => callbacks.push(['spawn', pid]);
        const onGitHubRefusal = (message: string, receipt?: { at: string; secondary: boolean }) => callbacks.push(['refusal', message, receipt?.at, receipt?.secondary]);
        const raw = vi.fn<Runner>().mockImplementation(async (_program, _args, options) => {
            options?.onSpawn?.(123);
            options?.onOutput?.('stdout', '[[]]');
            options?.onLine?.('line');
            if (raw.mock.calls.length === 2) throw refusal;
            return '[[]]';
        });
        const github = new GitHubCalls(raw, 'same', () => at, app, enabled ? project : undefined);
        const answered = vi.spyOn(github.governor, 'answered').mockImplementation(() => { callbacks.push(['answered']); });
        const refused = vi.spyOn(github.governor, 'refused').mockImplementation(() => { callbacks.push(['refused']); return { until: 0 }; });
        const timing = github.registerPollTimings(project, () => at);
        const options = { cwd: selection.repo, timeout: 60_000, readOnly: true, probeGitHubQuota: false, onSpawn, onOutput, onLine, onGitHubRefusal };
        const scoped = inventory(github);
        scoped.execute = (program, args, originalOptions) => {
            expect(originalOptions).toEqual({ cwd: selection.repo, timeout: 60_000, readOnly: true });
            return github.run(program, args, { ...originalOptions, probeGitHubQuota: false, onSpawn, onOutput, onLine, onGitHubRefusal });
        };
        await observe(github, async () => {
            const visit = beginRecoveryReadVisit();
            expect(await openPullInventory(scoped, visit, 'firstLook')).toEqual([]);
            await expect(openPullInventory(scoped, visit, 'firstLook')).rejects.toBe(refusal);
        }, claim, () => at);
        expect(answered).toHaveBeenCalledTimes(1);
        expect(refused).toHaveBeenCalledTimes(1);
        expect(callbacks).toEqual([
            ['spawn', 123], ['stdout', '[[]]'], ['line', 'line'], ['answered'],
            ['spawn', 123], ['stdout', '[[]]'], ['line', 'line'], ['refused'], ['refusal', refusal.message, timestamp, true],
        ]);
        expect(raw.mock.calls).toEqual(Array.from({ length: 2 }, () => ['gh', listArgs(), { ...options, onSpawn: expect.any(Function) }]));
        const url = new URL('http://127.0.0.1:4318/api/health');
        const store = { state: { startedAt: timestamp, paused: false }, project: { id: project } };
        const offices = { fence: { read: () => null }, resumes: { read: () => null }, operations: { count: 0 }, capacity: officeCapacity(),
            entries: new Map(), serviceInstanceId: 'same', control: { summaries: () => [] }, stores: () => new Map(), githubCalls: github };
        const ctx = { offices, itSpecialist: { running: false }, loadedRevision: { hash: 'fixture' }, store, engine: { features: {} }, project };
        const response = await apiRoute(new Request(url), url, ctx as unknown as Parameters<typeof apiRoute>[2]);
        expect(response?.status).toBe(200);
        const body = await response!.json();
        const { recoveryReadAttribution, ...legacyGitHub } = body.github;
        const expected = { ok: true, loadedHash: 'fixture', release: releaseIdentity({ root: ROOT, dataRoot: DATA, loadedHash: 'fixture' }),
            serviceInstanceId: 'same', startedAt: timestamp, readiness: [], dailyCTO: null, mode: 'running', pid: process.pid,
            uptime: 12, busy: false, fence: null, repairResumes: null, storeTimings: [], stepTimings: null, loopDelay: null, alertScans: [], projects: [],
            github: { serviceInstanceId: 'same', ...github.ledger.report(), pollTimings: [{ project, ...timing.report() }],
                mergeNoticeEvidence: [], quota: github.quota.report(), app: app.readiness() } };
        if (enabled) expect(recoveryReadAttribution).toMatchObject({ project });
        else expect(body).toEqual(expected);
        expect({ ...body, github: legacyGitHub }).toEqual(expected);
        return { ...body, github: legacyGitHub };
    };
    const enabled = await run(true);
    const hooks = ['start', 'visit', 'traversal', 'physical', 'logical', 'close', 'finish', 'report',
        'registerGap', 'beginGap', 'closeGap', 'endGap', 'releaseGap', 'loss'] as const;
    const spies = hooks.map(hook => vi.spyOn(RecoveryReadEvidence.prototype, hook));
    const meter = vi.spyOn(recoveryScope, 'recoveryReadMeter');
    const meterLoss = vi.spyOn(recoveryScope, 'recoveryReadMeterLoss');
    expect(await run(false)).toEqual(enabled);
    for (const spy of [...spies, meter, meterLoss]) expect(spy).not.toHaveBeenCalled();
});
