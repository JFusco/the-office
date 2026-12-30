import { afterEach, expect, test, vi } from 'vitest';
import { Conversations } from '../../../server/conversations/conversations';
import { currentOutbox } from '../../../server/conversations/current-outbox';
import { writerOutbox } from '../../../server/conversations/writer-outbox';
import { githubFollowupPrompt } from '../../../server/github/github-context';
import { deliveryEvidence } from '../../../server/scheduling/delivery-evidence';
import { deliveryProgress } from '../../../server/scheduling/delivery-progress';
import { deliveryTeamQueue } from '../../../server/scheduling/delivery-team-queue';
import { reconcileReadRetries } from '../../../server/scheduling/read-retries';
import { enqueueRequest } from '../../../server/scheduling/requests';
import type { Store } from '../../../server/store/store';
import { outboxAction } from '../../../src/conversations/outbox-action';
import { deliveryQuestion, outboxSummary } from '../../../src/conversations/outbox-summary';
import type { StageResult, TicketJob, WorkTime } from '../../../src/shared';
import { deliveryJobChanges, ticketUpdates } from '../../../src/work/TeamUpdates';
import { pmQueueItems } from '../../../src/work/pm-queue';
import { ticketProgress } from '../../../src/work/timeline/ticket-progress';
import { STOPPED, transientDraft, update } from '../delivery/attempts/retry-fixture';
import { BASE, cleanupFakes, fakeGitHub, HEAD, REPOSITORY } from '../delivery/support/fake-github';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

function views(store: Store, scheduled: Parameters<typeof deliveryTeamQueue>[1] = []) {
    const teamQueue = deliveryTeamQueue(store, scheduled);
    const outbox = writerOutbox(store, store.state, teamQueue);
    const snapshot = { ...store.state, teamQueue, outbox };
    const row = pmQueueItems(snapshot)[0], { job, progress } = teamQueue[0];
    const action = outbox.find(a => a.id === 'ticket-job:' + job.id)!;
    expect(action.delivery).toEqual(progress);
    const ticket = ticketProgress(snapshot, store.project.id, job.key, row);
    expect(ticket).toMatchObject(progress!);
    if (row) expect(row.phase).toBe(progress!.phase);
    return { progress, action, row, ticket, count: outboxSummary(snapshot).count, message: deliveryQuestion(snapshot, action) };
}

