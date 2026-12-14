import { afterEach, expect, test } from 'vitest';
import type { ProgressionItem, StopReason } from '../../../src/contracts/work';
import { savePickup } from '../../../server/delivery/intake/pickup';
import { actionFacts } from '../../../server/incidents/action-facts';
import { groupCandidates } from '../../../server/incidents/candidates';
import { planSync } from '../../../server/incidents/plan-sync';
import { stoppedWork } from '../../../server/incidents/sources/stopped-work';
import { actions, advanceRecovery } from '../../../server/overlord/advance-recovery';
import { checkIncidents, ledger, type RecoveryTarget } from '../../../server/overlord/check-incidents';
import { eligibleSubjects, recoveryCases } from '../../../server/overlord/recovery-cases';
import { caseHistory } from '../../../server/overlord/recovery-journal';
import { restartPlanning } from '../../../server/overlord/restart-planning';
import { BASE, cleanupFakes } from '../delivery/support/fake-github';
import { planningFixture } from '../delivery/support/planning-fixture';
import { item, observe } from '../incidents/incident-fixture';

afterEach(cleanupFakes);

async function rejected(blocking = false, planningReroute?: StopReason['planningReroute']) {
    const f = planningFixture();
    Object.assign(f.proposal, { prerequisites: null, resolution: null });
    f.proposal.findings[0].advisory = !blocking;
    await f.step();
    const { job, delivery } = f, { store, execute } = delivery;
    const now = store.clock.now(), { id, repository } = store.project;
    // Replay the historical veto, which discarded the structured result but kept its worker completion.
    Object.assign(job, { stage: 'implement', status: 'blocked', steps: [], detail: 'Error: Resolve new findings before changing the route',
        stop: { at: now.toISOString(), kind: 'unclassified', ...(planningReroute && { planningReroute }) } });
    const blocked = item('delivery', job.id, job.stage, 'blocked', job.detail, 'unclassified', id);
    const { incidents } = planSync([], groupCandidates(stoppedWork(observe(store, [blocked], now))), now);
    const stores = new Map([[id, store]]), fresh = new Set([id]), owners = new Map<string, string>();
    const flags: { owned: boolean; pull: 'none' | 'unlinked' | 'linked' | 'malformed'; competing: boolean } =
        { owned: false, pull: 'none', competing: false };
    const owner = () => flags.owned ? 'owned' as const : 'clear' as const;
    const targets: RecoveryTarget[] = [];
    const facts = actionFacts(incidents[0], stores, now, undefined, owner);
    expect(facts).toMatchObject([{ basis: 'planningRestart', harper: false }]);
    checkIncidents(ledger.parse({ incidents: [{ ...incidents[0], actionFacts: facts }] }).incidents, fresh, owners, t => targets.push(t));
    expect(targets).toHaveLength(1);
    delivery.execute = async (cmd, args, opts) => {
        const linked = flags.pull === 'linked';
        if (args.some(arg => arg.includes('OfficePlanCompetition'))) return JSON.stringify({ data: { repository: {
            nameWithOwner: repository, issue: { number: 5, state: 'OPEN', url: f.state.issue.html_url,
                closedByPullRequestsReferences: { totalCount: Number(linked || flags.pull === 'malformed'),
                    nodes: linked ? [{ number: 7 }] : [] } } } } });
        const open = linked || flags.pull === 'unlinked';
        if (open && args[1]?.includes('/pulls?')) return JSON.stringify([[{ number: 7, body: null,
            title: 'Update renderer', head: { ref: 'feature/renderer' } }]]);
        if (open && args[2] === '--input') return JSON.stringify({ data: { repository: { nameWithOwner: repository,
            pullRequest: { number: 7, url: 'https://github.com/' + repository + '/pull/7',
                closingIssuesReferences: { nodes: linked ? [{ number: 5, url: f.state.issue.html_url }] : [],
                    pageInfo: { hasNextPage: false } } } } } });
        if (args[0] === 'for-each-ref' && args[2] === 'refs/heads')
            return BASE + '\trefs/heads/' + job.branch + (flags.competing ? '\n' + BASE + '\trefs/heads/other/5-active' : '');
        if (args[0] === 'ls-remote' && args.length === 3) return BASE + '\trefs/heads/main';
        return execute(cmd, args, opts);
    };
    const read = () => recoveryCases(store, [blocked] as ProgressionItem[],
        eligibleSubjects(incidents, targets, stores, fresh, owners, undefined, owner));
    const run = () => advanceRecovery(store, 'e'.repeat(40), read, { ...actions,
        planning: (key, reservation, current, commit) => restartPlanning(delivery, key, reservation, current, commit) });
    return { f, flags, run, store, job };
}

