import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { bindRetry } from '../../../server/delivery/attempts/retry-binding';
import { stoppedAt } from '../../../server/delivery/stopped-card/eligible';
import { deliveryProgress } from '../../../server/scheduling/delivery-progress';
import { deliveryEvidence } from '../../../server/scheduling/delivery-evidence';
import { pmQueueItems } from '../../../src/work/pm-queue';
import { deliveryTeamQueue } from '../../../server/scheduling/delivery-team-queue';
import { sha } from '../../../server/store/readback-evidence';
import { enqueueRequest } from '../../../server/scheduling/requests';
import type { HarnessRequest, StageResult, TicketJob, WorkTime } from '../../../src/shared';
import { cleanupFakes, fakeGitHub, BASE, HEAD } from '../delivery/support/fake-github';
import { STOPPED, update } from '../delivery/attempts/retry-fixture';

afterEach(cleanupFakes);

test('pending closeout cleanup uses the linked request and its own eligibility', () => {
    const { store, candidate } = fakeGitHub();
    const job = candidate({ stage: 'closeout', status: 'blocked', stop: { kind: 'unclassified', at: STOPPED }, mergeCommit: BASE });
    store.state.workLog = [{ id: 'original-closeout', requestId: job.id, ticket: job.key, stage: 'github-closeout',
        status: 'failed', role: 'pm' } as WorkTime];
    const parent = enqueueRequest(store, 'reconcile-closeout', job.key, 'original-closeout');
    expect(parent.deliveryVisit).toBeDefined();
    parent.status = 'completed';
    const child: HarnessRequest = { id: 'cleanup', action: 'cleanup-merged-candidate', key: job.key, head: parent.head,
        lane: 'delivery', status: 'queued', requestedAt: STOPPED, detail: '' };
    store.state.coordination!.requests!.push(child);
    const recovery = job.closeoutRecovery = { kind: 'core-passed', intentId: parent.id, cleanupRequestId: child.id,
        originalWorkId: parent.head, originalSessionId: 'saved-session', checkpointSha256: '', proofPath: '',
        proofSha256: '', status: 'cleanup-pending', operations: {}, at: STOPPED };
    const item = { work: { projectId: store.project.id, kind: 'reconciliation', id: child.id }, stage: child.action,
        eligibility: { state: 'waiting', owner: 'Office', reason: 'Waiting for startup inventory', nextCheckAt: null } } as const;
    const read = (...items: Parameters<typeof deliveryTeamQueue>[1]) => deliveryTeamQueue(store, items)[0].progress!;
    expect(read(item)).toMatchObject({ request: child.id, state: 'waiting', next: item.eligibility.reason });
    const runnable = { ...item, eligibility: { ...item.eligibility, state: 'runnable' as const } };
    expect(read(runnable)).toMatchObject({ request: child.id, state: 'queued', next: 'Await worker acceptance.' });
    expect(read(runnable)).not.toHaveProperty('workerId');
    expect(read(runnable)).not.toHaveProperty('operation');
    const evidence = () => deliveryEvidence(store)(job);
    expect(evidence()).toMatchObject({ request: child, claimed: false, accepted: false });

    child.status = 'interrupted';
    const resume = enqueueRequest(store, 'reconcile-closeout', job.key, parent.head);
    expect(resume.id).not.toBe(parent.id);
    const resumeWait = { ...item, work: { ...item.work, id: resume.id }, stage: resume.action,
        eligibility: { ...item.eligibility, reason: 'Waiting for inventory before recovery' } };
    expect(read(item, resumeWait)).toMatchObject({ request: resume.id, state: 'waiting', next: resumeWait.eligibility.reason });
    expect(read(item, { ...resumeWait, eligibility: runnable.eligibility })).toMatchObject({
        request: resume.id, state: 'queued', next: 'Await worker acceptance.',
    });
    expect(evidence()).toMatchObject({ request: resume, claimed: false, accepted: false });
    child.status = 'queued';
    expect(read(item, resumeWait)).toMatchObject({ request: child.id, state: 'waiting', next: item.eligibility.reason });
    expect(evidence()).toMatchObject({ request: child, claimed: false, accepted: false });
    store.state.coordination!.requests!.pop();

    recovery.cleanupRequestId = 'different-cleanup';
    expect(evidence().request).toBe(parent);
    recovery.cleanupRequestId = child.id;
    child.head = 'different-original';
    expect(evidence().request).toBe(parent);
    child.head = parent.head;
    job.head = BASE;
    expect(evidence().request).toBeUndefined();
    job.head = HEAD;
    job.stop!.at = '2026-11-24T18:02:00Z';
    expect(evidence().request).toBeUndefined();
});

