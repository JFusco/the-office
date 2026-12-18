import { expect, test, vi } from 'vitest';
import { metadataParkFixture } from '../../fixtures/metadata-park';
import { metadataFixture } from '../../fixtures/pr-metadata';
import { resumeParked } from '../../../server/delivery/parking/resume';
import { publishMetadata } from '../../../server/delivery/publication/publish-metadata';
import { learnPRCorrection, reviewedDescription } from '../../../server/knowledge/pr-correction';
import { digest } from '../../../server/store/readback-evidence';
import { result } from './knowledge-fixture';
import { finishVerifiedCloseout } from '../../../server/delivery/recovery/closeout/github-closeout';
import { acceptStageResult } from '../../../server/delivery/pipeline/accept-stage-result';
import { deliveryInputSha256 } from '../../../server/github/github-context';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { StageResult, TicketJob } from '../../../src/shared';

function reviewed(f: Pick<ReturnType<typeof metadataFixture>, 'store' | 'job' | 'pr' | 'nativeAssessment' | 'delivery' | 'issueUrl' | 'root' | 'state'>) {
    const { store, job, pr } = f;
    store.state.knowledge!.enabled = true;
    const review = result('lead-pr', { branch: job.branch, worktree: job.worktree, commit: job.head, prId: job.pr,
        evidence: [{ id: 'proof', kind: 'review', commit: job.head, path: '', url: '', summary: 'Reviewed', environment: 'fixture', observedAt: '' }],
        findings: [{ id: 'pr-metadata', summary: 'Updated verification', actual: 'Matches current tests', expected: 'Current', status: 'verified', attempts: 0 }] });
    const beforeWorkers = new Set(store.state.workLog?.map(w => w.id));
    const { worker, resultPath, resultSha256 } = f.nativeAssessment(review, { stage: 'github-lead-pr' });
    const proof = { workerId: worker.id, resultPath, claimId: worker.claimId!, resultSha256 };
    const step = job.steps.length;
    job.steps.push({ stage: 'lead-pr', result: review, ...(job.prMetadataRepair && { workerId: worker.id, nativeResultSha256: resultSha256 }) });
    job.reviewContext = { step, head: job.head, target: 'main', issueUpdatedAt: '', prUpdatedAt: '', baseSha: pr.base.sha,
        ...reviewedDescription(store, job, review, pr, beforeWorkers) };
    if (job.prMetadataRepair) Object.assign(job.prMetadataRepair, { phase: 'done', reviewedAfterStep: step,
        publishedAfterStep: job.prMetadataRepair.publishedAfterStep ?? step, review: proof });
    job.mergeCommit = 'e'.repeat(40);
    job.stage = 'closeout';
    const merged = { ...pr, merged_at: store.clock.now().toISOString(), merge_commit_sha: job.mergeCommit };
    const learn = () => learnPRCorrection(store, job, merged);
    const observations = () => store.state.knowledge!.pending.flatMap(p => p.opportunities ?? []).filter(o => o.stage === 'pr-correction');
    return { ...f, review, worker, beforeWorkers, merged, learn, observations };
}

async function pickup() {
    const f = metadataParkFixture(), { job, store } = f;
    await f.parkNow();
    const pickup = job.parked!.metadata!.route.pickup;
    resumeParked(store, [job], [{ key: job.key, summary: f.state.issue.title, url: f.issueUrl, assignee: 'JFusco',
        status: 'open', statusId: '', updated: f.state.issue.updated_at, type: 'GitHub issue', subtask: false, pickupStatus: pickup.name }],
    store.state.coordination!.pickup!, new Map([[store.project.id, store]]), store.clock.now());
    expect(job.parked).toBeUndefined();
    f.pr.title = 'docs: verified scope';
    const later = structuredClone(job.steps[job.releasedParks![0].metadata!.step]);
    later.result.findings.find(f => f.id === 'pr-metadata')!.actual = 'Unrelated refusal';
    job.steps.push(later);
    return reviewed(f);
}

test('a changed description after pickup teaches Harper once without guessing who edited it', async () => {
    const f = await pickup();
    expect(f.job.steps[f.job.reviewContext!.step].workerId).toBeUndefined();
    expect(f.job.reviewContext!.metadataWorkerId).toBe(f.worker.id);
    f.learn(); f.learn();
    expect(f.observations()).toHaveLength(1);
    const evidence = JSON.parse(f.observations()[0].evidence[0].detail);
    expect(evidence.proof.route).toContain('editor unknown');
    expect(evidence.proof.before).not.toBe(evidence.proof.after);
    expect(evidence.symptom).toBe('[skip release]');
    expect(evidence.review).toBe('Matches current tests');
});

