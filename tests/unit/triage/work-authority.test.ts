import * as slackDirectory from '../../../server/conversations/slack/directory-connection';
import { connected } from '../conversations/slack/directory-fixture';
import { afterEach, expect, test, vi } from 'vitest';
import { githubTriageFixture } from '../../fixtures/github-assignment-poll';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { jiraTriageFixture } from '../../fixtures/jira-mailbox';
import { runnableTickets, scheduledAuthority } from '../../../server/triage/work-authority';
import { coordination } from '../../../server/scheduling/coordination';
import { reconcileAndResumeParked } from '../../../server/jira-azure/parking/resume-parked';
import { cleanupFakes } from '../delivery/support/fake-github';
import { noticeState } from '../../../server/conversations/notifications';
import { Conversations } from '../../../server/conversations/conversations';
import { scheduledWork } from '../../../server/scheduling/scheduled-work';
import { Scheduler } from '../../../server/scheduling/scheduler';
import { officeCapacity } from '../../../server/office/projects';
import { FEATURE_PLANNING } from '../../../server/office/config';
import { closeAssessment, latestAssessment } from '../../../server/features/handoff/disposition-store';
import { resumeAssessmentIntake } from '../../../server/features/handoff/intake-routing';
import { configureGoalNotices } from '../../../server/leadership/goal-notice-settings';
import { queueMaintenanceNotice } from '../../../server/maintenance/brain/queue-maintenance-notice';
import { saveGoal } from '../../../server/leadership/goals';
import type { AssignmentReview, MaintenanceRun, MergeNotice } from '../../../src/shared';

afterEach(cleanupFakes);
afterEach(() => { vi.restoreAllMocks(); });

test.each([undefined, false, true])('runtime-only triage keeps legacy pickup %s dormant and sends independent completion notices', async legacy => {
    const { office } = githubTriageFixture(), { store, engine } = office;
    const notices = noticeState(store);
    const older = { id: 'unrelated-old-merge', status: 'queued', createdAt: '2026-10-30T10:00:00Z', kind: 'merge' } as MergeNotice;
    notices.entries = [older];
    office.state.pickup = legacy === undefined ? undefined : { enabled: legacy, status: 'Ready' };
    expect(office.hasQueued()).toBe(false);
    await office.pump();
    const target = { enabled: true, targetId: 'UFIXTURE', targetName: 'Fixture owner', workspaceId: 'TFIXTURE' };
    configureGoalNotices(store, target);
    const goal = saveGoal(store, { id: crypto.randomUUID(), expectedUpdatedAt: '', project: store.project.name,
        title: 'Verify this delivery', detail: 'Fixture scope', priority: 2, status: 'active' });
    saveGoal(store, { id: goal.id, expectedUpdatedAt: goal.updatedAt, project: goal.project,
        title: goal.title, detail: goal.detail, priority: goal.priority, status: 'done' });
    const run: MaintenanceRun = { id: 'fixture-maintenance', requestedAt: '', startedAt: '', endedAt: '',
        status: 'completed', weekly: false, stage: 'brain-completed', error: '', steps: [] };
    store.state.maintenance = { runs: [run], lastDaily: '', lastWeekly: '', ledger: '' };
    queueMaintenanceNotice(store, run, 'Verified fixture work.');
    const authorized = notices.entries.filter(notice => notice.kind === 'goal' || notice.kind === 'maintenance');
    expect(authorized).toHaveLength(2);
    expect(office.hasQueued()).toBe(true);
    store.state.scheduler!.noticeClaims = 3;
    const called: string[] = [];
    const ts = (Date.now() / 1000).toFixed(6);
    const receipt = { channelId: 'DFIXTURE', messageTs: ts,
        permalink: `https://fixture.slack.com/archives/DFIXTURE/p${ts.replace('.', '')}`, detail: 'Fixture only' };
    engine.agents.sendSlack = async delivery => {
        expect(store.getEffect(`slack:${delivery.requestId}`)?.status).toBe('dispatching');
        called.push(delivery.requestId);
        return receipt;
    };
    engine.agents.verifySlack = async delivery => ({ ...receipt, preview: '', found: true,
        targetId: target.targetId, workspaceId: target.workspaceId, text: delivery.text });
    const items = scheduledWork({ store, engine, coordinator: office, conversations: new Conversations(store, engine, store.dataRoot) },
        office.dependencyStores(), store.clock.now(), 'delivery');
    expect(items.find(item => item.work.id === older.id)?.eligibility.state).toBe('waiting');
    expect(items.find(item => item.work.id === older.id)?.claimEligible?.()).toBe(false);
    await new Scheduler(officeCapacity(), store.clock).pump([{ store, items }]);
    await office.pump();
    expect(called.sort()).toEqual(authorized.map(notice => notice.id).sort());
    for (const notice of authorized) {
        expect(notice.status).toBe('sent');
        expect(store.getEffect(`slack:${notice.id}`)?.status).toBe('verified');
    }
    expect(older.status).toBe('queued');
    expect(office.hasQueued()).toBe(false);
    expect(store.state.events.some(event => event.kind === 'scheduler-stalled')).toBe(false);
});