test('equally dated deliveries agree across the PM queue, ticket progress and Outbox', () => {
    const f = fakeGitHub(), { store, engine, root } = f;
    const current = f.candidate({ id: 'job-z', requestedAt: STOPPED, status: 'blocked', stage: 'validate',
        detail: 'QA needs a decision.', stop: { kind: 'authority', at: STOPPED } });
    const other: TicketJob = { ...current, id: 'job-a', stage: 'implement', detail: 'Implementation stopped.',
        stop: { kind: 'unclassified', at: STOPPED } };
    store.state.coordination!.jobs!.push(other);
    const teamQueue = deliveryTeamQueue(store, []);
    const outbox = writerOutbox(store, store.state, teamQueue);
    const snapshot = { ...store.state, project: store.project, teamQueue, outbox };
    const row = pmQueueItems(snapshot).find(item => item.key === current.key)!;
    const action = outbox.find(item => item.id === 'ticket-job:' + current.id)!;
    expect(row).toMatchObject({ id: 'delivery:' + current.id, phase: action.delivery?.phase });
    expect(ticketUpdates(snapshot).find(item => item.key === current.key)?.phase).toBe(row.phase);
    expect(action).toMatchObject({ status: 'open', delivery: { visit: teamQueue[0].progress!.visit } });
    expect(outbox.find(item => item.id === 'ticket-job:' + other.id)?.status).toBe('resolved');
    expect(ticketProgress(snapshot, store.project.id, current.key)).toEqual(action.delivery);
    expect(ticketProgress(snapshot, store.project.id, current.key, row)).toEqual({ ...action.delivery, cause: row.detail });

    const update = (jobs: TicketJob[]) => ticketUpdates({
        ...snapshot, coordination: { ...snapshot.coordination!, jobs },
    }).find(item => item.key === current.key);
    const currentUpdate = update([current]);
    expect(currentUpdate).toMatchObject({ status: 'blocked', summary: current.detail });
    expect(update([current, other])).toEqual(currentUpdate);
    expect(update([other, current])).toEqual(currentUpdate);
    expect(update([current, { ...other, status: 'completed' }])).toEqual(currentUpdate);
    const parked: TicketJob = { ...other, parked: { stage: other.stage, reason: 'Old upstream wait.', at: STOPPED, published: true },
        steps: [{ stage: other.stage, result: { resolution: { kind: 'provider-wait' } } as StageResult }] };
    expect(update([current, parked])).toEqual(currentUpdate);
    expect(update([{ ...current, requestedAt: '' }, other])?.summary).toBe(other.detail);

    const otherRow = { ...row, id: 'delivery:' + other.id, detail: other.detail };
    expect(ticketProgress(snapshot, store.project.id, current.key, otherRow)).toEqual({
        ...teamQueue[1].progress, cause: other.detail,
    });

    for (const [job, head, pr] of [[current, HEAD, 176], [other, BASE, 175]] as const)
        Object.assign(job, { head, pr, status: 'watching', stage: 'lead-pr', mergeApprovalRequired: true,
            reviewContext: { head }, steps: [{ stage: 'lead-pr', result: { outcome: 'passed', commit: head, findings: [] } }] });
    const approvals = () => {
        const teamQueue = deliveryTeamQueue(store, []);
        return { ...store.state, teamQueue, outbox: writerOutbox(store, store.state, teamQueue) };
    };
    engine.agents.readWriterOutbox = () => approvals().outbox;
    const chat = new Conversations(store, engine, root);
    const input = { id: crypto.randomUUID(), role: 'pm', ticket: current.key, actionId: 'merge-approval:' + other.id,
        body: 'Which head was reviewed?', recheck: false };
    other.requestedAt = '';
    expect(outboxSummary(approvals()).count).toBe(2);
    const saved = chat.enqueue(input);
    other.requestedAt = STOPPED;

    const ready = approvals();
    expect(ready.outbox.filter(item => item.status === 'open').map(item => item.id)).toEqual(['merge-approval:' + current.id]);
    expect(ready.outbox.find(item => item.id === 'merge-approval:' + other.id)?.status).toBe('resolved');
    expect(outboxSummary(ready).count).toBe(1);
    expect(pmQueueItems(ready).find(item => item.key === current.key)?.id).toBe('delivery:' + current.id);
    expect(ticketProgress(ready, store.project.id, current.key)).toEqual(ready.teamQueue[0].progress);

    expect(() => chat.enqueue({ ...input, id: crypto.randomUUID() })).toThrow('already resolved');
    expect(store.state.messages).toEqual([saved]);
    const currentInput = { ...input, id: crypto.randomUUID(), actionId: 'merge-approval:' + current.id };
    const question = chat.enqueue(currentInput);
    expect(question).toMatchObject({ actionId: currentInput.actionId, status: 'queued' });
    expect(chat.enqueue(input)).toBe(saved);
    expect(store.state.messages).toEqual([saved, question]);
    expect(store.state.coordination?.requests ?? []).toEqual([]);
    expect(f.state.calls).toEqual([]);

    other.key = 'GH-6';
    expect(outboxSummary(approvals()).count).toBe(2);
});

