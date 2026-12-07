import { afterEach, expect, test } from 'vitest';
import { githubTriageFixture } from '../../../fixtures/github-assignment-poll';
import { handsOff } from '../../../../server/delivery/harness/scope';
import { retireBacklogged } from '../../../../server/delivery/parking/retire-backlogged';
import type { AssignedIssue, TicketJob } from '../../../../src/shared';
import { cleanupFakes } from '../support/fake-github';

afterEach(cleanupFakes);

function blockAtImplement(job: TicketJob) {
    job.status = 'blocked';
    job.detail = 'Needs a decision';
    job.stop = { kind: 'unclassified', at: '2026-10-31T12:05:00Z' };
    job.steps.push({ stage: 'implement', result: {
        outcome: 'blocked', summary: job.detail, blocker: job.detail, commit: '', branch: '', worktree: '', prId: 0,
        previewUrl: '', qaRunDir: '', paidRuns: 0, evidence: [], findings: [], receipts: [],
    } });
}

/** A project under runtime-only triage, its card resumes switched off, with one triage-admitted job stopped at `implement`. */
async function stoppedTriageJob() {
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
    // Neither card-driven block of the poll runs in this mode: no background authority, and pickup is off.
    expect(handsOff(x.office.store)).toBe(false);
    expect(x.office.state.backgroundActivatedAt).toBeNull();
    expect(x.office.state.pickup?.enabled).toBe(false);
    expect(job).toMatchObject({ key: 'GH-101', status: 'queued', stage: 'implement', automaticStatus: 'Ready' });
    expect(job.triageEffect).toBeTruthy();
    blockAtImplement(job);
    return { x, job };
}
/** A person moves the card to Backlog. */
const toBacklog = (x: ReturnType<typeof githubTriageFixture>) => Object.assign(x.f.state.cards[0], { status: 'backlog', editedAt: '2026-10-31T12:30:00Z' });
const promotions = (x: ReturnType<typeof githubTriageFixture>) => (x.office.store.db.prepare("SELECT COUNT(*) AS n FROM effects WHERE id LIKE 'backlog-promotion:%'").get() as { n: number }).n;

test('under runtime-only triage a stopped job on a non-hands-off project is retired when its card moves from Ready to Backlog', async () => {
    const { x, job } = await stoppedTriageJob();
    // Still in the pickup lane: the stop stays.
    await x.office.poll();
    expect(job.status).toBe('blocked');
    expect(x.office.state.listener.assigned).toContainEqual(expect.objectContaining({ key: job.key, pickupStatus: 'Ready' }));
    const before = promotions(x);
    toBacklog(x);
    await x.office.poll();
    expect(x.office.state.listener.error).toBe('');
    expect(job).toMatchObject({ status: 'cancelled', backlogRetired: true });
    expect(job.detail).toMatch(/^Card moved to Backlog; retired at implement with no PR\./);
    expect(x.office.store.state.events.filter(event => /Card moved to Backlog; retired at implement/.test(event.message))).toHaveLength(1);
    // The card rests in Backlog: the same placement is neither promoted nor admitted again.
    for (let poll = 0; poll < 3; poll++) await x.office.poll();
    const bridge = x.office.sessionBridge;
    x.reopen();
    x.office.sessionBridge = bridge;
    await x.office.poll();
    expect(x.office.state.listener.error).toBe('');
    expect(x.f.state.cards[0].status).toBe('backlog');
    expect(promotions(x)).toBe(before);
    expect(x.office.state.jobs!.filter(item => item.key === 'GH-101').map(item => item.status)).toEqual(['cancelled']);
});

test('a job the Office may not act on in runtime-only mode is left as it is', async () => {
    const { x, job } = await stoppedTriageJob();
    // Without its triage admission the job is outside what runtime-only mode may touch.
    delete job.triageEffect;
    toBacklog(x);
    await x.office.poll();
    expect(x.office.state.listener.error).toBe('');
    expect(job.status).toBe('blocked');
});