test('a runtime-only Jira pilot owns its stage, parked resume and its exact Azure merge', async () => {
    const root = mkdtempSync(join(tmpdir(), 'triage-jira-authority-')), fixture = await jiraTriageFixture(root);
    try {
        const { office } = fixture, { store, engine } = office;
        const [eligible, historical] = fixture.tickets;
        await office.poll();
        const [start] = store.state.deliveryQueue!;
        const ticket = store.ticket(eligible.key);
        engine.agents.readback = async () => ({ ...ticket, existingOwner: '', existingPrId: 0 }) as Awaited<ReturnType<typeof engine.agents.readback>>;
        await engine.drainDelivery(start.id);
        expect(start).toMatchObject({ status: 'completed', pilotRunId: ticket.runId });
        expect(scheduledAuthority(office.state, 'delivery', 'ticket:' + ticket.key, store.state)).toBe(true);
        const item = scheduledWork({ store, engine, coordinator: office, conversations: new Conversations(store, engine, store.dataRoot) },
            office.dependencyStores(), store.clock.now(), 'delivery').find(row => row.work.id === 'ticket:' + ticket.key)!;
        expect(item.claimEligible?.()).toBe(true);
        const originalRun = ticket.runId, replacementRun = originalRun + '-replacement';
        const replacement = { ...start, id: 'replacement-start', pilotRunId: replacementRun };
        store.state.deliveryQueue!.push(replacement);
        ticket.runId = replacementRun;
        expect(scheduledAuthority(office.state, 'delivery', 'ticket:' + ticket.key, store.state)).toBe(true);
        expect(item.claimEligible?.()).toBe(false);
        const stage = vi.spyOn(engine, 'run');
        await item.execute();
        expect(stage).not.toHaveBeenCalled();
        stage.mockRestore();
        ticket.runId = originalRun;
        store.state.deliveryQueue!.pop();
        const unrelated = store.ticket(historical.key);
        Object.assign(unrelated, { pilot: true, runId: 'other-run', stage: 'understand', prId: 22 });
        const stale = { ...start, key: unrelated.key, id: 'stale-request', action: 'resume-ticket' as const, operator: true as const, status: 'queued' as const };
        store.state.deliveryQueue!.push(stale);
        expect(scheduledAuthority(office.state, 'delivery', stale.id, store.state)).toBe(false);
        expect(scheduledAuthority(office.state, 'delivery', 'ticket:' + unrelated.key, store.state)).toBe(false);
        ticket.parked = { fromStatus: eligible.status.name, published: true, stage: ticket.stage,
            reason: 'Fixture decision' } as typeof ticket.parked;
        const resumed = () => reconcileAndResumeParked(store, office.execute, key => { engine.requestDelivery(key, 'resume-ticket'); });
        await expect(resumed()).resolves.toEqual([ticket.key]);
        await expect(resumed()).resolves.toEqual([]);
        const resume = store.state.deliveryQueue!.at(-1)!;
        expect(resume).toMatchObject({ action: 'resume-ticket', pilotRunId: ticket.runId, pilotAdmissionId: start.id });
        expect(scheduledAuthority(office.state, 'delivery', resume.id, store.state)).toBe(true);
        ticket.prId = 21;
        const active = noticeState(store);
        active.policy = { ...active.policy, workspace: 'Fixture', mappings: eligible.assignee.accountId + ' = Person Fixture', enabled: true, enabledAt: '2000-01-01T00:00:00Z', recipients: 'assignee' };
        const merged = (id: number) => ({ id, title: 'Fixture merge', draft: false, status: 'completed',
            source: 'fixture', target: 'main', commit: 'a'.repeat(40), mergeCommit: 'b'.repeat(40),
            url: `https://example.invalid/repos/fixture/pullrequest/${id}`, closedAt: '2026-10-31T00:00:00Z', policies: [] });
        store.state.azure.prs = [merged(21), merged(22)];
        await office.poll();
        expect(active.entries).toHaveLength(1);
        const [notice] = active.entries;
        expect(notice).toMatchObject({ key: eligible.key, deliveryId: start.id, prUrl: merged(21).url });
        const ts = (Date.now() / 1000).toFixed(6), sends: string[] = [];
        const receipt = { channelId: 'DFIXTURE', messageTs: ts,
            permalink: `https://fixture.slack.com/archives/DFIXTURE/p${ts.replace('.', '')}`, detail: 'Fixture merge' };
        const reads = vi.spyOn(slackDirectory, 'withSlackDirectory').mockImplementation(connected);
        engine.agents.sendSlack = async delivery => { sends.push(delivery.requestId); return receipt; };
        engine.agents.verifySlack = async delivery => ({ ...receipt, preview: '', found: true,
            targetId: 'U123', workspaceId: 'T123', text: delivery.text });
        await office.pump({ kind: 'notice', id: notice.id });
        await office.poll();
        await office.pump({ kind: 'notice', id: notice.id });
        expect(reads).toHaveBeenCalledTimes(1);
        expect(sends).toEqual([notice.id]);
        expect(notice.status).toBe('sent');
    } finally {
        fixture.close();
        rmSync(root, { recursive: true, force: true });
    }
});

