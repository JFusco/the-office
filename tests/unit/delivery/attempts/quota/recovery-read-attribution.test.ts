import { afterEach, expect, test, vi } from 'vitest';
import type { EffectIntent } from '../../../../../src/shared';
import { apiRoute } from '../../../../../server/office/http/api-routes';
import { officeCapacity } from '../../../../../server/office/projects';
import { Scheduler } from '../../../../../server/scheduling/scheduler';
import { scheduledWork } from '../../../../../server/scheduling/scheduled-work';
import { Conversations } from '../../../../../server/conversations/conversations';
import * as mergeNotices from '../../../../../server/conversations/observe-github-merges';
import { currentGitHubSource, type Runner } from '../../../../../server/github/call-scope';
import { GitHubCalls } from '../../../../../server/github/github-calls';
import { Coordinator } from '../../../../../server/scheduling/coordination';
import { enqueueRequest, executeRequest } from '../../../../../server/scheduling/requests';
import { currentAssignment, withAssignment } from '../../../../../server/workers/assignment-context';
import { LOCAL_BINDINGS } from '../../../../../server/office/config';
import { QuotaRouting } from '../../../../../server/workers/quota/routing';
import { QuotaObservations } from '../../../../../server/workers/quota/observations';
import { cleanupFakes, fakeGitHub, REPOSITORY } from '../../support/fake-github';
import { salvageGit } from '../../support/salvage-git';
import { refusedWriter } from './refused-writer';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });
const LIST = 'repos/' + REPOSITORY + '/pulls?state=open&per_page=100';
const START = Date.parse('2026-12-03T12:00:00Z');
type RecoveryCase = 'adopt' | 'salvage' | 'alias' | 'two-effects' | 'effect-race' | 'repeat';
type Origin = 'timer' | 'coalesced' | 'manual' | 'held' | 'it' | 'wrong-claim' | 'wrong-project' | 'direct';