test('a stop without a timestamp keeps the exact persisted running claim', () => {
    const { store, candidate } = fakeGitHub();
    const job = candidate({ stage: 'draft', status: 'working', stop: { kind: 'uncertain-effect', at: STOPPED } });
    Reflect.deleteProperty(job.stop!, 'at');
    const claim = store.claimWork({ projectId: store.project.id, kind: 'delivery', id: job.id }, 'scheduler', job.stage)!;
    expect(claim).not.toHaveProperty('deliveryStop');
    expect(store.activeClaims()).toStrictEqual([claim]);
});

test.each([undefined, 'redo-episode'])('one claim accepts one assignment and retains the stop episode %s', episode => {
    const f = fakeGitHub(), { store } = f;
    const job = f.candidate({ status: 'queued', stage: 'validate', stop: { kind: 'transient', at: STOPPED } });
    if (episode) job.stop!.botRedo = { job: job.id, head: HEAD, redoHead: BASE, cause: 'QA stopped', episode };
    const work = { projectId: store.project.id, kind: 'delivery' as const, id: job.id };
    const claim = store.claimWork(work, 'scheduler', job.stage)!;
    expect(store.claimWork(work, 'other', job.stage)).toBeNull();
    const read = () => deliveryEvidence(store)(job);
    expect(read()).toMatchObject({ claimed: true, accepted: false });
    const run = { id: 'worker', ticket: job.key, claimId: claim.id, lane: 'delivery', stage: 'github-validate',
        requestId: job.id, role: 'qa', status: 'running', startedAt: claim.claimedAt, endedAt: '' } as WorkTime;
    store.state.workLog = [run];
    if (job.stop!.botRedo) {
        job.stop!.botRedo.episode = 'later-episode';
        expect(read().claimed).toBe(false);
        job.stop!.botRedo.episode = episode;
    }
    job.status = 'working';
    delete job.stop; // startWorking clears this before worker dispatch.
    expect(read()).toMatchObject({ accepted: true, visit: claim.deliveryVisit });
    for (const patch of [{ claimId: 'different' }, { stage: 'github-review' }, { requestId: 'other' }, { ticket: 'GH-2' }]) {
        store.state.workLog = [{ ...run, ...patch }];
        expect(read().accepted).toBeFalsy();
    }
    store.state.workLog = [run];
    run.processId = 123;
    expect(read().operation).toBe('Operation started.');
    run.status = 'failed';
    expect(read()).toMatchObject({ accepted: false, operation: 'The worker attempt failed.' });
    run.status = 'running';
    job.head = BASE;
    expect(read().accepted).toBeFalsy();
    job.stop = { kind: 'transient', at: '2026-11-24T18:01:00Z' };
    store.finishClaim(claim.id, 'interrupted');
    expect(read().accepted).toBeFalsy();
    expect(f.state.calls).toEqual([]);
});