test('the scheduler enters an admitted GitHub stage while an older historical job stays dormant', async () => {
    const x = githubTriageFixture(), { office } = x, { store, engine } = office;
    await office.poll();
    x.readyDirect();
    x.f.delivery.enqueue('GH-102', 0, 'Ready');
    const historical = office.state.jobs![0];
    await office.pump({ kind: 'delivery', id: historical.id });
    expect(historical.status).toBe('queued');
    x.moveBacklog();
    await office.poll();
    await office.poll();
    const admitted = office.state.jobs!.find(job => job.key === 'GH-101')!;
    const projection = scheduledWork({ store, engine, coordinator: office, conversations: new Conversations(store, engine, store.dataRoot) },
        office.dependencyStores(), store.clock.now(), 'delivery').filter(row => row.work.kind === 'delivery');
    expect(projection.find(row => row.work.id === historical.id)?.eligibility.state).toBe('waiting');
    expect(projection.find(row => row.work.id === admitted.id)?.claimEligible?.()).toBe(true);
    await new Scheduler(officeCapacity(), store.clock).pump([{ store, items: projection }]);
    expect(store.state.events.filter(event => event.kind === 'github-delivery-stage').map(event => event.ticket)).toEqual([admitted.key]);
    expect(historical.status).toBe('queued');
    expect(x.f.state.mutations.some(row => row.target.includes('/102'))).toBe(false);
});

test.each([false, true])('a hands-off coworker-owned manual Start retains exact linked PR authority (%s existing)', async existing => {
    const x = githubTriageFixture(), { office } = x;
    const repository = office.store.project.repository;
    x.f.state.prs.push({ number:119, state:'open', title:'Manual fixture', body:'Closes #101',
        html_url:`https://github.com/${repository}/pull/119`, draft:false,
        base:{ ref:'main', sha:'b'.repeat(40), repo:{ full_name:repository } },
        head:{ ref:'existing-fixture', sha:'a'.repeat(40), repo:{ full_name:repository } },
    });
    await office.poll();
    const review = office.requestWork('GH-101');
    if (existing) x.f.delivery.enqueue('GH-101', 119, undefined, { kind:'linked-pr', reference:x.f.state.prs[0].html_url }, ['coworker']);
    await office.pump({ kind:'intake', id:review.id });
    expect(office.state.jobs).toHaveLength(1);
    const [job] = office.state.jobs!;
    expect(job).toMatchObject({ pr:119, existingPR:true, admittedAssignees:['coworker'] });
    if (existing) expect(job.operatorReviewId).toBeUndefined();
    else expect(job.operatorReviewId).toBe(review.id);
    expect(scheduledAuthority(office.state, 'delivery', job.id, office.store.state)).toBe(!existing);
});