test('only one read-only Lead review is queued, with the original stop and proof', async () => {
    const { f, run, store, job } = await rejected();
    const stop = structuredClone(job.stop);
    await Promise.all([run(), run()]);
    expect(caseHistory(store)).toMatchObject([{ state: 'verified', route: 'planningRestart', attempt: 1 }]);
    expect(job).toMatchObject({ stage: 'review', status: 'queued', steps: [{ stage: 'plan', rejectedPlan: { stop } }] });
    expect(await run()).toEqual([]);
    expect(store.activeClaims()).toHaveLength(0);
    await f.step();
    expect(f.run.mock.calls.at(-1)?.[3]).toMatchObject({ stage: 'plan-review', readOnly: true });
    expect(job, job.detail).toMatchObject({ stage: 'implement', status: 'queued', head: '' });
    f.reopen();
    expect(caseHistory(f.delivery.store)).toMatchObject([{ state: 'verified', attempt: 1 }]);
    expect(f.job.steps.map(s => s.stage)).toEqual(['plan', 'plan-review']);
});

test.each([1, 2])('checks %i retained advisory findings against the sealed result', async advisory => {
    const { f, run, store, job } = await rejected(false, { advisory, blocking: 0, unknown: 0, prework: true });
    const before = structuredClone(job);
    await run();
    if (advisory === 1) {
        expect(caseHistory(store)).toMatchObject([{ route: 'planningRestart', state: 'verified', attempt: 1 }]);
        expect(job).toMatchObject({ stage: 'review', status: 'queued', steps: [{ rejectedPlan: { stop: before.stop } }] });
    } else {
        expect(caseHistory(store)).toMatchObject([{ route: 'planningRestart', state: 'held', attempt: 1,
            reason: expect.stringContaining('No matching sealed advisory-only proposal') }]);
        expect(job).toEqual(before);
    }
    expect(f.run).toHaveBeenCalledTimes(1);
});

test('disabled pickup spends no reservations and the same stop can restart once pickup resumes', async () => {
    const { f, run, store, job } = await rejected(false, { advisory: 1, blocking: 0, unknown: 0, prework: true });
    const knowledge = store.state.knowledge!;
    knowledge.enabled = true;
    const pending = structuredClone(knowledge.pending);
    const start = +store.clock.now();
    let elapsedMinutes = 0;
    store.clock = { ...store.clock, now: () => new Date(start + elapsedMinutes * 60_000) };
    const before = structuredClone(job);
    savePickup(store, { enabled: false, status: 'Ready' });
    for (const minutes of [0, 10, 30]) {
        elapsedMinutes = minutes;
        expect(await run()).toEqual([]);
        expect(caseHistory(store)).toEqual([]);
    }
    expect(job).toEqual(before);
    expect(knowledge.pending).toEqual(pending);
    expect(f.run).toHaveBeenCalledTimes(1);

    savePickup(store, { enabled: true, status: 'Ready' });
    await run();
    expect(job).toMatchObject({ stage: 'review', status: 'queued', steps: [{ rejectedPlan: { stop: before.stop } }] });
    expect(caseHistory(store)).toMatchObject([{ route: 'planningRestart', state: 'verified', attempt: 1 }]);
    expect(await run()).toEqual([]);
});

test.each(['blocking', 'owner', 'late owner', 'PR', 'branch', 'checkout', 'lane', 'closed', 'stale', 'competing claim'])(
    'leaves the original job intact with %s', async reason => {
        const { f, flags, job, store, run } = await rejected(reason === 'blocking');
        if (reason === 'owner') flags.owned = true;
        if (reason === 'late owner') f.refresh.mockImplementationOnce(async () => { flags.owned = true; });
        if (reason === 'PR') flags.pull = 'linked';
        if (reason === 'branch') flags.competing = true;
        if (reason === 'checkout') f.state.local.dirty = true;
        if (reason === 'lane') f.state.cards[0].status = 'block';
        if (reason === 'closed') f.state.issue.state = 'closed';
        if (reason === 'stale') f.ownership.fresh = false;
        if (reason === 'competing claim') store.claimWork({ kind: 'delivery', projectId: store.project.id, id: job.id }, 'other', 'implement');
        const before = structuredClone(job);
        await run();
        expect(job).toEqual(before);
        expect(f.run).toHaveBeenCalledTimes(1);
        expect(caseHistory(store).some(row => row.state === 'verified')).toBe(false);
    });