test('admitting the stopped card preserves the current question and bound recovery', () => {
    const { store, engine, candidate, root } = fakeGitHub();
    const job = candidate({ status: 'blocked', stage: 'validate', detail: 'QA needs a decision.',
        stop: { kind: 'authority', at: STOPPED } });
    store.state.workLog = [{ id: 'original-qa', requestId: job.id, ticket: job.key, role: 'qa',
        stage: 'github-validate', status: 'failed' } as WorkTime];
    const readOutbox = () => writerOutbox(store, store.state, deliveryTeamQueue(store, []));
    engine.agents.readWriterOutbox = readOutbox;
    const chat = new Conversations(store, engine, root);
    const { action } = views(store);
    const visit = action.delivery!.visit;
    const question = chat.enqueue({ id: crypto.randomUUID(), role: 'pm', ticket: job.key, actionId: action.id,
        body: 'What did QA find?', deliveryVisit: visit });
    const recovery = enqueueRequest(store, 'reconcile-validation', job.key, 'original-qa');
    recovery.status = 'blocked';
    job.stoppedCard = { id: 'new-card', stage: job.stage, repository: store.project.repository,
        reason: job.detail, stop: STOPPED, phase: 'pending' };
    const prompt = () => githubFollowupPrompt(store, 'pm', question, '', readOutbox);
    expect(views(store)).toMatchObject({ progress: { visit }, message: 'Question queued' });
    expect(question.deliveryVisit).toBe(visit);
    expect(prompt()).toContain(job.detail);
    expect(prompt()).not.toContain('earlier delivery stop');
    expect(deliveryEvidence(store)(job).request).toBe(recovery);

    const oldVisit = JSON.parse(visit);
    oldVisit[9] = job.stoppedCard.id;
    question.deliveryVisit = recovery.deliveryVisit!.visit = JSON.stringify(oldVisit);
    expect(views(store).message).toBe('Question queued');
    expect(prompt()).not.toContain('earlier delivery stop');
    expect(deliveryEvidence(store)(job).request).toBe(recovery);

    job.stop!.at = '2026-11-24T18:02:00Z';
    expect(views(store).progress!.visit).not.toBe(visit);
    expect(views(store).message).toBe('');
    expect(prompt()).toContain('earlier delivery stop');
    expect(deliveryEvidence(store)(job).request).toBeUndefined();
});

test('a question and its single answer cannot own delivery, bind another stop or clear a decision', async () => {
    const f = fakeGitHub(5, { onDisk: true }), { store, engine } = f;
    const job = f.candidate({ status: 'blocked', stage: 'validate', detail: 'Review the QA decision.', stop: { kind: 'authority', at: STOPPED } });
    const read = () => views(store);
    const chat = new Conversations(store, engine, f.root);
    engine.agents.readWriterOutbox = () => writerOutbox(store, store.state, deliveryTeamQueue(store, []));
    const followup = vi.spyOn(engine.agents, 'followup').mockResolvedValue({ handoffProject: '', pickupChange: null, reply: 'QA is waiting.',
        notifyRoles: [], question: '', goalChanges: [], slackRequests: [], notes: [], receipts: [] });
    const { action } = read();
    const input = { id: crypto.randomUUID(), ticket: job.key, actionId: action.id, role: 'pm', body: 'Which stage stopped?', deliveryVisit: action.delivery!.visit };
    expect(() => chat.enqueue({ ...input, deliveryVisit: undefined })).toThrow('Delivery changed');
    expect(store.state.messages).toEqual([]);
    const question = chat.enqueue(input);
    expect(chat.enqueue(input)).toBe(question);
    expect(read()).toMatchObject({ message: 'Question queued', count: 1, row: { group: 'stopped' } });
    await chat.pump();
    expect(followup).toHaveBeenCalledOnce();
    expect(read()).toMatchObject({ message: 'Reply received', count: 1, progress: { decision: true } });
    job.stop!.at = '2026-11-24T18:02:00Z';
    expect(read().message).toBe('');
    const total = store.state.messages.length;
    expect(() => chat.enqueue({ ...input, id: crypto.randomUUID(), deliveryVisit: undefined })).toThrow('Delivery changed');
    expect(() => chat.enqueue({ ...input, id: crypto.randomUUID() })).toThrow('Delivery changed');
    expect(store.state.messages).toHaveLength(total);
    expect(chat.enqueue(input)).toBe(question);
    job.stop!.at = STOPPED;
    job.head = BASE;
    expect(read().message).toBe('');
    expect(() => chat.enqueue({ ...input, id: crypto.randomUUID() })).toThrow('Delivery changed');
    store.save();
    expect(views(f.reopen().store)).toMatchObject({ message: '', count: 1, progress: { decision: true } });
    expect(f.state.calls).toEqual([]);
});