async function run(scenario: RecoveryCase, enabled: boolean, origin: Origin = 'timer',
    fault?: 'proof lookup' | 'settle claim' | 'replace claim' | 'release gap') {
    const f = fakeGitHub(5, { onDisk: true });
    const { store, engine } = f, project = store.project.id;
    let now = START;
    store.clock = { now: () => new Date(now), monotonic: () => now };
    const { job, work, link } = refusedWriter(f);
    const native = scenario === 'salvage' || scenario === 'repeat' ? undefined : link();
    const second = scenario === 'repeat' ? fakeGitHub(6, { onDisk: true }) : undefined;
    if (second) {
        const other = refusedWriter({ ...second, store, engine });
        store.state.tickets.push(...second.store.state.tickets);
        store.state.coordination!.jobs!.push(other.job);
        store.state.workLog = [work, other.work];
    }
    const effects: EffectIntent[] = [];
    const addEffect = (id: string) => {
        const effect: EffectIntent = {
            id, work: { projectId: project, kind: 'delivery', id: 'unrelated-work' }, attemptId: 'unrelated-attempt',
            operation: 'github-pr-create', target: native!.html_url, authorization: 'office-harness', payload: {}, expectedState: {},
            status: 'uncertain', createdAt: work.startedAt, dispatchedAt: work.startedAt, verifiedAt: '', receipt: null, error: 'lost response', elapsedMs: null,
        };
        store.putEffect(effect);
        effects.push(effect);
    };
    if (scenario === 'alias' || scenario === 'two-effects') addEffect('earlier-original');
    if (scenario === 'two-effects') addEffect('later-original');

    const prior = LOCAL_BINDINGS.delivery;
    const salvage = salvageGit({ head: job.head!, branch: job.branch! });
    if (scenario === 'salvage') {
        LOCAL_BINDINGS.delivery = { ...LOCAL_BINDINGS.delivery, quotaRoutes: [
            { role: 'developer', provider: 'codex', model: 'gpt-6-astra', effort: 'high', stage: 'implement' },
        ] };
        const observations = new QuotaObservations(store.db);
        observations.record(work.quotaRefusal!);
        engine.agents.quota = new QuotaRouting(observations, async () => ({ key: work.quotaRefusal!.account, projects: f.root }));
    }
    const calls: string[] = [];
    let recoveryLists = 0, claimChanged = false;
    const execute: Runner = async (program, args, options) => {
        if (program === 'gh') {
            const source = currentGitHubSource();
            calls.push(source + ':' + args.join(' '));
            options?.onSpawn?.(1234);
            if (source === 'pr-observation' && args[1] === `repos/${REPOSITORY}/issues/5` && !claimChanged &&
                (fault === 'settle claim' || fault === 'replace claim')) {
                const original = currentAssignment()!.claim;
                await Promise.resolve();
                store.finishClaim(original.id, 'interrupted');
                if (fault === 'replace claim') expect(store.claimWork(original.work, 'replacement', 'poll', 'operations')).not.toBeNull();
                expect(currentAssignment()?.claim).toBe(original);
                expect(original.status).toBe('running');
                claimChanged = true;
            }
            if (second && args[1]?.includes('/issues/6')) return second.execute(program, args, options);
            if (args[0] === 'api' && args[1] === LIST) {
                expect(options?.readOnly).toBe(true);
                if (source === 'pr-observation') {
                    recoveryLists++;
                    if (scenario === 'effect-race' && recoveryLists === 2) addEffect('arrived-during-verification');
                    if (scenario === 'two-effects' && recoveryLists === 3) return '[[],{}]';
                    if ((scenario === 'alias' || scenario === 'two-effects') && recoveryLists > 1)
                        return JSON.stringify([[{ number: 777, head: { ref: job.branch } }]]);
                }
                return JSON.stringify([f.state.prs.filter(pr => pr.state === 'open')]);
            }
            if (args[0] === 'api' && /issues\?state=open|dependabot\/alerts\?/.test(args[1] ?? '')) return '[[]]';
            return f.execute(program, args, options);
        }
        if (scenario === 'salvage' && program === 'codex') {
            if (args[0] === 'login') return 'Logged in';
            if (args[0] === 'mcp') return '[]';
            throw new Error('Unexpected model execution');
        }
        if (scenario === 'salvage' && program === 'git') return salvage.answer(program, args) ?? f.execute(program, args, options);
        return f.execute(program, args, options);
    };
    engine.agents.run = async () => { throw new Error('Unexpected model dispatch'); };
    const github = new GitHubCalls(execute, 'isolated', () => now, undefined, enabled ? project : undefined);
    const recorder = github.recoveryReads;
    const releaseGap = fault === 'release gap' && recorder ? vi.spyOn(recorder, 'releaseGap')
        .mockImplementation(() => { throw new Error('gap release failed'); }) : undefined;
    if (releaseGap) vi.spyOn(recorder!, 'traversal').mockReturnValueOnce(undefined);
    const timing = github.registerPollTimings(project, () => now), begun = vi.spyOn(timing, 'begin');
    const coordinator = new Coordinator(store, engine, github.run, timing, undefined, github.recoveryReads);
    coordinator.activate(new Date(START));
    coordinator.readAssignments = async () => [];
    const due = START + 100;
    coordinator.state.listener.nextCheckAt = new Date(due).toISOString();
    if (origin === 'coalesced') enqueueRequest(store, 'poll');
    now = due;
    if (!['manual', 'direct'].includes(origin)) await coordinator.tick(new Date(now));
    if (origin === 'held') {
        vi.spyOn(engine.quota, 'hold').mockReturnValue({ until: new Date(now + 1000).toISOString() });
    }
    const proofLookup = fault === 'proof lookup' && enabled ? vi.spyOn(timing, 'scheduledClaim')
        .mockImplementationOnce(() => { throw new Error('proof lookup failed'); }) : undefined;
    const observeMergeNotices = mergeNotices.observeGitHubMergeNotices;
    let duringMerge: unknown, continued = 0;
    let afterMerge: (() => Promise<unknown>) | undefined;
    const continuation = vi.spyOn(mergeNotices, 'observeGitHubMergeNotices').mockImplementation(async (...args) => {
        continued++;
        if (scenario === 'repeat') {
            const url = new URL('http://127.0.0.1:4318/api/health');
            const offices = { fence: { read: () => null }, resumes: { read: () => null }, operations: { count: 0 }, capacity: officeCapacity(),
                entries: new Map(), serviceInstanceId: 'isolated', control: { summaries: () => [] }, stores: () => new Map(), githubCalls: github };
            const ctx = { offices, itSpecialist: { running: false }, loadedRevision: { hash: 'fixture' }, store, engine, project };
            const readHealth = async () => {
                const response = await apiRoute(new Request(url), url, ctx as unknown as Parameters<typeof apiRoute>[2]);
                expect(response?.status).toBe(200);
                return (await response!.json()).github.recoveryReadAttribution;
            };
            duringMerge = await readHealth();
            afterMerge = readHealth;
            now += 10;
        }
        return observeMergeNotices(...args);
    });
    const capacity = officeCapacity();
    let requestStatus: string | undefined;
    try {
        if (origin === 'direct') await coordinator.poll();
        else {
            const request = enqueueRequest(store, 'poll');
            if (origin === 'it') store.state.it = { checkedAt: '', nextCheckAt: '', status: 'monitoring', reports: [], services: [],
                recoveries: { 'assignment-listener': { requestId: request.id, attempts: 1, nextAt: '', status: 'retrying', detail: 'fixture' } } };
            if (origin === 'timer') {
                const scheduler = new Scheduler(capacity, store.clock, 'operations');
                const entry = { store, engine, coordinator, conversations: new Conversations(store, engine, f.root) };
                const items = scheduledWork(entry, new Map([[project, store]]), new Date(now), 'operations')
                    .filter(item => item.work.id === request.id);
                expect(items).toHaveLength(1);
                await scheduler.pump([{ store, items }]);
            } else {
                const claim = store.claimWork({ kind: 'reconciliation', projectId: project,
                    id: origin === 'wrong-claim' ? 'other' : request.id }, 'fixture poll', 'poll', 'operations')!;
                const assignment = origin === 'wrong-project' ? { ...claim, work: { ...claim.work, projectId: 'other' } } : claim;
                await withAssignment(assignment, 'operations', () => executeRequest(store, engine, coordinator, request));
            }
            requestStatus = request.status;
        }
    } finally {
        continuation.mockRestore();
        if (scenario === 'salvage') {
            if (prior) LOCAL_BINDINGS.delivery = prior;
            else delete LOCAL_BINDINGS.delivery;
        }
    }
    if (origin !== 'held') expect(coordinator.state.listener.error).toBe('');
    expect(f.state.mutations).toEqual([]);
    for (const effect of effects) expect(store.getEffect(effect.id)).toEqual(effect);
    if (proofLookup) expect(proofLookup).toHaveBeenCalledTimes(1);
    const trace = begun.mock.results[0]?.value;
    const proofReleased = timing.scheduledClaim(trace) === undefined;
    const report = github.report(), attribution = 'recoveryReadAttribution' in report ? report.recoveryReadAttribution : undefined;
    let beforeExpiry, atExpiry;
    if (releaseGap) {
        expect(releaseGap).toHaveBeenCalledTimes(1);
        now += 3_600_000 - 1;
        beforeExpiry = recorder!.report(github.ledger.report());
        now++;
        atExpiry = recorder!.report(github.ledger.report());
    }
    return { attribution, beforeExpiry, atExpiry, calls, duringMerge, afterMerge: await afterMerge?.(), recoveryLists, claimChanged, requestStatus,
        proofReleased, activeClaims: store.activeClaims().map(claim => claim.owner === 'replacement' ? 'replacement' : claim.stage),
        schedulerReleased: capacity.lane === '' && capacity.slots.size === 0, continued,
        state: { status: job.status, stage: job.stage, pr: job.pr, adoption: job.quotaAdoption?.pr,
        restarts: job.writerRestarts?.map(restart => restart.stage), wait: job.writerRestartReadError,
        events: store.state.events.filter(event => ['writer-restarted', 'quota-pr-adopted'].includes(event.kind)).map(event => event.kind) },
        timing: report.pollTimings[0]?.polls[0], effects: effects.map(effect => effect.id),
        salvage: salvage.git.writes.filter(call => !call.startsWith('cat-file')) };
}