test.each(['unlinked PR', 'linked PR', 'competing branch', 'claim', 'unknown reconciliation'])('rechecks a temporary %s without spending the handoff', async reason => {
    const { run, flags, job, store } = await rejected();
    if (reason === 'unlinked PR') flags.pull = 'unlinked';
    if (reason === 'linked PR') flags.pull = 'linked';
    flags.competing = reason === 'competing branch';
    const now = store.clock.now();
    store.clock = { ...store.clock, now: () => now };
    const claim = reason === 'unknown reconciliation'
        ? store.claimWork({ kind: 'reconciliation', projectId: store.project.id, id: 'unknown' }, 'other', 'investigate')
        : reason === 'claim' && store.claimWork({ kind: 'delivery', projectId: store.project.id, id: job.id }, 'other', 'implement');
    for (let i = 0; i < 4; i++) {
        await run();
        expect(job.status).toBe('blocked');
        // A direct claim is rejected at the incident boundary before a reservation can exist.
        if (reason === 'claim') {
            expect(caseHistory(store)).toEqual([]);
            continue;
        }
        const [row] = caseHistory(store);
        expect(row).toMatchObject({ state: 'held', competing: true, attempt: 1 });
        expect(Date.parse(row.nextAt!) - +store.clock.now()).toBe(1800000);
        store.clock = { ...store.clock, now: () => new Date(row.nextAt!) };
    }
    if (claim) store.finishClaim(claim.id, 'completed');
    flags.pull = 'none';
    flags.competing = false;
    await run();
    expect(caseHistory(store)).toMatchObject([{ state: 'verified', attempt: 1 }]);
    expect(job).toMatchObject({ stage: 'review', status: 'queued', steps: [{ stage: 'plan' }] });
    expect(await run()).toEqual([]);
});

test('an incomplete worker awaiting readback gets a neutral eligibility receipt', async () => {
    const { run, store, job } = await rejected();
    store.state.workLog![0].status = 'failed';
    const before = structuredClone(job);
    await run();
    const [row] = caseHistory(store);
    expect(row).toMatchObject({ state: 'held', reason: 'Delivery eligibility unavailable. Recheck in 30 minutes.' });
    expect(Date.parse(row.nextAt!) - Date.parse(row.at)).toBe(30 * 60_000);
    expect(job).toEqual(before);
});