function recordMetadataFinding(job: TicketJob, outcome: StageResult['outcome'] = 'blocked') {
    job.steps.push({ stage: 'lead-pr', result: result('lead-pr', { outcome, commit: job.head, prId: job.pr,
        findings: [{ id: 'pr-metadata', summary: 'Wrong count', actual: 'Earlier test count', expected: 'Final count', status: 'open', attempts: 0 }] }) });
}

test.each(['blocked', 'failed', 'passed', 'missing'] as const)('explicit selection and a verified Office publication with %s review history', async history => {
    const f = metadataFixture();
    if (history !== 'missing') recordMetadataFinding(f.job, history);
    const corrected = { ...f.selected, body: f.selected.body + 'Verified locally.' };
    Object.assign(f.pr, corrected);
    f.record.correction = { jobId: f.job.id, repairId: f.record.id, contentSha256: digest(corrected), scopeSha256: f.record.scopeSha256! };
    const selected = reviewed(f);
    selected.learn();
    const other = metadataFixture();
    if (history !== 'missing') recordMetadataFinding(other.job, history);
    await other.run(() => publishMetadata(other.delivery, other.job));
    const published = reviewed(other);
    published.learn();
    const count = history === 'blocked' || history === 'failed' ? 1 : 0;
    expect(selected.observations()).toHaveLength(count);
    expect(published.observations()).toHaveLength(count);
    if (count) {
        expect(selected.observations()[0].summary).toContain('operator-selected');
        expect(published.observations()[0].summary).toContain('Office publication');
        for (const completion of [selected, published])
            expect(JSON.parse(completion.observations()[0].evidence[0].detail).symptom).toBe('Earlier test count');
    }
    expect(other.writes.patches).toBe(1);
});

test.each(['head', 'drift', 'merge', 'historical', 'open', 'unchanged', 'prior', 'missing worker', 'conflicting worker'] as const)('incomplete proof stays silent for %s', async change => {
    const f = await pickup();
    if (change === 'head') f.merged.head.sha = 'c'.repeat(40);
    if (change === 'drift') f.merged.body += ' changed';
    if (change === 'merge') f.merged.merge_commit_sha = '';
    if (change === 'historical') delete f.job.reviewContext!.metadataSha256;
    if (change === 'open') f.review.findings[0].status = 'open';
    if (change === 'unchanged') f.job.releasedParks![0].metadata!.pr.contentSha256 = f.job.reviewContext!.metadataSha256!;
    if (change === 'prior') f.job.releasedParks![0].metadata!.resultSha256 = '0'.repeat(64);
    if (change === 'missing worker') delete f.job.reviewContext!.metadataWorkerId;
    if (change === 'conflicting worker') f.job.steps[f.job.reviewContext!.step].workerId = 'another';
    f.learn();
    expect(f.observations()).toHaveLength(0);
});

test.each([0, 2])('a passing review with %s new matching workers earns no correction credit', async count => {
    const f = await pickup();
    if (count === 2) f.nativeAssessment(f.review, { stage: 'github-lead-pr' });
    const before = count === 0 ? new Set(f.store.state.workLog?.map(w => w.id)) : f.beforeWorkers;
    const description = reviewedDescription(f.store, f.job, f.review, f.pr, before);
    expect(description).toBeUndefined();
    delete f.job.reviewContext!.metadataSha256;
    delete f.job.reviewContext!.metadataWorkerId;
    Object.assign(f.job.reviewContext!, description);
    f.learn();
    expect(f.observations()).toHaveLength(0);
});

async function verifiedCloseout(f: ReturnType<typeof reviewed>, path: 'ordinary' | 'recovered') {
    const { delivery, store, job, merged, observations, issueUrl, root, state: { issue } } = f;
    const number = issue.number, target = issueUrl + '#issuecomment-12';
    const report = resolve(root, 'verified-closeout.json');
    writeFileSync(report, '{}');
    const closed = result('closeout', { commit: job.mergeCommit, prId: job.pr, branch: job.branch, worktree: job.worktree,
        receipts: ['issue-close', 'board-status', 'issue-comment'].map(id => ({ id, action: id, verified: true, uncertain: false, target, evidence: 'Read back' })) as never,
        evidence: [{ id: 'current', kind: 'provider', commit: job.mergeCommit!, path: report, summary: 'Read back', url: '', observedAt: '', environment: 'fixture' }] });
    vi.spyOn(delivery, 'verifyPR').mockResolvedValue(merged);
    vi.spyOn(delivery.engine.github, 'board').mockResolvedValue({ items: [{ number, repository: store.project.repository, status: 'Done' }] } as never);
    vi.spyOn(delivery, 'api').mockImplementation(async url => url.startsWith('actions/') ? {
        total_count: 1, workflow_runs: [{ head_sha: job.mergeCommit, event: 'push', head_branch: store.project.target, status: 'completed', conclusion: 'success' }],
    } : url.startsWith('issues/comments/') ? { html_url: target, body: 'Verified' } : { number, state: 'closed', html_url: issueUrl });
    if (path === 'ordinary') {
        await acceptStageResult.call(delivery, { job, result: closed, root, project: store.project, role: 'pm', issue,
            continuation: undefined, reviewStart: undefined, beforeWorkers: new Set<string>(), inputSha256: deliveryInputSha256(store, job.key),
            candidateAtStart: JSON.stringify({ id: job.id, stage: job.stage, head: job.head, branch: job.branch, worktree: job.worktree }), technicalPhase: false });
    } else {
        await finishVerifiedCloseout.call(delivery, job, closed);
        await finishVerifiedCloseout.call(delivery, job, closed);
    }
    expect(job.status).toBe('completed');
    expect(observations()).toHaveLength(1);
}