test('a saved request is about one stop, never a later failure, a completed refresh or a different revision', () => {
    const f = fakeGitHub(5, { onDisk: true }), { store } = f;
    const job = f.candidate({ status: 'blocked', stage: 'validate', stop: { kind: 'unclassified', at: STOPPED } });
    store.state.workLog = [{ id: 'original', requestId: job.id, ticket: job.key, stage: 'github-validate', status: 'failed' } as WorkTime];
    const request = enqueueRequest(store, 'reconcile-validation', job.key, 'original');
    expect(enqueueRequest(store, 'reconcile-validation', job.key, 'original')).toBe(request);
    expect(deliveryEvidence(store)(job).request).toBe(request);
    const id = request.id;
    request.id = 'different-request';
    expect(deliveryEvidence(store)(job).request).toBeUndefined();
    request.id = id;
    const claim = store.claimWork({ projectId: store.project.id, kind: 'reconciliation', id }, 'scheduler', request.action)!;
    request.status = 'working';
    store.state.workLog!.push({ id: 'reader', claimId: claim.id, requestId: job.id, ticket: job.key,
        startedAt: claim.claimedAt, stage: 'validation-readback', status: 'running', role: 'qa', lane: 'delivery' } as WorkTime);
    expect(deliveryEvidence(store)(job)).toMatchObject({ accepted: true, worker: { id: 'reader' } });
    store.state.workLog!.at(-1)!.status = 'failed';
    store.finishClaim(claim.id, 'completed');
    request.status = 'blocked';
    job.boardUpdates = [update({ stage: 'validate', at: STOPPED })];
    enqueueRequest(store, 'refresh').status = 'completed';
    store.save();
    const reopened = f.reopen().store;
    const saved = reopened.state.coordination!.jobs![0];
    const read = () => deliveryEvidence(reopened)(saved);
    expect(read()).toMatchObject({ request: { id: request.id }, operation: 'Recovery attempt blocked.' });
    saved.stop!.at = '2026-11-24T18:01:00Z';
    expect(read().request).toBeUndefined();
    expect(read().operation).toBe('');
    saved.stop!.at = STOPPED;
    saved.head = BASE;
    expect(read().request).toBeUndefined();
    expect(f.state.calls).toEqual([]);
});

test.each([
    { stage: 'implement', candidateBase: '', role: 'developer' },
    { stage: 'implement', candidateBase: undefined, role: 'developer' },
    { stage: 'prepare-pr', candidateBase: undefined, role: 'lead' },
] as const)('first revision is bound to its $stage claim (base $candidateBase)', ({ stage, candidateBase, role }) => {
    const { store, candidate } = fakeGitHub();
    const job = candidate({ status: 'working', stage, head: '', candidateBase, existingPR: stage === 'prepare-pr' });
    const claim = store.claimWork({ projectId: store.project.id, kind: 'delivery', id: job.id }, 'scheduler', job.stage)!;
    const revision = stage === 'implement' ? 'candidateBase' : 'head';
    job[revision] = BASE;
    store.save();
    expect(deliveryEvidence(store)(job)).toMatchObject({ claimed: true, accepted: false });
    expect(deliveryProgress(store, store.clock.now())(job).state).toBe('queued');
    job[revision] = HEAD;
    store.save();
    expect(deliveryEvidence(store)(job).claimed).toBe(false);
    job[revision] = BASE;
    store.beginWork({ id: 'initial-worker', ticket: job.key, requestId: job.id, claimId: claim.id, lane: 'delivery',
        stage: 'github-' + stage, role, status: 'running', startedAt: claim.claimedAt, endedAt: '' } as WorkTime);
    expect(store.activeClaims()).toEqual([claim]);
    expect(deliveryEvidence(store)(job).accepted).toBe(true);
    expect(deliveryProgress(store, store.clock.now())(job).state).toBe('working');
    job[revision] = HEAD;
    store.save();
    expect(deliveryEvidence(store)(job)).toMatchObject({ claimed: false, accepted: false });
});