test('a bot redo episode distinguishes stops recorded at the same time', () => {
    const { store, engine, candidate, root } = fakeGitHub();
    const job = candidate({ status: 'blocked', stage: 'validate', stop: { kind: 'authority', at: STOPPED } });
    const read = () => views(store);
    const chat = new Conversations(store, engine, root);
    engine.agents.readWriterOutbox = () => writerOutbox(store, store.state, deliveryTeamQueue(store, []));
    const historicalVisit = read().progress!.visit;
    const redo = { job: job.id, head: HEAD, redoHead: BASE, cause: 'QA stopped' };
    job.stop = { kind: 'authority', at: STOPPED, botRedo: redo };
    expect(read().progress!.visit).toBe(historicalVisit);
    job.stop.botRedo = { ...redo, episode: 'first' };
    const { action } = read();
    const input = { id: crypto.randomUUID(), ticket: job.key, actionId: action.id, role: 'pm',
        body: 'What did QA find?', deliveryVisit: action.delivery!.visit };
    const question = chat.enqueue(input);
    question.status = 'answered';
    job.stop = { ...job.stop, botRedo: { ...redo, episode: 'first' } };
    expect(read()).toMatchObject({ progress: { visit: input.deliveryVisit }, message: 'Reply received' });
    job.stop.botRedo = { ...redo, episode: 'second' };
    expect(read().progress!.visit).not.toBe(input.deliveryVisit);
    expect(read().message).toBe('');
    expect(() => chat.enqueue({ ...input, id: crypto.randomUUID() })).toThrow('Delivery changed');
    expect(chat.enqueue(input)).toBe(question);
    expect(store.state.messages).toEqual([question]);
});

test('automatic recovery stays visible without decisions after restart, through a failed assignment and exhaustion', () => {
    const { f, job } = transientDraft(fakeGitHub(5, { onDisk: true }));
    f.store.state.paused = false;
    reconcileReadRetries(f.store, new Date());
    expect(job.retry!.nextAt).toBeTruthy();
    const before = views(f.store);
    expect(before).toMatchObject({ count: 0, row: { group: 'waiting' }, action: { status: 'watching' } });
    f.store.save();
    const { store } = f.reopen(), saved = store.state.coordination!.jobs![0];
    expect(views(store).progress).toEqual(before.progress);
    reconcileReadRetries(store, new Date(Date.parse(saved.retry!.nextAt) + 1000));
    expect(views(store).row.group).toBe('queued');
    const claim = store.claimWork({ projectId: store.project.id, kind: 'delivery', id: saved.id }, 'scheduler', saved.stage)!;
    saved.status = 'working';
    const run = { id: 'worker', ticket: saved.key, claimId: claim.id, lane: 'delivery', stage: 'github-draft',
        requestId: saved.id, role: 'developer', status: 'running', startedAt: claim.claimedAt, endedAt: '' } as WorkTime;
    store.state.workLog = [run];
    expect(views(store)).toMatchObject({ progress: { state: 'working' }, row: { group: 'active' }, count: 0 });
    run.status = 'completed';
    run.endedAt = claim.claimedAt;
    expect(views(store)).toMatchObject({ progress: { state: 'queued', owner: 'Office', next: 'Verify the recorded result.' }, row: { group: 'queued' } });
    run.status = 'failed';
    expect(views(store).progress).toMatchObject({ state: 'blocked', operation: 'The worker attempt failed.' });
    store.finishClaim(claim.id, 'interrupted');
    saved.status = 'blocked';
    saved.retry!.exhausted = true;
    expect(views(store)).toMatchObject({ progress: { state: 'blocked' }, row: { group: 'stopped' }, count: 0 });
    expect(f.state.calls).toEqual([]);
});