test.each(['adopt', 'salvage', 'alias', 'two-effects', 'effect-race'] as const)(
    'the normal poll attributes %s while preserving the decisions, call order and original Effects', async scenario => {
        const enabled = await run(scenario, true), disabled = await run(scenario, false);
        expect(disabled.attribution).toBeUndefined();
        expect(enabled.calls).toEqual(disabled.calls);
        expect(enabled.state).toEqual(disabled.state);
        expect(enabled.effects).toEqual(disabled.effects);
        expect(enabled.salvage).toEqual(disabled.salvage);
        const expected = { firstLook: { logical: { accepted: 1 } }, preAdoption: { logical: { accepted: Number(['adopt', 'effect-race'].includes(scenario)) } },
            postSalvage: { logical: { accepted: Number(scenario === 'salvage') } },
            originalPrCreateEffect: { logical: { accepted: Number(['alias', 'two-effects'].includes(scenario)), rejected: Number(scenario === 'two-effects') } },
        };
        expect(enabled.attribution).toMatchObject({ hourly: expected, polls: [{ outcome: 'completed', purposes: expected }] });
        if (scenario === 'adopt') expect(enabled.state).toMatchObject({ stage: 'prepare-pr', adoption: 200, pr: 200 });
        else if (scenario === 'salvage') expect(enabled.state).toMatchObject({ status: 'queued', restarts: ['implement'] });
        else expect(enabled.state).toMatchObject({ status: 'blocked', pr: 0, adoption: undefined });
        if (scenario === 'alias' || scenario === 'two-effects') expect(enabled.state.wait).toContain('Branch pull request observed.');
    });