test('an existing candidate base cannot change under an implement claim', () => {
    const { store, candidate } = fakeGitHub();
    const job = candidate({ status: 'working', stage: 'implement', head: '', candidateBase: BASE });
    store.claimWork({ projectId: store.project.id, kind: 'delivery', id: job.id }, 'scheduler', job.stage);
    job.candidateBase = HEAD;
    store.save();
    expect(deliveryEvidence(store)(job).claimed).toBeFalsy();
});

test.each([undefined, 'redo-episode'])('a completed review claim retains the historical board-provenance shape with episode %s', episode => {
    const { store, candidate } = fakeGitHub();
    const job = candidate({ stage: 'review', status: 'working', stop: { kind: 'unclassified', at: STOPPED } });
    if (episode) job.stop!.botRedo = { job: job.id, head: HEAD, redoHead: BASE, cause: 'Review stopped', episode };
    const claim = store.claimWork({ projectId: store.project.id, kind: 'delivery', id: job.id }, 'scheduler', job.stage)!;
    expect(store.activeClaims()[0].deliveryStopEpisode).toBe(episode);
    expect(store.activeClaims()).toMatchObject([{ deliveryVisit: expect.any(String), deliverySteps: expect.any(String), deliveryStop: STOPPED }]);
    expect(deliveryEvidence(store)(job).claimed).toBe(true);
    store.finishClaim(claim.id, 'completed');
    const { body } = store.db.prepare('SELECT body FROM work_claims WHERE id=?').get(claim.id) as { body: string };
    expect(JSON.parse(body)).toEqual({ id: claim.id, work: claim.work, owner: 'scheduler', stage: 'review',
        lane: 'delivery', status: 'completed', claimedAt: claim.claimedAt, endedAt: expect.any(String) });
});

test.each([
    ['prepare-pr', 'reconcile-preparation'], ['lead-pr', 'reconcile-review'],
    ['update-base', 'reconcile-base-update'], ['closeout', 'reconcile-closeout'],
] as const)('a saved-result request for %s belongs to one stop and revision', (stage, action) => {
    const { store, candidate } = fakeGitHub();
    const job = candidate({ stage, status: 'blocked', stop: { kind: 'unclassified', at: STOPPED } });
    const jobs = store.state.coordination!.jobs!;
    const sibling: TicketJob = { ...job, id: 'another-job', status: 'cancelled' };
    jobs.unshift(sibling);
    const request = enqueueRequest(store, action, job.key);
    const progress = () => deliveryProgress(store, store.clock.now())(job);
    if (stage === 'closeout') expect(request.deliveryVisit).toBeUndefined();
    jobs.shift();
    if (stage === 'closeout') {
        request.status = 'blocked';
        expect(progress().request).toBeUndefined();
    }
    const bound = enqueueRequest(store, action, job.key);
    expect(progress()).toMatchObject({ state: 'queued', request: bound.id });
    job.stop!.at = '2026-11-24T18:01:00Z';
    expect(progress()).toMatchObject({ state: 'blocked' });
    expect(progress().request).toBeUndefined();
    job.stop!.at = STOPPED;
    job.head = BASE;
    expect(progress().request).toBeUndefined();
    job.head = HEAD;
    jobs.push({ ...sibling, status: 'queued' });
    bound.status = 'blocked';
    expect(enqueueRequest(store, action, job.key).deliveryVisit).toBeUndefined();
    expect(progress().request).toBeUndefined();
});

test('an unrelated activation worker or historical base update cannot own the QA stop', () => {
    const { store, candidate } = fakeGitHub();
    const job = candidate({ stage: 'validate', status: 'blocked', stop: { kind: 'authority', at: STOPPED },
        boardUpdates: [update({ stage: 'update-base', head: HEAD })] });
    store.state.workLog = [{ id: 'current-qa', requestId: job.id, ticket: job.key, stage: 'github-validate',
        status: 'failed', role: 'qa' } as WorkTime];
    expect(enqueueRequest(store, 'reconcile-activation', job.key, 'current-qa').deliveryVisit).toBeUndefined();
    const baseUpdate = enqueueRequest(store, 'reconcile-base-update', job.key, HEAD);
    expect(baseUpdate.deliveryVisit).toBeUndefined();
    expect(deliveryProgress(store, store.clock.now())(job)).toMatchObject({ state: 'blocked', decision: true });
    job.stage = 'update-base';
    baseUpdate.status = 'blocked';
    expect(enqueueRequest(store, 'reconcile-base-update', job.key, HEAD).deliveryVisit).toBeDefined();
});

