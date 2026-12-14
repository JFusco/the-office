import { afterEach, expect, test, vi } from 'vitest';
import type { TicketJob } from '../../../src/shared';
import type { ProgressionItem } from '../../../src/contracts/work';
import { actionFacts } from '../../../server/incidents/action-facts';
import type { PlanningOwner } from '../../../server/incidents/action-planning';
import { repairSubject } from '../../../server/incidents/subject-digest';
import { advanceRecovery } from '../../../server/overlord/advance-recovery';
import { checkIncidents, ledger, type RecoveryTarget } from '../../../server/overlord/check-incidents';
import { eligibleSubjects, recoveryCases } from '../../../server/overlord/recovery-cases';
import { caseHistory } from '../../../server/overlord/recovery-journal';
import { stopped } from './recovery-fixture';
import { cleanupFakes } from '../delivery/support/fake-github';
import { planningFixture } from '../delivery/support/planning-fixture';
import { item, observe } from '../incidents/incident-fixture';
import { stoppedWork } from '../../../server/incidents/sources/stopped-work';
import { groupCandidates } from '../../../server/incidents/candidates';
import { planSync } from '../../../server/incidents/plan-sync';

afterEach(cleanupFakes);

function sample(cause?: 'worker' | 'harness') {
    const { store, incident, commit } = stopped('native');
    const projectId = store.project.id, stage = 'implement', at = incident.subjects[0].episode;
    const work = { projectId, kind: 'delivery' as const, id: 'job' };
    const approach = { plan: 'reviewed', review: 'full', validation: 'independent-checks', reason: 'private reason', checks: ['unit'] } as const;
    const job = { id: work.id, key: 'GH-17', stage, status: 'blocked', steps: [], head: '', pr: 0,
        detail: 'Error: Resolve new findings before changing the route', approach, decisions: [{ at, approach, role: 'developer', stage }],
        stop: { kind: 'unclassified', at, ...(cause && { planningReroute: {
            prework: true, advisory: Number(cause === 'harness'), blocking: Number(cause === 'worker'), unknown: 0 } }) } } as unknown as TicketJob;
    store.state.coordination = { jobs: [job], requests: [], listener: { reviews: [] } } as never;
    store.state.knowledge!.enabled = true;
    Object.assign(incident.cause, { stage, author: 'harness' });
    Object.assign(incident.subjects[0], { ...work, stage, stop: structuredClone(job.stop) });
    const blocked = [{ work, stage, eligibility: { state: 'blocked' } }] as ProgressionItem[];
    const stores = new Map([[projectId, store]]), fresh = new Set([projectId]), owners = new Map<string, string>();
    const owner = vi.fn<PlanningOwner>(() => 'clear');
    const target = { id: incident.id, revision: incident.revision, digests: [repairSubject(incident.subjects[0]).digest] };
    function inspect() {
        const actionFactsForJob = actionFacts(incident, stores, undefined, undefined, owner);
        const live = ledger.parse({ incidents: [{ ...incident, actionFacts: actionFactsForJob }] });
        const targets: RecoveryTarget[] = [];
        const result = checkIncidents(live.incidents, fresh, owners, t => targets.push(t));
        expect(result.selected).toBeNull();
        return { targets, row: result.rows[0], facts: actionFactsForJob };
    }
    const read = () => recoveryCases(store, blocked, eligibleSubjects([incident], [target], stores, fresh, owners, undefined, owner));
    const handlers = { reader: vi.fn(), source: vi.fn(), native: vi.fn() };
    const run = () => advanceRecovery(store, commit, read, handlers);
    return { store, inspect, run, owner, handlers, job, incident, owners, target, fresh };
}

test('the discarded legacy findings explain a hold but never authorize repair, learning or retry', async () => {
    const { store, inspect, run, owner, job } = sample();
    const before = structuredClone(job);
    for (const [status, basis] of [['owned', 'planningOwned'], ['unknown', 'planningUnclear'], ['clear', 'planningEvidence']] as const) {
        owner.mockReturnValue(status);
        const { row, targets, facts } = inspect();
        expect(row).toMatchObject({ owner: 'Overlord', candidate: false });
        expect(facts).toMatchObject([{ basis, harper: false }]);
        expect(JSON.stringify(row)).not.toContain('private reason');
        expect(targets).toEqual([]);
        expect(await run()).toEqual([]);
    }
    expect(store.state.knowledge!.pending).toEqual([]);
    expect(caseHistory(store)).toEqual([]);
    expect(job).toEqual(before);
});

test.each(['worker', 'harness'] as const)('one held %s diagnosis teaches once and cannot enter a repair or provider route', async cause => {
    const { store, inspect, run, handlers, job, target } = sample(cause);
    const before = structuredClone(job), route = cause === 'worker' ? 'planningWorker' : 'planningHarness';
    expect(inspect()).toMatchObject({ targets: [target], facts: [{ basis: route, harper: true }] });
    for (let i = 0; i < 2; i++) expect(await run()).toMatchObject([{ state: 'held' }]);
    expect(caseHistory(store)).toMatchObject([{ state: 'held', route, attempt: 1, nextAt: null }]);
    expect(store.activeClaims()).toHaveLength(0);
    const pending = store.state.knowledge!.pending;
    expect(pending).toHaveLength(1);
    expect(pending[0].opportunities).toHaveLength(1);
    expect(JSON.stringify(pending)).toContain(route);
    expect(JSON.stringify(pending)).not.toContain('private reason');
    expect(job).toEqual(before);
    for (const handler of Object.values(handlers)) expect(handler).not.toHaveBeenCalled();
});