test.each(['coalesced', 'manual', 'held', 'it', 'wrong-claim', 'wrong-project', 'direct'] as const)(
    'only an exact consumed timer registration admits attribution for %s', async origin => {
        const result = await run('adopt', true, origin);
        if (origin === 'coalesced') {
            expect(result.timing?.dueAt).toBeNull();
            expect(result.attribution).toMatchObject({ polls: [{ purposes: { firstLook: { logical: { accepted: 1 } } } }] });
        } else expect(result.attribution).toMatchObject({ polls: [], hourly: { firstLook: { physical: { invocations: 0 } } } });
        expect(result.proofReleased).toBe(true);
    });

test('throwing claim proof lookup keeps the original scheduled poll, merge continuation and release', async () => {
    const fault = await run('adopt', true, 'timer', 'proof lookup'), baseline = await run('adopt', false);
    expect(fault.calls).toEqual(baseline.calls);
    expect(fault.state).toEqual(baseline.state);
    for (const result of [fault, baseline]) expect(result).toMatchObject({
        continued: 1, recoveryLists: 2, requestStatus: 'completed', proofReleased: true, activeClaims: [], schedulerReleased: true,
    });
    expect(fault.attribution).toMatchObject({ status: 'partial', polls: [], unallocated: { invocations: 2 } });
});

test('throwing gap release preserves the scheduled poll and the lost receipt expires', async () => {
    const fault = await run('adopt', true, 'timer', 'release gap'), baseline = await run('adopt', false);
    expect(fault.calls).toEqual(baseline.calls);
    expect(fault.state).toEqual(baseline.state);
    for (const result of [fault, baseline]) expect(result).toMatchObject({
        continued: 1, recoveryLists: 2, requestStatus: 'completed', proofReleased: true, activeClaims: [], schedulerReleased: true,
        timing: { outcome: 'completed' },
    });
    expect(fault.attribution).toMatchObject({ status: 'partial', unallocated: { invocations: 1, pages: 1 },
        hourly: { firstLook: { physical: { invocations: 0 }, logical: { accepted: 0 } } },
        polls: [{ outcome: 'completed', coverage: 'partial' }] });
    expect(fault.beforeExpiry).toMatchObject({ status: 'partial', unallocated: { invocations: 1, pages: 1 } });
    expect(fault.atExpiry).toMatchObject({ status: 'complete', unallocated: { invocations: 0, pages: 0 } });
});