test('publisher approval and activation still match their own recorded recovery contexts', () => {
    const { store, candidate } = fakeGitHub();
    const job = candidate({ stage: 'lead-pr', status: 'blocked', stop: { kind: 'unclassified', at: STOPPED }, pr: 8 });
    const card = { id: 'publisher-stop', phase: 'commented', stage: 'lead-pr', stop: stoppedAt(job) } as NonNullable<TicketJob['stoppedCard']>;
    job.stoppedCard = card;
    const publisher = enqueueRequest(store, 'reconcile-base-update', job.key, HEAD);
    publisher.publisherBase = { selection: { approved: true, job: job.id, episode: card.id, pr: job.pr, target: BASE, testMerge: HEAD }, binding: 'saved-approval' };
    const read = () => deliveryEvidence(store)(job);
    expect(read().request).toBe(publisher);
    job.stop!.at = '2026-11-24T18:01:00Z';
    expect(read().request).toBeUndefined();

    job.stage = 'scope-repair';
    job.pr = 0;
    delete job.stoppedCard;
    job.implementationContinuation = { originalWorkId: 'original', originalHead: HEAD, noteIds: [], scopeSha256: 'scope',
        proofPath: 'proof', phase: 'activation', pendingFindingIds: [], repairFindingIds: [], round: 1, maxRounds: 3 };
    const activation = { id: 'failed-activation', requestId: job.id, ticket: job.key, stage: 'github-scope-repair',
        status: 'failed', role: 'developer' } as WorkTime;
    store.state.workLog = [activation];
    const request = enqueueRequest(store, 'reconcile-activation', job.key, activation.id);
    expect(read().request).toBe(request);
    job.implementationContinuation.phase = 'repair';
    expect(read().request).toBeUndefined();
});

test('discovery progress follows the latest original attempt and its own Lead reader', () => {
    const { store, candidate } = fakeGitHub();
    const job = candidate({ status: 'blocked', stage: 'implement', stop: { kind: 'unclassified', at: STOPPED } });
    const original = { id: 'old', requestId: job.id, ticket: job.key, stage: 'github-implement', status: 'completed' } as WorkTime;
    store.state.workLog = [original, { ...original, id: 'current' }];
    expect(enqueueRequest(store, 'resume-discovery', job.key, 'old').deliveryVisit).toBeUndefined();
    const request = enqueueRequest(store, 'resume-discovery', job.key, 'current');
    const progress = () => deliveryProgress(store, store.clock.now())(job);
    expect(progress().state).toBe('queued');
    const claim = store.claimWork({ projectId: store.project.id, kind: 'reconciliation', id: request.id }, 'scheduler', request.action)!;
    request.status = 'working';
    expect(progress().state).toBe('queued');
    const reader = { id: 'reader', claimId: claim.id, requestId: job.id, ticket: job.key, startedAt: claim.claimedAt,
        stage: 'discovery-readback', status: 'running', role: 'lead', lane: 'delivery' } as WorkTime;
    store.state.workLog.push(reader);
    expect(progress().state).toBe('working');
    reader.role = 'qa';
    expect(progress().state).toBe('queued');
    reader.role = 'lead';
    store.state.workLog.push({ ...original, id: 'newer' });
    expect(deliveryEvidence(store)(job).request).toBeUndefined();
});