test.each([
    ['no claim', 'exhausted'],
    ['early claim', 'held then exhausted'],
    ['late claim', 'verified'],
    ['late direct delivery claim', 'verified'],
    ['late listener', 'verified'],
    ['late session', 'verified'],
    ['late session with incomplete coverage', 'verified'],
    ['incomplete session without owner', 'exhausted'],
    ['initial issue failure with late listener', 'verified'],
    ['initial issue failure without listener', 'exhausted'],
] as const)('keeps the final available attempt after two malformed reads (%s)', async (timing, expected) => {
    const { f, flags, run, store, job } = await rejected();
    const before = structuredClone(job);
    let now = store.clock.now();
    store.clock = { ...store.clock, now: () => now };
    flags.pull = 'malformed';
    for (const [attempt, minutes] of [[1, 10], [2, 20]]) {
        await run();
        const [row] = caseHistory(store);
        expect(row).toMatchObject({ state: 'waiting', attempt, reason: expect.stringContaining('Evidence read unavailable') });
        expect(row).not.toHaveProperty('competing');
        expect(Date.parse(row.nextAt!) - +now).toBe(minutes * 60_000);
        now = new Date(row.nextAt!);
    }
    const [{ evidence }] = caseHistory(store);

    const competition: { clear?: () => void } = {};
    const claimWork = (kind: 'delivery' | 'reconciliation') => {
        const claim = store.claimWork({ kind, projectId: store.project.id, id: kind === 'delivery' ? job.id : 'unknown' },
            'other', kind === 'delivery' ? 'implement' : 'investigate');
        expect(claim).toBeDefined();
        competition.clear = () => { store.finishClaim(claim!.id, 'completed'); };
    };
    const queueListener = () => {
        const reviews = store.state.coordination!.listener.reviews;
        reviews.push({ key: job.key, status: 'queued' } as never);
        competition.clear = () => { reviews.pop(); };
    };
    if (timing === 'early claim') claimWork('reconciliation');
    else if (timing === 'initial issue failure with late listener' || timing === 'initial issue failure without listener') {
        flags.pull = 'none';
        const { execute } = f.delivery;
        const endpoint = `repos/${store.project.repository}/issues/${job.key.slice(3)}`;
        f.delivery.execute = async (cmd, args, options) => {
            if (cmd !== 'gh' || args[1] !== endpoint) return execute(cmd, args, options);
            f.delivery.execute = execute;
            if (timing === 'initial issue failure with late listener') queueListener();
            throw Error('Initial issue read unavailable');
        };
    } else if (timing !== 'no claim') {
        flags.pull = 'none';
        f.refresh.mockImplementationOnce(async () => {
            if (timing === 'late listener') queueListener();
            else if (timing === 'late session' || timing === 'late session with incomplete coverage') {
                flags.owned = true;
                f.ownership.complete = timing === 'late session';
                f.ownership.ownership.status = 'owned';
                f.ownership.ownership.matches.push({ id: 'other' });
                competition.clear = () => {
                    flags.owned = false;
                    f.ownership.complete = true;
                    f.ownership.ownership.status = 'clear';
                    f.ownership.ownership.matches.pop();
                };
            } else if (timing === 'incomplete session without owner') {
                f.ownership.complete = false;
                f.ownership.ownership.status = 'unavailable';
            } else claimWork(timing === 'late direct delivery claim' ? 'delivery' : 'reconciliation');
        });
    }

    await run();
    expect(f.run).toHaveBeenCalledTimes(1);
    if (expected !== 'exhausted') {
        const [row] = caseHistory(store);
        expect(row).toMatchObject({ state: 'held', attempt: 3, competing: true, evidence });
        expect(Date.parse(row.nextAt!) - +now).toBe(30 * 60_000);
        expect(job).toEqual(before);
        expect(competition.clear).toBeDefined();
        competition.clear!();
        await run();
        expect(caseHistory(store)).toEqual([row]);
        now = new Date(row.nextAt!);
        await run();
    }

    const [row] = caseHistory(store);
    if (expected === 'verified') {
        expect(row).toMatchObject({ state: 'verified', attempt: 3, evidence, nextAt: null });
        expect(job).toMatchObject({ stage: 'review', status: 'queued', steps: [{ stage: 'plan', rejectedPlan: { stop: before.stop } }] });
        expect(await run()).toEqual([]);
    } else {
        expect(row).toMatchObject({ state: 'held', attempt: 3, evidence, nextAt: null, reason: expect.stringContaining('Read budget spent') });
        expect(row).not.toHaveProperty('competing');
        expect(job).toEqual(before);
        now = new Date(+now + 30 * 60_000);
        await run();
        expect(caseHistory(store)).toEqual([row]);
    }
});

test('a PR appearing between admission and review prevents even a Lead dispatch', async () => {
    const { f, run, job, flags } = await rejected();
    await run();
    expect(job.stage).toBe('review');
    flags.pull = 'linked';
    await f.step();
    expect(f.run).toHaveBeenCalledTimes(1);
    expect(job).toMatchObject({ status: 'blocked', detail: expect.stringContaining('A competing pull request is linked to this issue') });
});

test.each([['review', 'uncertain'], ['implement', 'dispatching']] as const)(
    'an issue write appearing before %s dispatch blocks the worker (%s)', async (stage, status) => {
        const { f, run, job, store } = await rejected();
        await run();
        expect(job).toMatchObject({ stage: 'review', status: 'queued' });
        if (stage === 'implement') await f.step();
        expect(job).toMatchObject({ stage, status: 'queued' });
        const calls = stage === 'review' ? 1 : 2;
        expect(f.run).toHaveBeenCalledTimes(calls);
        f.refresh.mockImplementationOnce(async () => {
            const at = store.clock.now().toISOString();
            store.putEffect({
                id: 'issue-assignment', work: { projectId: store.project.id, kind: 'issue', id: job.key.slice(3) },
                attemptId: 'issue-assignment', operation: 'github-issue-assign', target: f.state.issue.html_url,
                authorization: 'office-harness', payload: {}, expectedState: {}, status,
                createdAt: at, dispatchedAt: at, verifiedAt: '', elapsedMs: null, error: '', receipt: null,
            });
        });
        await f.step();
        expect(f.run).toHaveBeenCalledTimes(calls);
        expect(job).toMatchObject({ stage, status: 'blocked', detail: expect.stringContaining('unsettled effects') });
    });