test('a stale target, conflicting owner, pending write or changed ownership prevents the learning handoff', async () => {
    const { store, inspect, run, job, owner, incident, fresh, owners, target } = sample('worker');
    expect(inspect().targets).toEqual([target]);
    owners.set(incident.id, 'other'); expect(await run()).toEqual([]); owners.clear();
    target.revision++; expect(await run()).toEqual([]); target.revision--;
    fresh.clear(); expect(await run()).toEqual([]); fresh.add(store.project.id);
    incident.subjects[0].unsettledEffect = true; expect(await run()).toEqual([]); incident.subjects[0].unsettledEffect = false;
    owner.mockReturnValueOnce('clear').mockReturnValue('owned');
    expect(await run()).toEqual([]);
    owner.mockReturnValue('clear');
    job.stop!.planningReroute!.unknown = 1;
    expect(await run()).toEqual([]);
    expect(caseHistory(store)).toEqual([]);
    expect(store.state.knowledge!.pending).toEqual([]);
});

test.each(['intake', 'investigation', 'branch', 'checkout'])('local %s ownership suppresses a referral even with a clear session', async kind => {
    const { store, job, inspect, run } = sample('worker');
    const coordination = store.state.coordination!;
    job.worktree = 'private/checkout';
    job.branch = 'private/candidate';
    coordination.listener.reviews.push({ key: 'GH-18', status: 'queued' } as never);
    expect(inspect().targets).toHaveLength(1);
    if (kind === 'intake') coordination.listener.reviews.push({ key: job.key, status: 'working' } as never);
    if (kind === 'investigation') store.state.it = { investigations: [
        { status: 'queued', source: { requestId: job.id } },
    ] } as never;
    if (kind === 'branch' || kind === 'checkout') coordination.jobs!.push({ ...job, id: 'other', status: 'working',
        key: 'GH-19', branch: kind === 'branch' ? job.branch : 'other', worktree: kind === 'checkout' ? job.worktree : 'other' });
    expect(inspect().targets).toEqual([]);
    expect(await run()).toEqual([]);
    expect(store.state.knowledge!.pending).toEqual([]);
});

test('a changed account of one planning stop cannot replace its referral or teach a second time', async () => {
    const { store, inspect, run, job, incident, target } = sample('worker');
    const original = structuredClone(job.stop!);
    job.stop!.planningReroute!.blocking++;
    expect(inspect().targets).toEqual([]);
    expect(await run()).toEqual([]);
    job.stop = original;
    expect(await run()).toMatchObject([{ state: 'held' }]);
    const history = caseHistory(store);
    job.stop.planningReroute = { advisory: 2, blocking: 0, unknown: 0, prework: true };
    const subject = incident.subjects[0];
    subject.stop = structuredClone(job.stop);
    await run();
    expect(caseHistory(store)).toEqual(history);
    expect(store.state.knowledge!.learningConsumed).toHaveLength(1);
    subject.episode = job.stop.at = new Date(Date.parse(original.at) + 1000).toISOString();
    subject.stop = structuredClone(job.stop);
    subject.episodeCount++;
    target.digests = [repairSubject(subject).digest];
    expect(await run()).toMatchObject([{ state: 'held' }]);
    expect(caseHistory(store)).toHaveLength(2);
});

test('a sealed developer refusal reaches a single held Harper referral through the incident collector', async () => {
    const f = planningFixture();
    f.proposal.findings[0].advisory = false;
    f.delivery.store.state.knowledge!.enabled = true;
    await f.step();
    f.reopen();
    const { store } = f.delivery, { job } = f;
    expect(job.stop?.planningReroute).toMatchObject({ blocking: 1, prework: true });
    const { id } = store.project, stores = new Map([[id, store]]), now = store.clock.now();
    const blocked = item('delivery', job.id, job.stage, 'blocked', job.detail, 'unclassified', id);
    const { incidents } = planSync([], groupCandidates(stoppedWork(observe(store, [blocked], now))), now);
    expect(incidents).toHaveLength(1);
    const facts = actionFacts(incidents[0], stores, now, undefined, () => 'clear');
    expect(facts).toMatchObject([{ basis: 'planningWorker', harper: true }]);
    const targets: RecoveryTarget[] = [], fresh = new Set([id]), owners = new Map<string, string>();
    const observed = ledger.parse({ incidents: [{ ...incidents[0], actionFacts: facts }] });
    checkIncidents(observed.incidents, fresh, owners, t => targets.push(t));
    expect(targets).toHaveLength(1);
    const read = () => recoveryCases(store, [blocked] as ProgressionItem[],
        eligibleSubjects(incidents, targets, stores, fresh, owners, undefined, () => 'clear'));
    const before = structuredClone(job);
    for (let i = 0; i < 2; i++) await advanceRecovery(store, 'e'.repeat(40), read);
    expect(caseHistory(store)).toMatchObject([{ state: 'held', route: 'planningWorker', attempt: 1 }]);
    const packets = store.state.knowledge!.pending.filter(p => p.jobId === job.id);
    const referrals = packets.flatMap(p => p.opportunities ?? []).filter(o => JSON.stringify(o).includes('planningWorker'));
    expect(referrals).toHaveLength(1);
    expect(f.job).toEqual(before);
});