test.each([
    ['review', 'plan-review', 'lead'],
    ['validate', 'github-major-checks', 'qa'],
    ['lead-pr', 'github-major-review', 'lead'],
] as const)('a %s claim accepts its %s assignment', (stage, workerStage, role) => {
    const { store, candidate } = fakeGitHub();
    const job = candidate({ status: 'working', stage, ...(stage === 'review' && {
        head: '', steps: [{ stage: 'plan', result: { outcome: 'reroute' } as StageResult }],
    }) });
    const claim = store.claimWork({ projectId: store.project.id, kind: 'delivery', id: job.id }, 'scheduler', stage)!;
    const worker = { id: 'worker', ticket: job.key, claimId: claim.id, requestId: job.id, stage: workerStage,
        role, status: 'running', lane: 'delivery', startedAt: claim.claimedAt, endedAt: '' } as WorkTime;
    store.state.workLog = [worker];
    const progress = () => deliveryProgress(store, store.clock.now())(job);
    expect(progress().state).toBe('working');
    worker.lane = 'operations';
    expect(progress().state).toBe('queued');
});

test('only the current QA stop and the selected read-back own its recovery', () => {
    const { store, candidate } = fakeGitHub();
    const job = candidate({ status: 'blocked', stage: 'validate', stop: { kind: 'unclassified', at: STOPPED },
        qaGateRefusal: { step: 0, inputSha256: 'input', at: STOPPED },
        steps: [{ stage: 'validate', workerId: 'current-qa', result: { outcome: 'passed', commit: HEAD } as StageResult }] });
    const original = { id: 'old-qa', requestId: job.id, ticket: job.key, stage: 'github-validate', status: 'failed' } as WorkTime;
    store.state.workLog = [original, { ...original, id: 'current-qa', status: 'completed' }];
    const older = enqueueRequest(store, 'reconcile-validation', job.key, 'old-qa');
    const current = enqueueRequest(store, 'reconcile-validation', job.key, 'current-qa');
    expect(older.deliveryVisit).toBeUndefined();
    expect(current.deliveryVisit).toBeDefined();
    current.qaCaseSelection = { head: HEAD, parent: BASE, caseId: 'case', resultSha256: 'result', reportSha256: 'report',
        control: { id: 'control', sha256: 'control' }, checks: [] };
    const claim = store.claimWork({ projectId: store.project.id, kind: 'reconciliation', id: current.id }, 'scheduler', current.action)!;
    current.status = 'working';
    job.qaCaseReadback = { original: current.head, request: current.id, claim: claim.id, packet: 'packet' };
    const worker = { id: 'reader', ticket: job.key, claimId: claim.id, requestId: job.id, stage: 'qa-case-attestation',
        role: 'qa', status: 'running', lane: 'delivery', startedAt: claim.claimedAt, endedAt: '' } as WorkTime;
    store.state.workLog.push(worker);
    const later = enqueueRequest(store, 'reconcile-review', job.key, 'current-qa');
    expect(later.deliveryVisit).toBeUndefined();
    // Even a saved binding must still match the original when the projection reads it.
    older.deliveryVisit = { ...current.deliveryVisit!, id: older.id, head: older.head };
    store.state.coordination!.requests!.push(store.state.coordination!.requests!.shift()!);
    const read = () => deliveryEvidence(store)(job);
    expect(read()).toMatchObject({ accepted: true, request: { id: current.id } });
    expect(deliveryProgress(store, store.clock.now())(job).state).toBe('working');
    job.qaCaseReadback.claim = 'wrong-claim';
    expect(read().accepted).toBeFalsy();
    job.qaCaseReadback.claim = claim.id;
    current.qaCaseSelection.head = BASE;
    expect(read().request).toBeUndefined();
    current.qaCaseSelection.head = HEAD;
    store.state.workLog.push({ ...original, id: 'new-qa' });
    expect(read().request).toBeUndefined();
});