test('the operator can read back a held automatic review once without opening delivery', async () => {
    const x = githubTriageFixture(), { office } = x;
    await office.poll();
    const issue = office.state.listener.assigned.find(row => row.key === 'GH-101')!;
    const control = office.state.listener.assigned.find(row => row.key === 'GH-102')!;
    const historical = { ...control, id: 'historical', status: 'queued',
        queuedAt: '', owner: '', startedAt: '', endedAt: '', detail: 'Historical assignment' } as AssignmentReview;
    const review = { ...issue, id: 'operator-reviewed', status: 'held', workRequested: 'automatic',
        queuedAt: '', owner: '', startedAt: '', endedAt: '', detail: 'Fixture intake' } as AssignmentReview;
    office.state.listener.reviews.push(historical, review);
    expect(scheduledAuthority(office.state, 'intake', historical.id)).toBe(false);
    expect(scheduledAuthority(office.state, 'intake', 'missing')).toBe(false);
    office.recheck(issue.key);
    await office.poll();
    expect(review.status).toBe('queued');
    const inspect = vi.fn(async () => ({ outcome: 'ready', owner: '', ownershipChecked: true,
        summary: 'Read-back complete.', evidence: [], prerequisites: [] } as never));
    office.engine.agents.run = inspect;
    await office.pump({ kind: 'intake', id: review.id });
    await office.pump();
    expect(inspect).toHaveBeenCalledTimes(1);
    expect(office.state.jobs).toEqual([]);
    expect(review.operatorRecheckAt).toBeUndefined();
    expect(historical.status).toBe('queued');
    office.recheck(historical.key);
    expect(scheduledAuthority(office.state, 'intake', historical.id)).toBe(true);
    await office.pump({ kind: 'intake', id: historical.id });
    await office.pump({ kind: 'intake', id: historical.id });
    expect(inspect).toHaveBeenCalledTimes(2);
    expect(historical.status).toBe('ready');
    expect(office.state.jobs).toEqual([]);
});

test.each(['queued', 'in flight'])('manual Start supersedes an operator read-back that is %s', async when => {
    const x = githubTriageFixture(), { office } = x;
    await office.poll();
    const issue = office.state.listener.assigned.find(row => row.key === 'GH-101')!;
    const review = { ...issue, id: 'operator-reviewed', status: 'held', workRequested: 'automatic',
        queuedAt: '', owner: '', startedAt: '', endedAt: '', detail: 'Fixture intake' } as AssignmentReview;
    office.state.listener.reviews.push(review);
    office.recheck(issue.key);
    expect(review.operatorRecheckAt).toBe(review.queuedAt);
    const selected = { kind: 'intake', id: review.id } as const;
    if (when === 'queued') {
        office.requestWork(issue.key);
        await office.pump(selected);
    } else {
        const assignments = office.readAssignments.bind(office);
        let markReadStarted!: () => void, releaseRead!: () => void;
        const readStarted = new Promise<void>(resolve => { markReadStarted = resolve; });
        const heldRead = new Promise<void>(resolve => { releaseRead = resolve; });
        vi.spyOn(office, 'readAssignments').mockImplementationOnce(async () => {
            markReadStarted();
            await heldRead;
            return assignments();
        });
        const running = office.pump(selected);
        try {
            await readStarted;
            expect(review.status).toBe('working');
            expect(office.requestWork(issue.key)).toBe(review);
        } finally {
            releaseRead();
            await running;
        }
    }
    expect(review.operatorRecheckAt).toBeUndefined();
    expect(office.state.jobs).toHaveLength(1);
    expect(office.state.jobs![0].admission?.kind).toBe('manual');
});