test.each(['ordinary', 'recovered'] as const)('the %s closeout records one correction after verified read-back', async path => {
    await verifiedCloseout(await pickup(), path);
});

test.each(['match', 'different worker', 'conflicting saved worker', 'missing worker', 'different result', 'missing', 'changed content'])('reconciled review attribution requires the same saved inputs: %s', async change => {
    const f = await pickup(), { job, delivery, review, merged, store } = f;
    const time = new Date(store.clock.now().getTime() - 1000).toISOString();
    job.stage = 'lead-pr'; job.status = 'interrupted';
    if (change === 'different worker') job.reviewContext!.metadataWorkerId = 'another';
    if (change === 'conflicting saved worker') job.steps[job.reviewContext!.step].workerId = 'another';
    if (change === 'missing worker') delete job.reviewContext!.metadataWorkerId;
    if (change === 'different result') review.summary = 'Other verdict';
    if (change === 'missing') delete job.reviewContext!.metadataSha256;
    vi.spyOn(delivery, 'verifyPR').mockResolvedValue({ ...merged, state: 'open', merged_at: null, updated_at: time, body: change === 'changed content' ? 'Changed' : merged.body });
    vi.spyOn(delivery, 'api').mockResolvedValue({ updated_at: time });
    vi.spyOn(delivery, 'finishLeadReview').mockResolvedValue(undefined);
    await delivery.reconcileReview(job.key);
    expect(job.reviewContext!.metadataWorkerId).toBe(change === 'match' ? f.worker.id : undefined);
    job.stage = 'closeout';
    f.learn();
    expect(f.observations()).toHaveLength(change === 'match' ? 1 : 0);
});

test('a matching completed metadata review retains its repair step through reconciliation and verified closeout', async () => {
    const repair = metadataFixture();
    recordMetadataFinding(repair.job);
    await repair.run(() => publishMetadata(repair.delivery, repair.job));
    repair.store.finishClaim(repair.claim.id, 'completed');
    const f = reviewed(repair), { job, delivery, merged, store, review } = f;
    const step = job.reviewContext!.step, saved = job.steps[step], count = job.steps.length;
    const time = new Date(store.clock.now().getTime() - 1000).toISOString();
    job.stage = 'lead-pr'; job.status = 'interrupted';
    vi.spyOn(delivery, 'verifyPR').mockResolvedValue({ ...merged, state: 'open', merged_at: null, updated_at: time });
    vi.spyOn(delivery, 'api').mockResolvedValue({ updated_at: time });
    await delivery.reconcileReview(job.key);
    expect(job.steps).toHaveLength(count);
    expect(job.steps[step]).toBe(saved);
    expect(job.reviewContext).toMatchObject({ step, metadataWorkerId: f.worker.id });
    expect(repair.record.reviewedAfterStep).toBe(step);
    expect(review.evidence).toHaveLength(2);
    job.stage = 'closeout';
    await verifiedCloseout(f, 'recovered');
    expect(f.observations()[0].summary).toContain('Office publication');
});

test('a refreshed operator correction retains the original blocked symptom across a base update', () => {
    const f = metadataFixture(), { record, job, pr } = f;
    const previous = record.binding, previousSha256 = record.bindingSha256;
    recordMetadataFinding(job);
    const selection = { jobId: job.id, repairId: record.id, contentSha256: digest({ ...f.selected, body: 'Earlier correction' }), scopeSha256: record.scopeSha256! };
    record.refresh = { previous, previousSha256, selection, updateSha256: digest('update') };
    job.head = pr.head.sha = 'f'.repeat(40);
    record.binding = { ...previous, head: job.head };
    record.bindingSha256 = digest(record.binding);
    pr.body = 'Final checked count';
    record.correction = { ...selection, contentSha256: digest({ title: pr.title, body: pr.body }) };
    const completed = reviewed(f);
    completed.learn();
    expect(JSON.parse(completed.observations()[0].evidence[0].detail).symptom).toBe('Earlier test count');
});
