import { afterEach, expect, test } from 'vitest';
import { githubTriageFixture } from '../../../fixtures/github-assignment-poll';
import { requeueReturned } from '../../../../server/delivery/parking/requeue-returned';
import { HOLDS } from '../../../../server/office/config';
import type { AssignedIssue, TicketJob } from '../../../../src/shared';
import { cleanupFakes } from '../support/fake-github';

afterEach(() => { cleanupFakes(); delete HOLDS['GH-101']; });

const STOPPED_AT = '2026-10-31T12:05:00Z', RETURNED_AT = '2026-10-31T12:30:00Z';

/** A project under runtime-only triage with one triage-admitted job whose candidate review stopped. */
async function stoppedReview() {
    const x = githubTriageFixture({ accessibility: true });
    const bridge = { refresh: async () => {}, forProject: () => ({ ownership: { status: 'clear' } }) } as unknown as typeof x.office.sessionBridge;
    x.office.sessionBridge = bridge;
    await x.office.poll();
    x.moveBacklog();
    x.readyDirect();
    await x.office.poll();
    x.reopen();
    x.office.sessionBridge = bridge;
    await x.office.poll();
    const [job] = x.office.state.jobs!;
    expect(job).toMatchObject({ key: 'GH-101', status: 'queued', automaticStatus: 'Ready' });
    Object.assign(job, { stage: 'review', status: 'blocked', detail: 'Provider failed', stop: { kind: 'unclassified', at: STOPPED_AT } });
    return { x, job };
}
const card = (job: TicketJob, at: string, pickupStatus = 'In review') =>
    [{ key: job.key, pickupStatus, pickupBoard: { revision: JSON.stringify(['value', at]) } }] as AssignedIssue[];

test('a stopped review runs again once when its card is put back in In review', async () => {
    const { x, job } = await stoppedReview();
    // In review since before the job stopped: nothing happens.
    Object.assign(x.f.state.cards[0], { status: 'review', editedAt: '2026-10-31T12:03:00Z' });
    await x.office.poll();
    expect(job.status).toBe('blocked');
    // A person moves the card out and back.
    Object.assign(x.f.state.cards[0], { status: 'block', editedAt: '2026-10-31T12:20:00Z' });
    await x.office.poll();
    expect(job.status).toBe('blocked');
    job.stoppedCard = { id: 'episode', phase: 'commented' } as TicketJob['stoppedCard'];
    Object.assign(x.f.state.cards[0], { status: 'review', editedAt: RETURNED_AT });
    await x.office.poll();
    expect(job.stoppedCard).toMatchObject({ humanMoved: true });
    expect(x.office.state.listener.error).toBe('');
    expect(job).toMatchObject({ status: 'queued', stage: 'review' });
    expect(job.detail).toMatch(/^Card returned to In review; /);
    expect(x.office.store.state.events.filter(event => event.kind === 'delivery-resumed')).toHaveLength(1);
    // It stops again without a new stop record: the same placement does not queue it a second time.
    job.status = 'blocked';
    await x.office.poll();
    expect(job.status).toBe('blocked');
    expect(x.office.store.state.events.filter(event => event.kind === 'delivery-resumed')).toHaveLength(1);
});

test.each<[string, (job: any, x: ReturnType<typeof githubTriageFixture>) => AssignedIssue[] | void]>([
    ['a card placed before the stop', job => card(job, '2026-10-31T12:04:00Z')],
    ['a card in the pickup lane', job => card(job, RETURNED_AT, 'Ready')],
    ['a card dated ahead of the Office clock', job => card(job, '2999-01-01T00:00:00Z')],
    ['a stop with no recorded time', job => { delete job.stop; }],
    ['a card placed before the job was last touched', job => { job.updatedAt = '2026-10-31T12:40:00Z'; }],
    ['a revision that cannot be read', job => [{ key: job.key, pickupStatus: 'In review', pickupBoard: { revision: 'not-json' } }] as AssignedIssue[]],
    ['two cards', job => [...card(job, RETURNED_AT), ...card(job, RETURNED_AT)]],
    ['a stopped implementation', job => { job.stage = 'implement'; }],
    ['a stopped PR review', job => { job.stage = 'lead-pr'; }],
    ['an unfinished base-update recovery', job => { job.freshTarget = { phase: 'review' }; }],
    ['a held ticket', job => { HOLDS[job.key] = 'Held by a person'; }],
    ['a parked job', job => { job.parked = { stage: 'review', published: true }; }],
    ['a review with an uncertain effect', job => { job.steps.push({ stage: 'review', result: { receipts: [{ status: 'uncertain' }] } }); }],
    ['a live worker', (job, x) => { (x.office.store.state.workLog ??= []).push({ id: 'run-1', requestId: job.id, ticket: job.key, status: 'running' } as any); }],
    ['a queued request', (job, x) => { (x.office.state.requests ??= []).push({ id: 'request-1', key: job.key, status: 'queued' } as any); }],
    ['an active delivery claim', (job, x) => {
        const { store } = x.office;
        const claim = store.claimWork({ projectId: store.project.id, kind: 'delivery', id: job.id }, 'scheduler', 'review');
        expect(claim).toMatchObject({ status: 'running' });
    }],
    ['a paused Office', (_job, x) => { x.office.store.state.paused = true; }],
])('%s leaves the stopped review as it is', async (_name, arrange) => {
    const { x, job } = await stoppedReview();
    // The same call queues it before the arrangement, so the arrangement is what keeps it stopped.
    const probe = structuredClone(job);
    expect(requeueReturned(x.office.store, [probe], card(probe, RETURNED_AT))).toEqual([job.key]);
    const assigned = arrange(job, x) ?? card(job, RETURNED_AT);
    expect(requeueReturned(x.office.store, [job], assigned)).toEqual([]);
    expect(job.status).toBe('blocked');
});