test('an assessment hold preserves the operator read-back through requeue without admitting delivery', async () => {
    const { office } = githubTriageFixture(), { store } = office;
    const original = FEATURE_PLANNING[store.project.id];
    try {
        await office.poll();
        FEATURE_PLANNING[store.project.id] = { assessment: { enabled: true } };
        const issue = office.state.listener.assigned.find(row => row.key === 'GH-101')!;
        const review = { ...issue, id: 'operator-assessment', status: 'held', workRequested: 'automatic',
            queuedAt: '', owner: '', startedAt: '', endedAt: '', detail: 'Automatic assignment' } as AssignmentReview;
        office.state.listener.reviews.push(review);
        vi.useFakeTimers({ toFake: ['Date'] });
        vi.setSystemTime(new Date('2000-01-01T00:00:00Z'));
        try { office.recheck(issue.key); } finally { vi.useRealTimers(); }
        const requestedAt = review.operatorRecheckAt;
        const inspect = vi.fn(async () => ({ outcome: 'ready', owner: '', ownershipChecked: true,
            summary: 'Read-back complete.', evidence: [], prerequisites: [] } as never));
        office.engine.agents.run = inspect;
        await office.pump({ kind: 'intake', id: review.id });
        expect(review.status).toBe('held');
        expect(review.operatorRecheckAt).toBe(requestedAt);
        expect(inspect).not.toHaveBeenCalled();
        const episode = latestAssessment(store, issue.key)!;
        closeAssessment(store, episode, 'ordinary-by-release');
        resumeAssessmentIntake(store);
        expect(review.status).toBe('queued');
        expect(review.queuedAt).not.toBe(requestedAt);
        await office.pump({ kind: 'intake', id: review.id });
        await office.pump({ kind: 'intake', id: review.id });
        expect(inspect).toHaveBeenCalledTimes(1);
        expect(review.operatorRecheckAt).toBeUndefined();
        expect(office.state.jobs).toEqual([]);
    } finally {
        if (original) FEATURE_PLANNING[store.project.id] = original;
        else delete FEATURE_PLANNING[store.project.id];
    }
});

test('a returned GitHub card resumes only the exact admitted job on the runtime-only store', async () => {
    const x = githubTriageFixture(), { office } = x;
    office.state.pickup = { enabled: true, status: 'Ready' };
    await office.poll();
    x.moveBacklog();
    x.readyDirect();
    await office.poll();
    await office.poll();
    const [admitted] = office.state.jobs!;
    x.f.delivery.enqueue('GH-102', 0, 'Ready', undefined, ['coworker']);
    const historical = office.state.jobs!.find(job => job.key === 'GH-102')!;
    const park = { reason: 'Fixture decision', stage: 'implement', published: true } as NonNullable<typeof admitted.parked>;
    for (const job of [admitted, historical]) Object.assign(job, { status: 'blocked', parked: { ...park } });
    await office.poll();
    expect(admitted).toMatchObject({ status: 'queued', stage: 'implement' });
    expect(admitted.parked).toBeUndefined();
    expect(historical).toMatchObject({ status: 'blocked', parked: park });
    expect(office.store.state.events.filter(event => event.kind === 'delivery-resumed').map(event => event.ticket)).toEqual(['GH-101']);
});

test('runnable tickets are the admitted jobs’ under runtime-only triage and unrestricted otherwise', () => {
    const jobs = [
        { id: 'triaged', key: 'GH-1', triageEffect: 'synthetic-triage-effect' },
        { id: 'manual', key: 'GH-2', admission: { kind: 'manual', reference: 'synthetic' } },
        { id: 'dormant', key: 'GH-3', admission: { kind: 'pickup', reference: 'synthetic' } },
    ] as any;
    const state = { ...coordination(), triage: { enabled: true, generation: 1, assignee: 'fixture-owner' }, backgroundActivatedAt: null, jobs };
    expect([...runnableTickets(state)!]).toEqual(['GH-1', 'GH-2']);
    expect(runnableTickets({ ...state, backgroundActivatedAt: '2026-10-31T00:00:00Z' })).toBeUndefined();
    expect(runnableTickets({ ...state, triage: undefined })).toBeUndefined();
});