test.each<[string, (job: any, x: ReturnType<typeof githubTriageFixture>) => void]>([
    ['a pull request', job => { job.pr = 7; }],
    ['a queued request', (job, x) => { (x.office.state.requests ??= []).push({ id: 'request-1', key: job.key, kind: 'reconcile-time', status: 'queued' } as any); }],
    ['an unverified board update', job => { job.boardUpdates = [{ status: 'uncertain' }]; }],
    ['a live worker', (job, x) => { (x.office.store.state.workLog ??= []).push({ id: 'run-1', requestId: job.id, ticket: job.key, status: 'running' } as any); }],
])('%s keeps the job although its card is in Backlog', async (_name, hold) => {
    const { x, job } = await stoppedTriageJob();
    const assigned = [{ key: job.key, pickupStatus: 'Backlog' }] as AssignedIssue[];
    hold(job, x);
    expect(await retireBacklogged(x.office.store, x.f.execute, x.office.state.jobs!, assigned)).toEqual([]);
    expect(job.status).toBe('blocked');
    // Without the hold the same call retires it, so the hold is what kept it.
    Object.assign(job, { pr: 0, boardUpdates: [] });
    x.office.state.requests = [];
    x.office.store.state.workLog = (x.office.store.state.workLog ?? []).filter(run => run.id !== 'run-1');
    expect(await retireBacklogged(x.office.store, x.f.execute, x.office.state.jobs!, assigned)).toEqual([job.key]);
});

test.each([
    { kind: 'pickup', automaticStatus: 'Backlog' },
    { kind: 'manual', automaticStatus: undefined },
] as const)('a stopped $kind stays blocked in the Backlog placement it was found in and retires once the card is placed there again', async ({ kind, automaticStatus }) => {
    const x = githubTriageFixture({ accessibility: true });
    expect(handsOff(x.office.store)).toBe(false);
    x.f.state.issue.assignees = [{ login: 'JFusco' }];
    const job: TicketJob = { id: 'job-1', key: 'GH-101', status: 'queued', stage: 'implement', detail: '', steps: [],
        automaticStatus, branch: '', worktree: '', head: '', pr: 0, prUrl: '', requestedAt: '2026-10-31T12:01:00Z',
        admittedAssignees: ['JFusco'], admission: { kind, reference: 'review-1', projectId: x.office.store.project.id,
            jobId: 'job-1', key: 'GH-101', at: '2026-10-31T12:01:00Z' } };
    blockAtImplement(job);
    x.office.state.backgroundActivatedAt = job.requestedAt;
    x.office.state.jobs = [job];
    const [card] = x.f.state.cards;
    // In Backlog since before the job began: no one moved it.
    card.status = 'backlog';
    const assigned = await x.office.readAssignments();
    expect(assigned).toContainEqual(expect.objectContaining({ key: job.key, pickupStatus: 'Backlog' }));
    expect(await retireBacklogged(x.office.store, x.f.execute, [job], assigned)).toEqual([]);
    for (let poll = 0; poll < 2; poll++) await x.office.poll();
    expect(job.status).toBe('blocked');
    // A revision that cannot be read retires nothing.
    const [found] = assigned.filter(issue => issue.key === job.key);
    for (const revision of ['', 'not-json', JSON.stringify(['value', 'not-a-time'])])
        expect(await retireBacklogged(x.office.store, x.f.execute, [job], [{ ...found, pickupBoard: { ...found.pickupBoard!, revision } }])).toEqual([]);
    expect(await retireBacklogged(x.office.store, x.f.execute, [job], [{ ...found, pickupBoard: undefined }])).toEqual([]);

    // The card leaves Backlog while the job is live, and returns before the job stops: no poll sees the return with a stopped job.
    job.status = 'working';
    Object.assign(card, { status: 'progress', editedAt: '2026-10-31T12:20:00Z' });
    await x.office.poll();
    toBacklog(x);
    await x.office.poll();
    expect(job.status).toBe('working');
    job.status = 'blocked';
    await x.office.poll();
    expect(x.office.state.listener.error).toBe('');
    expect(job).toMatchObject({ status: 'cancelled', backlogRetired: true });
    await x.office.poll();
    expect(x.office.store.state.events.filter(event => event.kind === 'delivery-retired')).toHaveLength(1);
});

test('a cleanup still pending at closeout is not withdrawn as a Backlog retirement would be', async () => {
    const { x, job } = await stoppedTriageJob();
    const assigned = [{ key: job.key, pickupStatus: 'Ready' }] as AssignedIssue[];
    const pending = { status: 'pending' as const, detail: 'Error: uncommitted work', at: '2026-10-31T12:40:00Z' };
    // Closeout verified the merge and waits for the cards; its candidate removal has not gone through yet.
    Object.assign(job, { status: 'watching', stage: 'closeout', pr: 7, candidateCleanup: { ...pending } });
    expect(await retireBacklogged(x.office.store, x.f.execute, x.office.state.jobs!, assigned)).toEqual([]);
    expect(job.candidateCleanup).toEqual(pending);
    // A retirement's own pending cleanup still goes once the job is running again.
    Object.assign(job, { status: 'working', stage: 'implement', pr: 0 });
    expect(await retireBacklogged(x.office.store, x.f.execute, x.office.state.jobs!, assigned)).toEqual([]);
    expect(job.candidateCleanup).toBeUndefined();
});
