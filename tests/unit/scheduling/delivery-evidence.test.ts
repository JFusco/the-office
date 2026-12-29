import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { bindRetry } from '../../../server/delivery/attempts/retry-binding';
import { deliveryProgress } from '../../../server/scheduling/delivery-progress';
import { deliveryEvidence } from '../../../server/scheduling/delivery-evidence';
import { pmQueueItems } from '../../../src/work/pm-queue';
import { deliveryTeamQueue } from '../../../server/scheduling/delivery-team-queue';
import { sha } from '../../../server/store/readback-evidence';
import { enqueueRequest } from '../../../server/scheduling/requests';
import type { StageResult, TicketJob, WorkTime } from '../../../src/shared';
import { cleanupFakes, fakeGitHub, BASE, HEAD } from '../delivery/support/fake-github';
import { STOPPED, update } from '../delivery/attempts/retry-fixture';

afterEach(cleanupFakes);

test('one claim accepts one assignment for this project, stage, stop, head and request', () => {
    const f = fakeGitHub(), { store } = f;
    const job = f.candidate({ status: 'queued', stage: 'validate', stop: { kind: 'transient', at: STOPPED } });
    const work = { projectId: store.project.id, kind: 'delivery' as const, id: job.id };
    const claim = store.claimWork(work, 'scheduler', job.stage)!;
    expect(store.claimWork(work, 'other', job.stage)).toBeNull();
    const read = () => deliveryEvidence(store)(job);
    expect(read()).toMatchObject({ claimed: true, accepted: false });
    const run = { id: 'worker', ticket: job.key, claimId: claim.id, lane: 'delivery', stage: 'github-validate',
        requestId: job.id, role: 'qa', status: 'running', startedAt: claim.claimedAt, endedAt: '' } as WorkTime;
    store.state.workLog = [run];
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

test.each(['', undefined])('initial setup under the implement claim can start with base %s', base => {
    const { store, candidate } = fakeGitHub();
    const job = candidate({ status: 'working', stage: 'implement', head: '', candidateBase: base });
    const claim = store.claimWork({ projectId: store.project.id, kind: 'delivery', id: job.id }, 'scheduler', job.stage)!;
    job.candidateBase = BASE;
    expect(deliveryEvidence(store)(job)).toMatchObject({ claimed: true, accepted: false });
    expect(deliveryProgress(store, store.clock.now())(job).state).toBe('queued');
    store.state.workLog = [{ id: 'initial-writer', ticket: job.key, requestId: job.id, claimId: claim.id, lane: 'delivery',
        stage: 'github-implement', role: 'developer', status: 'running', startedAt: claim.claimedAt, endedAt: '' } as WorkTime];
    expect(deliveryEvidence(store)(job).accepted).toBe(true);
    expect(deliveryProgress(store, store.clock.now())(job).state).toBe('working');
});

test('an existing candidate base cannot change under an implement claim', () => {
    const { store, candidate } = fakeGitHub();
    const job = candidate({ status: 'working', stage: 'implement', head: '', candidateBase: BASE });
    store.claimWork({ projectId: store.project.id, kind: 'delivery', id: job.id }, 'scheduler', job.stage);
    job.candidateBase = HEAD;
    expect(deliveryEvidence(store)(job).claimed).toBeFalsy();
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
