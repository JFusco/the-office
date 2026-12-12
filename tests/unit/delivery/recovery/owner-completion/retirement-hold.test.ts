import { afterEach, expect, test } from 'vitest';
import type { EffectIntent, TicketJob } from '../../../../../src/shared';
import { retirementHold } from '../../../../../server/delivery/recovery/owner-completion/retirement-hold';
import { HOLDS } from '../../../../../server/office/config';
import { markAwaitingRepair } from '../../../incidents/repair/mark-fixture';
import { cleanupFakes, fakeGitHub } from '../../support/fake-github';
import { closedImplementation, closedVerdict } from './fixture';

afterEach(() => { delete HOLDS['GH-5']; cleanupFakes(); });

type Fixture = ReturnType<typeof closedVerdict>;
const own = ({ f }: Fixture) => () => new Map([[f.store.project.id, f.store]]);
const other = (job: TicketJob, fields: Partial<TicketJob>): TicketJob => ({ ...structuredClone(job), id: crypto.randomUUID(), key: 'GH-6', steps: [], ...fields });

test('nothing local holds an accepted blocked verdict or an ended writer with its checkout', () => {
    const verdict = closedVerdict(), writer = closedImplementation();
    expect(retirementHold(verdict.f.delivery, verdict.job, own(verdict))).toBe('');
    expect(retirementHold(writer.f.delivery, writer.job, own(writer))).toBe('');
});

test('another stopped job with no branch or worktree is no competing owner', () => {
    const fixture = closedVerdict(), { f, job } = fixture;
    f.delivery.jobs.push(other(job, {}));
    expect(retirementHold(f.delivery, job, own(fixture))).toBe('');
});

const holds: [string, (fixture: Fixture) => void, string][] = [
    ['a configured hold', () => { HOLDS['GH-5'] = 'Waiting on a decision.'; }, 'A hold or repair wait covers this ticket.'],
    ['a repair wait for its exact stop', ({ f, job }) => { const at = f.store.clock.now().toISOString(); markAwaitingRepair(f.store.state, f.store.project.id, { kind: 'delivery', id: job.id }, 'implement', { since: at, progressAt: at }); }, 'A hold or repair wait covers this ticket.'],
    ['a feature binding', ({ job }) => { job.featureBinding = { featureId: 'feature', taskId: 'task' } as never; }, 'still needs settlement'],
    ['a running worker that carries no claim', ({ f }) => { f.store.state.workLog!.push({ ...f.store.state.workLog![0], id: 'unclaimed', claimId: undefined, status: 'running', endedAt: '' }); }, 'owns this ticket'],
    ['a stopping worker that carries no claim', ({ f }) => { f.store.state.workLog!.push({ ...f.store.state.workLog![0], id: 'unclaimed', claimId: undefined, status: 'stopping', endedAt: '' }); }, 'owns this ticket'],
    ['a requeued job whose card has not returned', ({ job }) => { job.status = 'queued'; job.stoppedCard = { id: 'card', stop: job.stop!.at, stage: 'implement', reason: '', repository: '', phase: 'commented' }; }, 'still needs settlement'],
    ['a claim on the ticket', ({ f, job }) => { f.store.claimWork({ projectId: f.store.project.id, kind: 'delivery', id: 'ticket:' + job.key }, 'other', 'implement', 'delivery'); }, 'owns this ticket'],
    ['a running worker', ({ f, job }) => { f.store.state.workLog!.push({ ...f.store.state.workLog![0], id: 'running', status: 'running', endedAt: '' }); void job; }, 'owns this ticket'],
    ['a second live job for the ticket', ({ f, job }) => { f.delivery.jobs.push(other(job, { key: job.key, status: 'queued' })); }, 'owns this ticket'],
    ['a queued recovery request', ({ f, job }) => { (f.store.state.coordination!.requests ??= []).push({ id: 'request', key: job.key, status: 'queued' } as never); }, 'owns this ticket'],
    ['a queued investigation', ({ f, job }) => { ((f.store.state.it ??= {} as never).investigations ??= []).push({ status: 'queued', source: { requestId: job.id } } as never); }, 'owns this ticket'],
    ['a tracked Dependabot alert', ({ f }) => { (f.store.state.coordination!.alertIssues ??= []).push({ id: 'dependabot-alert-3', alert: 3, issue: 5 } as never); }, 'Dependabot alert closeout'],
    ['a published park', ({ job }) => { job.parked = { stage: 'implement', reason: 'Decision needed', instruction: '', at: job.stop!.at, published: true } as never; }, 'still needs settlement'],
    ['a Block-lane move in progress', ({ job }) => { job.stoppedCard = { id: 'card', stop: job.stop!.at, stage: 'implement', reason: '', repository: '', phase: 'moved' }; }, 'still needs settlement'],
    ['a pending cleanup', ({ job }) => { job.candidateCleanup = { status: 'pending', detail: '', at: job.stop!.at }; }, 'still needs settlement'],
    ['a parent waiting on this CI repair', ({ f, job }) => { f.delivery.jobs.push(other(job, { status: 'watching', ciFollowupKey: job.key })); }, 'waits on this one'],
    ['a job that names it as a prerequisite', ({ f, job }) => { f.delivery.jobs.push(other(job, { status: 'queued', prerequisites: [{ target: { projectId: f.store.project.id, kind: 'delivery', id: job.key }, condition: 'job-completed', evidence: '', observedAt: '' }] })); }, 'waits on this one'],
    ['an unverified board update', ({ job }) => { job.boardUpdates = [{ status: 'uncertain' } as never]; }, 'needs read-back'],
    ['an uncertain receipt on a saved result', ({ job }) => { job.steps[0].result.receipts.push({ id: 'r', action: 'push branch', target: '', verified: false, uncertain: true, detail: '' }); }, 'needs read-back'],
    ['an uncertain Effect', ({ f, job }) => { f.store.putEffect({ id: 'uncertain', work: { projectId: f.store.project.id, kind: 'delivery', id: job.id }, attemptId: job.id, operation: 'github-issue-comment', target: f.issueUrl,
        authorization: 'office-harness', payload: {}, expectedState: {}, status: 'uncertain', createdAt: job.stop!.at, dispatchedAt: job.stop!.at, verifiedAt: '', receipt: null, error: '', elapsedMs: null } as EffectIntent); }, 'Missing settled Effect'],
];