test('a verified board move cannot finish QA and only verified closeout can finish delivery', () => {
    const f = fakeGitHub();
    const job = f.candidate({ status: 'blocked', stage: 'validate', stop: { kind: 'unclassified', at: STOPPED }, detail: 'QA failed',
        boardUpdates: [update({ at: STOPPED, stage: 'validate' })] });
    f.store.emit('fixture-stop', job.detail, 'qa', job.key);
    expect(views(f.store)).toMatchObject({ count: 0, progress: { state: 'blocked', operation: expect.stringContaining('Board move verified') } });
    delete job.stop;
    job.stage = 'draft';
    job.status = 'queued';
    job.steps.push({ stage: 'validate', result: { outcome: 'passed', commit: HEAD, evidence: [{ commit: HEAD }] } as StageResult });
    expect(views(f.store).progress).toMatchObject({ state: 'queued', operation: 'The previous stage passed on this revision.' });
    job.status = 'completed';
    job.stage = 'closeout';
    job.mergeCommit = BASE;
    const savedDetail = job.detail = 'The issue and board closeout were verified.';
    const result = { outcome: 'passed', commit: HEAD, receipts: ['issue-comment', 'issue-close', 'board-status'].map(action => ({
        id: action, action, verified: true, uncertain: false,
    })) } as StageResult;
    job.steps.push({ stage: 'closeout', result });
    const verification = { phase: 'Stopped · completion unverified', next: 'Verify the final closeout evidence.' };
    const unverified = views(f.store);
    expect(unverified).toMatchObject({
        progress: { ...verification, state: 'blocked' },
        row: { ...verification, group: 'stopped', detail: '' },
        ticket: { ...verification, state: 'blocked' },
        action: { detail: '', nextAction: verification.next, status: 'watching' },
    });
    expect(unverified.ticket.cause).toBeUndefined();
    expect(job.detail).toBe(savedDetail);
    result.commit = BASE;
    expect(views(f.store)).toMatchObject({ progress: { state: 'passed', phase: 'Finished · closeout verified' },
        action: { status: 'resolved' }, count: 0 });
    expect(f.state.calls).toEqual([]);
});

test('a parent PR cannot hide an unowned validation failure', () => {
    const { store, candidate } = fakeGitHub();
    const job = candidate({ status: 'blocked', stage: 'validate', dependsOnPR: 42,
        detail: 'Validation found a regression.', stop: { kind: 'unclassified', at: STOPPED } });
    const scheduled = { work: { kind: 'delivery' as const, projectId: store.project.id, id: job.id }, stage: job.stage,
        eligibility: { state: 'blocked' as const, owner: '', reason: job.detail, nextCheckAt: null } };
    for (const progression of [[], [scheduled]])
        expect(views(store, progression)).toMatchObject({ progress: { state: 'blocked' }, row: { group: 'stopped' },
            action: { detail: job.detail } });
    const row = (progression: Parameters<typeof deliveryTeamQueue>[1] = []) =>
        ticketUpdates({ ...store.state, teamQueue: deliveryTeamQueue(store, progression) }).find(row => row.key === job.key);
    expect(row()).toMatchObject({ status: 'blocked', summary: job.detail, next: '' });
    job.status = 'queued';
    expect(views(store)).toMatchObject({ progress: { state: 'waiting' }, row: { group: 'waiting' } });
    expect(row()).toMatchObject({ status: 'waiting', next: 'Waiting for parent PR #42.' });
    expect(row([{ ...scheduled, eligibility: {
        state: 'waiting', owner: 'Sam', reason: 'Check the saved validation inputs.', nextCheckAt: null,
    } }])).toMatchObject({ status: 'waiting', next: 'Next: Sam · Check the saved validation inputs.' });
});