test.each(['settle claim', 'replace claim'] as const)('a suspended scheduled poll stops attributing reads after %s', async fault => {
    const enabled = await run('adopt', true, 'timer', fault), disabled = await run('adopt', false, 'timer', fault);
    expect(enabled.calls).toEqual(disabled.calls);
    expect(enabled.state).toEqual(disabled.state);
    expect(enabled).toMatchObject({ claimChanged: true, recoveryLists: 2, requestStatus: 'completed',
        activeClaims: fault === 'replace claim' ? ['replacement'] : [], schedulerReleased: true,
        attribution: { hourly: { firstLook: { physical: { invocations: 0 }, logical: { accepted: 0 } },
            preAdoption: { physical: { invocations: 0 }, logical: { accepted: 0 } } }, unallocated: { invocations: 2 } },
    });
});

test('claim proofs are released while legacy timing retains over 4,096 timer rows', async () => {
    const { store, engine, execute } = fakeGitHub();
    store.clock = { now: () => new Date(START), monotonic: () => START };
    const runner: Runner = (program, args, options) => program === 'gh' && /issues\?state=open|dependabot\/alerts\?/.test(args[1] ?? '')
        ? Promise.resolve('[[]]') : execute(program, args, options);
    const github = new GitHubCalls(runner, 'isolated', () => START, undefined, store.project.id);
    const timing = github.registerPollTimings(store.project.id, () => START);
    const coordinator = new Coordinator(store, engine, github.run, timing, undefined, github.recoveryReads);
    coordinator.readAssignments = async () => [];
    const hold = vi.spyOn(engine.quota, 'hold');
    const at = new Date(START).toISOString();
    for (let i = 0; i < 4097; i++) {
        coordinator.state.enabled = i < 2;
        hold.mockReturnValue(i === 0 ? { until: new Date(START + 1000).toISOString() } : undefined);
        const id = String(i);
        const request = { id, requestedAt: at, status: 'queued' as const };
        const claim = { id: 'claim-' + id, owner: 'fixture', work: { kind: 'reconciliation' as const, projectId: store.project.id, id },
            stage: 'poll', status: 'running' as const, claimedAt: at, endedAt: '' };
        timing.scheduled(request, START);
        const trace = timing.begin(request, claim);
        expect(timing.scheduledClaim(trace)).toBe(claim);
        await coordinator.poll(new Date(START), trace);
        expect(timing.scheduledClaim(trace)).toBeUndefined();
    }
    const rows = timing.report().polls;
    expect(rows).toHaveLength(4097);
    expect(rows.slice(0, 2).map(row => row.outcome)).toEqual(['held', 'completed']);
    expect(rows.slice(2).every(row => row.outcome === 'skipped')).toBe(true);
    for (const row of [rows[0], rows[1], rows.at(-1)])
        expect(Object.keys(row!).sort()).toEqual(['claimedAt', 'dueAt', 'endedAt', 'enqueuedAt', 'outcome', 'readCompletedAt', 'reads', 'requestId', 'startedAt']);
});

test('health publishes repeats only after the same scheduled poll leaves merge notices and finishes', async () => {
    const result = await run('repeat', true);
    const firstLook = { physical: { invocations: 2 }, logical: { accepted: 2 } };
    expect(result.recoveryLists).toBe(2);
    expect(result.duringMerge).toMatchObject({ hourly: { firstLook }, polls: [
        { startedAt: START + 100, endedAt: null, outcome: null, coverage: 'partial', purposes: { firstLook } },
    ], repeats: { completePolls: 0, acceptedFirstLooks: 0, pollsWithRepeats: 0, firstLooksAfterFirst: 0 } });
    expect(result.afterMerge).toMatchObject({ hourly: { firstLook }, polls: [
        { startedAt: START + 100, endedAt: START + 110, outcome: 'completed', coverage: 'complete', purposes: { firstLook } },
    ], repeats: { completePolls: 1, acceptedFirstLooks: 2, pollsWithRepeats: 1, firstLooksAfterFirst: 1 } });
});