test.each(holds)('%s holds the job', (_name, arrange, reason) => {
    const fixture = closedVerdict();
    arrange(fixture);
    expect(retirementHold(fixture.f.delivery, fixture.job, own(fixture))).toContain(reason);
});

test('a park that never published is no hold, and a write it left unsettled still is', () => {
    const fixture = closedVerdict(), { f, job } = fixture;
    job.parked = { stage: 'implement', reason: 'Decision needed', at: job.stop!.at, published: false };
    expect(retirementHold(f.delivery, job, own(fixture))).toBe('');
    job.boardUpdates = [{ status: 'uncertain' } as never];
    expect(retirementHold(f.delivery, job, own(fixture))).toContain('needs read-back');
    delete job.boardUpdates;
    f.store.putEffect({ id: `harness:${job.id}:park-comment:1`, work: { projectId: f.store.project.id, kind: 'delivery', id: job.id }, attemptId: job.id, operation: 'github-issue-comment', target: f.issueUrl,
        authorization: 'office-harness', payload: {}, expectedState: {}, status: 'uncertain', createdAt: job.stop!.at, dispatchedAt: job.stop!.at, verifiedAt: '', receipt: null, error: '', elapsedMs: null } as EffectIntent);
    expect(retirementHold(f.delivery, job, own(fixture))).toContain('Missing settled Effect');
});

test('a job in another project that waits on this one holds it', () => {
    const fixture = closedVerdict(), { f, job } = fixture, far = fakeGitHub(9);
    far.delivery.jobs.push(other(job, { status: 'queued', prerequisites: [{ target: { projectId: f.store.project.id, kind: 'delivery', id: job.id }, condition: 'job-completed', evidence: '', observedAt: '' }] }));
    const stores = () => new Map([[f.store.project.id, f.store], ['far', far.store]]);
    expect(retirementHold(f.delivery, job, stores)).toContain('waits on this one');
    expect(retirementHold(f.delivery, job, own(fixture))).toBe('');
});

test('a settled Block-lane card holds only while its job waits for it to return', () => {
    const fixture = closedVerdict(), { f, job } = fixture;
    job.stoppedCard = { id: 'card', stop: job.stop!.at, stage: 'implement', reason: '', repository: '', phase: 'commented' };
    expect(retirementHold(f.delivery, job, own(fixture))).toBe('');
    job.status = 'queued';
    expect(retirementHold(f.delivery, job, own(fixture))).toContain('still needs settlement');
    job.stoppedCard.phase = 'released';
    expect(retirementHold(f.delivery, job, own(fixture))).toBe('');
});