test('a prerequisite wait keeps its reservation and leaves the adoption answerable', () => {
    const f = fakeGitHub(), { store } = f;
    const url = 'https://github.com/' + REPOSITORY + '/pull/3';
    const job = f.candidate({ status: 'blocked', stage: 'validate', pr: 3, existingPR: true, prUrl: url,
        branch: 'renovate/office-major-example', detail: 'Previous delivery stop.', stop: { kind: 'unclassified', at: STOPPED } });
    store.state.coordination!.adoptions = [{ id: 'adoption', bot: 'pin-courier', majorBranch: job.branch, status: 'blocked',
        pr: 3, issue: 5, title: '', url, detail: 'Waiting for the original PR.', at: STOPPED }];
    const tickets = store.state.tickets;
    store.state.tickets = [];
    const before = structuredClone(store.state);
    const team = deliveryTeamQueue(store, [{ stage: job.stage, work: { kind: 'delivery', projectId: store.project.id, id: job.id },
        eligibility: { state: 'waiting', owner: 'Morgan', reason: 'Waiting for a prerequisite', cause: 'dependency', nextCheckAt: null } }]);
    const current = () => writerOutbox(store, store.state, team).filter(item => item.status !== 'resolved');
    const outbox = current(), action = outbox.find(item => item.id === 'ticket-job:' + job.id)!;
    expect(action).toMatchObject({ detail: expect.stringContaining('PR #3 holds the major upgrade slot'), status: 'watching' });
    expect(action.detail.match(/PR #3 holds the major upgrade slot/g)).toHaveLength(1);
    expect(action.detail).not.toContain('Previous delivery stop.');
    expect(outbox.filter(item => item.status === 'open')).toMatchObject([{ id: 'dependabot:3', ticket: '' }]);
    expect(outboxSummary({ ...store.state, outbox }).count).toBe(1);
    expect(store.state).toEqual(before);
    f.engine.agents.readWriterOutbox = current;
    const chat = new Conversations(store, f.engine, f.root);
    const reply = { id: crypto.randomUUID(), ticket: '', actionId: 'dependabot:3', body: 'What does the adoption need?' };
    const saved = chat.enqueue(reply);
    expect(chat.enqueue(reply)).toBe(saved);
    expect(store.state.messages).toEqual([saved]);
    expect(() => chat.enqueue({ ...reply, id: crypto.randomUUID(), actionId: action.id, deliveryVisit: action.delivery?.visit }))
        .toThrow('The Office is tracking');
    store.state.outbox = current();
    store.state.tickets = tickets;
    expect(current().find(item => item.id === 'dependabot:3')).toMatchObject({ status: 'open', ticket: job.key });
    expect(pmQueueItems({ ...store.state, teamQueue: team })[0].detail).not.toContain('PR #3 holds the major upgrade slot');
    const coalesced = views(store);
    expect(coalesced).toMatchObject({ count: 1, action: { status: 'open', adoptionDecision: true, delivery: { state: 'blocked' } } });
    expect(coalesced.action.delivery?.decision).toBeUndefined();
    store.state.outbox = currentOutbox(store);
    job.status = 'queued';
    const queued = views(store).action;
    expect(queued.detail).toContain('The Office is still working on this upgrade.');
    expect(queued.detail).not.toContain('The Office has not verified how this upgrade ended.');
    expect(queued.detail.match(/PR #3 holds the major upgrade slot/g)).toHaveLength(1);
    job.status = 'blocked';
    store.state.coordination!.adoptions![0].status = 'adopted';
    expect(views(store).count).toBe(0);
    expect(f.state.calls).toEqual([]);
});

test('only a current stop or scheduler decision makes queued delivery actionable', () => {
    const { store, candidate } = fakeGitHub();
    const job = candidate({ status: 'queued', stop: { kind: 'authority', at: STOPPED } });
    expect(views(store)).toMatchObject({ count: 0, progress: { state: 'queued' }, action: { status: 'watching' } });
    expect(views(store).progress?.decision).toBeUndefined();
    job.status = 'blocked';
    expect(views(store)).toMatchObject({ count: 1, progress: { decision: true }, action: { status: 'open' } });
    job.status = 'queued';
    const held = { stage: job.stage, work: { kind: 'delivery', projectId: store.project.id, id: job.id },
        eligibility: { state: 'blocked', cause: 'needs-decision', owner: 'You', reason: 'Confirm the hold.', nextCheckAt: null } } as const;
    const read = (entry: Parameters<typeof deliveryTeamQueue>[1][number]) => {
        const teamQueue = deliveryTeamQueue(store, [entry]);
        const outbox = writerOutbox(store, store.state, teamQueue);
        return { outbox, count: outboxSummary({ ...store.state, teamQueue, outbox }).count };
    };
    expect(read(held)).toMatchObject({ count: 1, outbox: [{ status: 'open', nextAction: 'Confirm the hold.', delivery: { decision: true } }] });
    delete job.stop;
    expect(store.state.outbox).toEqual([]);
    expect(read(held)).toMatchObject({
        count: 1, outbox: [{ id: 'ticket-job:' + job.id, status: 'open', nextAction: 'Confirm the hold.', delivery: { decision: true } }],
    });
    expect(read({ ...held, eligibility: { ...held.eligibility, state: 'runnable', cause: undefined } }))
        .toEqual({ outbox: [], count: 0 });
});

test('a published park offers its saved instruction or the current pickup lane across delivery views', () => {
    const { store, candidate } = fakeGitHub();
    const job = candidate({ status: 'blocked', stage: 'review', detail: 'Decision needed after failed checks.',
        parked: { stage: 'review', reason: 'The regression test failed.', at: STOPPED, published: true } });
    const check = (next: string) => {
        const { action, row, progress } = views(store);
        expect(outboxAction(store.state, action)).toEqual({ owner: 'You', recorded: next });
        expect(progress?.next).toBe(next);
        expect(row.next).toBe(next);
        expect(action.nextAction || '').toBe(next);
    };
    store.state.coordination!.pickup = { enabled: true, status: 'Ready' };
    check('Move the card back to Ready to resume review.');
    job.parked!.instruction = 'Review the failing checks and confirm how to proceed.';
    check(job.parked!.instruction);
    delete job.parked!.instruction;
    store.state.coordination!.pickup.enabled = false;
    check('');
});

test('a queued pause uses current eligibility even when the previous stop is still saved', () => {
    const f = fakeGitHub(), { store } = f;
    const job = f.candidate({ status: 'queued', stage: 'validate', detail: 'Previous worker interrupted.',
        stop: { kind: 'uncertain-effect', at: STOPPED } });
    const scheduled: Parameters<typeof views>[1] = [{ work: { projectId: store.project.id, kind: 'delivery', id: job.id },
        stage: job.stage, eligibility: { state: 'blocked', cause: 'paused', reason: 'Project is paused', owner: 'Morgan', nextCheckAt: null } }];
    const queued = views(store, scheduled);
    expect(queued).toMatchObject({ progress: { state: 'blocked', owner: 'Morgan', next: 'Project is paused' },
        action: { status: 'watching', nextAction: 'Project is paused' }, count: 0 });
    expect(queued.progress?.cause).toBeUndefined();
    expect(queued.row.detail).not.toContain('The Office couldn’t finish checking this change');
    job.status = 'blocked';
    const stopped = deliveryProgress(store, store.clock.now())(job);
    expect(stopped).toMatchObject({ owner: '', next: 'No one is assigned to check where the run stopped.' });
    expect(stopped.cause).toContain('The Office couldn’t finish checking this change');
});

test('the exact missing remote boundary retry owns the release-marker wait and queue', () => {
    const stop: NonNullable<TicketJob['stop']> = { kind: 'release-marker', at: STOPPED, releaseMarker: {
        reason: 'indeterminate', disposition: 'refusal', paths: [], inventoryPaths: [],
        diagnostic: `incomplete coverage: the remote boundary ${BASE} is not in this repository; nothing is fetched to decide`,
    } };
    const { f, job } = transientDraft(fakeGitHub(), { stop });
    const { store, engine } = f;
    store.state.paused = false;
    let now = new Date(STOPPED);
    store.clock = { ...store.clock, now: () => now };
    expect(views(store).progress).toMatchObject({ decision: true });
    reconcileReadRetries(store, now);
    expect(job.retry?.binding).toMatchObject({ stop: STOPPED, mode: 'draft' });
    expect(views(store)).toMatchObject({ progress: { state: 'waiting' }, action: { status: 'watching' }, count: 0 });
    const outbox = () => writerOutbox(store, store.state, deliveryTeamQueue(store, []));
    engine.agents.readWriterOutbox = outbox;
    const action = outbox().find(a => a.id === 'ticket-job:' + job.id)!;
    const chat = new Conversations(store, engine, f.root);
    expect(() => chat.enqueue({ id: crypto.randomUUID(), ticket: action.ticket, actionId: action.id,
        body: 'Can I retry?', deliveryVisit: action.delivery?.visit })).toThrow('The Office is tracking');
    const nextAt = job.retry!.nextAt;
    const before = { ...store.state, coordination: { ...store.state.coordination!, jobs: [{ ...job, status: 'working' as const }] } };
    const update = () => {
        const snapshot = { ...store.state, teamQueue: deliveryTeamQueue(store, []) };
        return { row: ticketUpdates(snapshot).find(row => row.key === job.key), toast: deliveryJobChanges(before, snapshot)[0] };
    };
    expect(update().row).toMatchObject({ status: 'retrying', next: expect.stringContaining('publication retry') });
    expect(update().toast).toMatchObject({ state: 'waiting', text: expect.stringContaining('publication retry') });
    expect(update().toast?.text).toContain('Waiting · automatic retry');
    expect(update().toast?.text).not.toContain('Stopped');
    job.retry!.binding!.stop = new Date(now.getTime() - 1000).toISOString();
    expect(views(store).progress).toMatchObject({ decision: true });
    expect(job.retry!.nextAt).toBe(nextAt);
    expect(update().row?.status).toBe('blocked');
    expect(update().row?.next).not.toContain('publication retry');
    expect(update().toast?.state).toBe('blocked');
    expect(update().toast?.text).not.toContain('publication retry');
    job.retry!.binding!.stop = STOPPED;
    now = new Date(Date.parse(job.retry!.nextAt) + 1000);
    reconcileReadRetries(store, now);
    expect(views(store)).toMatchObject({ progress: { state: 'queued' }, action: { status: 'watching' }, count: 0 });
    const paused = views(store, [{ work: { projectId: store.project.id, kind: 'delivery', id: job.id }, stage: job.stage,
        eligibility: { state: 'blocked', cause: 'paused', reason: 'Project is paused', owner: 'Morgan', nextCheckAt: null } }]);
    expect(paused).toMatchObject({ progress: { state: 'blocked', owner: 'Morgan', next: 'Project is paused' },
        action: { status: 'watching', nextAction: 'Project is paused' }, count: 0 });
    job.status = 'blocked';
    job.stop!.releaseMarker!.diagnostic = 'A different refusal';
    expect(views(store).progress).toMatchObject({ decision: true });
    expect(f.state.calls).toEqual([]);
});

test('CI links outlive their wait and an unreleased stopped card gates queued work', () => {
    const f = fakeGitHub(), { store } = f;
    const job = f.candidate({ stage: 'ci-recovery', status: 'watching', mergeCommit: HEAD, ciFollowupKey: 'GH-6' });
    const repaired: TicketJob = { ...job, id: 'repair', key: 'GH-6', stage: 'closeout', status: 'working' };
    store.state.coordination!.jobs!.push(repaired);
    const read = () => deliveryProgress(store, store.clock.now())(job);
    const update = () => ticketUpdates({ ...store.state, teamQueue: deliveryTeamQueue(store, []) }).find(row => row.key === job.key);
    expect(read().state).toBe('waiting');
    expect(update()).toMatchObject({ status: 'waiting', phase: 'Waiting for CI repair GH-6' });
    repaired.status = 'completed';
    job.stage = 'closeout';
    job.status = 'queued';
    expect(read().state).toBe('queued');
    expect(update()).toMatchObject({ status: 'queued', phase: 'Closing out merged work' });
    const rows = () => pmQueueItems({ ...store.state, teamQueue: deliveryTeamQueue(store, []) });
    expect(rows().find(row => row.key === job.key)).toMatchObject({ group: 'queued', blockedBy: [] });
    job.status = 'blocked';
    job.stop = { kind: 'unclassified', at: STOPPED };
    expect(read().state).toBe('blocked');
    expect(rows().find(row => row.key === job.key)).toMatchObject({ group: 'stopped', blockedBy: [] });
    job.status = 'queued';
    job.stoppedCard = { id: 'stop-card', phase: 'commented' } as NonNullable<typeof job.stoppedCard>;
    expect(read()).toMatchObject({ state: 'waiting', phase: 'Waiting · stopped issue card' });
    job.stoppedCard.phase = 'released';
    expect(read().state).toBe('queued');
    expect(job.ciFollowupKey).toBe('GH-6');
});