test('only a current retry binding credits an older verified board move', () => {
    const { store, candidate } = fakeGitHub();
    const move = update({ status: 'uncertain' });
    const job = candidate({ stage: 'draft', status: 'blocked', stop: { at: STOPPED, kind: 'uncertain-effect' }, boardUpdates: [move] });
    const binding = bindRetry(job, 'board', 'Read the original board move', [move]);
    job.retry = { attempts: 1, nextAt: '', history: [], exhausted: false, binding };
    const read = () => deliveryEvidence(store)(job);
    expect(read().operation).toBe('');
    move.status = 'verified';
    expect(read().operation).toContain('Board move verified');
    expect(deliveryProgress(store, store.clock.now())(job).state).toBe('blocked');
    const original = binding.updates;
    binding.updates = [{ ...move, item: 'unrelated' }];
    expect(read().operation).toBe('');
    binding.updates = original;
    job.stop!.at = '2026-11-24T18:01:00Z';
    expect(read().operation).toBe('');
    job.stop!.at = STOPPED;
    binding.head = BASE;
    expect(read().operation).toBe('');
});

test('saving one result keeps the completed worker on its claim until release', () => {
    const { store, candidate } = fakeGitHub();
    const prior: TicketJob['steps'][number] = { stage: 'validate', workerId: 'qa', result: { commit: HEAD, outcome: 'passed' } as StageResult };
    const job = candidate({ stage: 'closeout', status: 'working', steps: [prior], mergeCommit: BASE });
    const claim = store.claimWork({ projectId: store.project.id, kind: 'delivery', id: job.id }, 'scheduler', job.stage)!;
    store.state.workLog = [{ id: 'closeout', claimId: claim.id, requestId: job.id, ticket: job.key, stage: 'github-closeout',
        role: 'pm', lane: 'delivery', status: 'completed', startedAt: claim.claimedAt, endedAt: claim.claimedAt } as WorkTime];
    const step = { stage: 'closeout', workerId: 'closeout', result: { outcome: 'passed', commit: BASE } as StageResult };
    job.steps.push(step);
    const read = () => deliveryEvidence(store)(job);
    const progress = () => deliveryProgress(store, store.clock.now())(job);
    expect(read()).toMatchObject({ claimed: true, accepted: false, worker: { id: 'closeout' } });
    expect(progress()).toMatchObject({ state: 'queued', owner: 'Office' });
    expect(pmQueueItems({ ...store.state, teamQueue: deliveryTeamQueue(store, []) })[0]).toMatchObject({ group: 'queued' });
    step.workerId = 'different-worker';
    expect(read().claimed).toBe(false);
    step.workerId = 'closeout';
    prior.result.commit = BASE;
    expect(read().claimed).toBe(false);
    prior.result.commit = HEAD;
    job.head = BASE;
    expect(read().claimed).toBe(false);
    job.head = HEAD;
    job.stop = { kind: 'unclassified', at: STOPPED };
    expect(read().claimed).toBe(false);
    delete job.stop;
    const worker = store.state.workLog[0];
    Object.assign(worker, { sessionId: 'original-closeout', provider: 'codex', executionStatus: 'completed' });
    const dir = resolve(store.dataRoot, 'sessions', worker.id);
    mkdirSync(dir, { recursive: true });
    const result = JSON.stringify({ session: worker.sessionId, result: step.result });
    writeFileSync(resolve(dir, 'result.json'), result);
    writeFileSync(resolve(dir, 'execution-completion.json'), JSON.stringify({
        session: worker.sessionId, workerId: worker.id, provider: worker.provider, resultSha256: sha(result),
    }));
    job.steps[job.steps.length - 1] = { stage: step.stage, result: step.result };
    expect(progress()).toMatchObject({ state: 'queued', owner: 'Office' });
    job.steps.at(-1)!.result = { ...step.result, summary: 'An unrelated result' };
    expect(read().claimed).toBe(false);
    store.finishClaim(claim.id, 'completed');
    expect(read().claimed).toBe(false);
    expect(progress().state).toBe('blocked');
});
