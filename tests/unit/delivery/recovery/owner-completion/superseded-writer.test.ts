import { afterEach, expect, test } from 'vitest';
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { recordAdmission } from '../../../../../server/store/admission-journal';
import { scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import { cleanupFakes, HEAD } from '../../support/fake-github';
import { mergedIssue } from './merged-issue';
import type { HarnessRequest } from '../../../../../src/shared';

afterEach(cleanupFakes);
function superseded() {
    const setup = mergedIssue('superseded-writer'), { job, f, issue, pull, event } = setup;
    const { store } = f, worker = store.state.workLog![0];
    const claim = JSON.parse(String(store.db.prepare('SELECT body FROM work_claims WHERE id=?').get(worker.claimId!)!.body));
    const ended = claim.endedAt;
    const later = (ms: number) => new Date(Date.parse(ended) + ms).toISOString();
    worker.status = 'failed';
    worker.startedAt = claim.claimedAt;
    worker.endedAt = ended;
    job.stop!.at = ended;
    Object.assign(job, { branch: 'codex/5-work', worktree: '/retained', candidateBase: 'b'.repeat(40) });
    const result = { ...job.steps[0].result, branch: job.branch, worktree: job.worktree, commit: HEAD, outcome: 'failed' as const };
    job.steps = [{ stage: 'superseded-stage-result', result }];
    const dir = resolve(store.dataRoot, 'sessions', worker.id);
    mkdirSync(dir, { recursive: true });
    const raw = JSON.stringify({ session: worker.sessionId, provider: worker.provider, result });
    writeFileSync(resolve(dir, 'result.json'), raw);
    writeFileSync(resolve(dir, 'execution-completion.json'), JSON.stringify({ workerId: worker.id, session: worker.sessionId,
        provider: worker.provider, resultSha256: createHash('sha256').update(raw).digest('hex') }));
    job.stoppedCard = { id: 'episode', phase: 'pending', stage: job.stage, stop: stoppedAt(job), repository: store.project.repository, reason: 'stop' };
    const request: HarnessRequest = { id: 'queue-entry', lane: 'delivery', action: 'reconcile-stopped-card', status: 'queued',
        key: job.key, head: job.stoppedCard.id, detail: 'Pending', requestedAt: later(1000) };
    store.state.coordination!.requests = [request];
    recordAdmission(store.db, 'request', request.id, request.requestedAt);
    event.createdAt = issue.closedAt = pull.mergedAt = f.state.issue.closed_at = later(2000);
    return { ...setup, store, worker, request, dir };
}

test('withdraws only the bound queue entry with cancellation and never adopts the failed result or schedules cleanup', async () => {
    const { job, f, store, worker, request, inspect, apply, decide } = superseded();
    const prior = structuredClone(job), original = structuredClone(request), work = structuredClone(worker);
    await expect(decide(undefined)).rejects.toThrow('unpublished');
    const report = await inspect();
    expect(report.evidence?.writer).toMatchObject({ writer: worker.id, candidate: HEAD, request: request.id });
    expect(request).toEqual(original);
    await apply(report.confirmation);
    scheduleStoppedCards(store);
    expect(job.status).toBe('cancelled');
    expect(job.steps[0]).toEqual(prior.steps[0]);
    expect(job.candidateCleanup).toBeUndefined();
    expect(worker).toEqual(work);
    expect(request).toMatchObject({ status: 'completed', detail: expect.stringMatching(/Withdrawn/) });
    expect(f.state.mutations).toEqual([]);
    const saved = f.reopen().store.state.coordination!;
    expect(saved.requests).toEqual([request]);
    expect(saved.jobs![0].status).toBe('cancelled');
    expect(JSON.parse(saved.jobs![0].steps.at(-1)!.result.receipts[0].detail)).toMatchObject({ withdrawn: original, prior: JSON.parse(JSON.stringify(prior)) });
});

test.each([
    ['moved branch', 'retained candidate'], ['linked result', 'retained candidate'], ['ambiguous writer', 'unique incomplete'],
    ['active worker', 'unique incomplete'], ['tampered receipt', 'original completed'], ['changed result', 'original completed'],
    ['working request', 'original queued'], ['extra request', 'original queued'], ['claimed request', 'previously claimed'],
    ['routed card', 'unrouted'], ['changed episode', 'unrouted'], ['same commit', 'unrelated'], ['changed request', 'Inspect the current'],
    ['changed ownership', 'ownership is not clear'], ['missing admission', 'previously claimed'], ['new card effect', 'previously claimed'],
])('preserves superseded work on %s', async (change, reason) => {
    const { store, job, worker, f, request, dir, inspect, apply, pull, view } = superseded();
    const report = await inspect();
    if (change === 'moved branch') job.branch += '-new';
    if (change === 'linked result') job.steps[0].workerId = worker.id;
    if (change === 'ambiguous writer') store.state.workLog!.push({ ...worker, id: 'other' });
    if (change === 'active worker') worker.status = 'running';
    if (change === 'tampered receipt') writeFileSync(resolve(dir, 'execution-completion.json'), '{}');
    if (change === 'changed result') job.steps[0].result.summary = 'substituted';
    if (change === 'working request') request.status = 'working';
    if (change === 'extra request') store.state.coordination!.requests!.push({ ...request, id: 'another' });
    if (change === 'claimed request') store.claimWork({ projectId: store.project.id, kind: 'reconciliation', id: request.id }, 'owner', request.action);
    if (change === 'routed card') job.stoppedCard!.route = { project: 'p', field: 's', item: 'i', block: 'b', source: 'a' };
    if (change === 'changed episode') job.stoppedCard!.stop = 'different';
    if (change === 'same commit') pull.headRefOid = HEAD;
    if (change === 'changed request') request.detail += ' edited';
    if (change === 'changed ownership') view.complete = false;
    if (change === 'missing admission') store.db.prepare("DELETE FROM admissions WHERE kind='request' AND ref=?").run(request.id);
    if (change === 'new card effect') store.db.prepare('INSERT INTO effects VALUES(?,?,?,?)')
        .run('harness:' + job.id + ':stopped-card:episode:block', 'key', 'uncertain', '{}');
    await expect(apply(report.confirmation)).rejects.toThrow(reason);
    expect(job.status).toBe('blocked');
    expect(request.status).not.toBe('completed');
    expect(f.state.mutations).toEqual([]);
});
