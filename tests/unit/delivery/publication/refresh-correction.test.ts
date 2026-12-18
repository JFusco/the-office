import { test, expect } from 'vitest';
import { metadataFixture } from '../../../fixtures/pr-metadata';
import { claimedDelivery } from '../../../fixtures/delivery-claim';
import { HEAD } from '../support/fake-github';
import { digest } from '../../../../server/store/readback-evidence';
import { queueCorrectedMetadata, readCorrection } from '../../../../server/delivery/publication/corrected-metadata';
import { withAssignment } from '../../../../server/workers/assignment-context';
import { correctionPush } from '../../../../server/delivery/publication/correction-push';
import { acceptMetadataReview, requireMetadataReview } from '../../../../server/delivery/publication/metadata-review';
import { bindMetadata, metadataAdmissionRefusal, queueMetadataAssessment } from '../../../../server/delivery/publication/metadata-context';
import { publishCandidate } from '../../../../server/delivery/publication/publish-pr';
import { harnessPrepare } from '../../../../server/delivery/publication/prepare-stage';
import type { Finding, StageResult } from '../../../../src/shared';

const finding: Finding = { id: 'pr-metadata', status: 'open', summary: 'Stale description', expected: 'Current', actual: 'Old', attempts: 0 };

function stopped() {
    const f = metadataFixture(true, { head: '9'.repeat(40) });
    const { record, store, claim, pr, job, delivery } = f;
    store.finishClaim(claim.id, 'completed');
    const previous = job.head;
    const result: StageResult = { outcome: 'passed', prId: job.pr, branch: job.branch, worktree: job.worktree, commit: previous,
        summary: 'Checked', blocker: '', paidRuns: 0, previewUrl: '', qaRunDir: '', findings: [], evidence: [], receipts: [] };
    const update: StageResult = { ...result, commit: HEAD, findings: [{ ...finding }], evidence: [{ id: 'B3', kind: 'checks', summary: 'Passed', path: '', commit: HEAD,
        environment: 'fixture', observedAt: '', url: '' }] };
    pr.body = 'Operator correction. Closes #5';
    const input = { jobId: job.id, repairId: record.id, contentSha256: digest({ title: pr.title, body: pr.body }), scopeSha256: record.scopeSha256! };
    Object.assign(record, { phase: 'review', correction: { ...input }, publishedAfterStep: job.steps.length });
    job.steps.push({ stage: 'prepare-pr', result }, { stage: 'update-base', result: update });
    Object.assign(job, { stage: 'draft', status: 'blocked', repairReason: 'conflicts', head: HEAD });
    f.state.local.head = HEAD;
    f.state.remote[job.branch] = previous;
    const queue = () => queueCorrectedMetadata(delivery, job.key, job.head, input);
    const publish = () => claimedDelivery(store, job, () => publishCandidate(store, delivery.execute, delivery.jobs, job, f.root, delivery));
    const pushId = `harness:${job.id}:push:${HEAD}`;
    const pushes = () => f.state.calls.filter(call => call.startsWith('git push '));
    return { ...f, queue, previous, update, input, publish, pushId, pushes };
}

test.each(['paused', 'reviewed', 'other PR', 'missing checks', 'changed prior', 'parked', 'unsettled', 'blocking finding', 'proposal digest', 'before digest'])('refuses %s', kind => {
    const { store, job, record, update, input, queue } = stopped();
    if (kind === 'paused') store.state.paused = true;
    if (kind === 'reviewed') record.phase = 'done';
    if (kind === 'other PR') update.prId++;
    if (kind === 'missing checks') update.evidence = [];
    if (kind === 'changed prior') record.binding.head = HEAD;
    if (kind === 'parked') job.parked = {} as never;
    if (kind === 'unsettled') update.receipts.push({ id: 'unknown', action: 'unknown', target: '', detail: '', verified: false, uncertain: true });
    if (kind === 'blocking finding') update.findings.push({ ...finding, id: 'source-finding', advisory: false });
    if (kind === 'proposal digest') input.contentSha256 = record.assessment!.proposalSha256;
    if (kind === 'before digest') input.contentSha256 = record.binding.beforeSha256;
    expect(queue).toThrow();
    expect(job.status).toBe('blocked');
    expect(job.prMetadataRepair?.refresh).toBeUndefined();
});

test('the selected descendant carries metadata and advisory findings, publishes once without a PATCH and still requires independent review', async () => {
    const { store, job, delivery, queue, pr, previous, writes, update, publish, pushId, pushes } = stopped();
    update.findings.push({ ...finding, id: 'source-advisory', advisory: true });
    queue();
    expect(job.prMetadataRepair?.refresh?.previous.head).toBe(previous);
    expect(job.prMetadataRepair?.binding.head).toBe(HEAD);
    expect(queue).toThrow();
    expect(await publish()).toMatchObject({ pr: job.pr, pushed: true, created: false });
    expect(store.getEffect(pushId)).toMatchObject({ status: 'verified', receipt: { head: HEAD } });
    expect(pushes()).toEqual([`git push origin ${HEAD}:refs/heads/${job.branch}`]);
    expect(pr.head.sha).toBe(HEAD);
    expect(writes.patches).toBe(0);
    await claimedDelivery(store, job, () => readCorrection(delivery, job));
    job.stage = 'merge';
    await expect(requireMetadataReview(delivery, job)).rejects.toThrow(/independent/);
});

test.each([
    ['dispatching', true], ['uncertain', true], ['dispatching', false], ['uncertain', false],
] as const)('reads back a %s refresh push (landed: %s) without another write', async (status, landed) => {
    const { store, job, delivery, claim, queue, pr, state, previous, writes, publish, pushId, pushes } = stopped();
    queue();
    const at = store.clock.now().toISOString();
    store.putEffect({ id: pushId, work: claim.work, attemptId: job.id, operation: 'git-push', target: `${store.project.repository}:${job.branch}`,
        authorization: 'office-harness', payload: { head: HEAD, branch: job.branch }, expectedState: { key: `push:${HEAD}` },
        status, createdAt: at, dispatchedAt: at, verifiedAt: '', receipt: null, error: '', elapsedMs: null });
    if (landed) {
        state.remote[job.branch] = pr.head.sha = HEAD;
        expect(await publish()).toMatchObject({ pr: job.pr, pushed: false, created: false });
        expect(store.getEffect(pushId)).toMatchObject({ status: 'verified', dispatchedAt: at, receipt: { head: HEAD } });
        await claimedDelivery(store, job, () => readCorrection(delivery, job));
    } else {
        await expect(publish()).rejects.toThrow(/unverified after read-back; it will not be resent/);
        expect(store.getEffect(pushId)).toMatchObject({ status, dispatchedAt: at });
        expect(pr.head.sha).toBe(previous);
    }
    expect(pushes()).toHaveLength(0);
    expect(writes.patches).toBe(0);
});

test.each([['title', /content/], ['checkout', /dirty/]] as const)('rejects a changed %s during the prepared push preflight', async (kind, reason) => {
    const { store, delivery, pr, state, queue, publish, pushId, pushes, writes, previous } = stopped();
    queue();
    const execute = delivery.execute;
    let changed = false;
    delivery.execute = async (program, args, options) => {
        if (!changed && program === 'gh' && args[1] === 'graphql' && options?.input?.includes('closingIssuesReferences(first:100)') &&
            store.getEffect(pushId)?.status === 'prepared') {
            changed = true;
            if (kind === 'title') pr.title += ' changed';
            else state.local.dirty = true;
        }
        return execute(program, args, options);
    };
    await expect(publish()).rejects.toThrow(reason);
    expect(changed).toBe(true);
    expect(store.getEffect(pushId)).toMatchObject({ status: 'rejected', dispatchedAt: '' });
    expect(pr.head.sha).toBe(previous);
    expect(pushes()).toHaveLength(0);
    expect(writes.patches).toBe(0);
});

test('refuses a selection with changed scope before a push intent exists', async () => {
    const { store, input, queue, publish, pushId, pushes, writes } = stopped();
    input.scopeSha256 = digest('different scope');
    queue();
    await expect(publish()).rejects.toThrow(/scope changed/);
    expect(store.getEffect(pushId)).toBeUndefined();
    expect(pushes()).toHaveLength(0);
    expect(writes.patches).toBe(0);
});

test('refuses conflict correction under a claim for another stage', async () => {
    const { store, job, delivery, claim, queue, previous, pushId, pushes, writes } = stopped();
    queue();
    const other = store.claimWork(claim.work, 'fixture', 'prepare-pr')!;
    job.status = 'working';
    await withAssignment(other, 'delivery', () => expect(correctionPush(delivery, job, previous)).rejects.toThrow(/claim is not the exact original job/));
    store.finishClaim(other.id, 'completed');
    expect(store.getEffect(pushId)).toBeUndefined();
    expect(pushes()).toHaveLength(0);
    expect(writes.patches).toBe(0);
});

test('a settled refresh consumes both heads, including after a new admission archives it', async () => {
    const { store, job, delivery, claim, queue, publish, pr, previous, update, root, nativeAssessment } = stopped();
    queue();
    await publish();
    job.stage = 'prepare-pr';
    const prepared = await claimedDelivery(store, job, () => harnessPrepare(delivery, job, root, true));
    expect(prepared?.outcome).toBe('passed');
    job.steps.push({ stage: 'prepare-pr', result: prepared! });
    job.stage = 'lead-pr';
    const lead = store.claimWork(claim.work, 'fresh', 'lead-pr')!;
    job.status = 'working';
    const review: StageResult = { ...update, findings: [{ ...finding, status: 'verified' }] };
    const before = new Set(store.state.workLog!.map(w => w.id));
    nativeAssessment(review, { stage: 'github-lead-pr', claim: lead });
    job.steps.push({ stage: 'lead-pr', result: review });
    await withAssignment(lead, 'delivery', () => acceptMetadataReview(delivery, job, review, before));
    store.finishClaim(lead.id, 'completed');
    const refreshed = job.prMetadataRepair!;
    expect(refreshed.phase).toBe('done');
    for (const head of [previous, HEAD]) {
        job.head = head;
        expect(metadataAdmissionRefusal(store, job)).toBe('a metadata repair is already bound');
    }
    job.head = pr.head.sha = 'c'.repeat(40);
    expect(metadataAdmissionRefusal(store, job)).toBeUndefined();
    const next = bindMetadata(delivery, job, pr, ['pr-metadata'], 'lead-pr');
    queueMetadataAssessment(job, next, 'New fixture metadata assessment');
    expect(job.prMetadataRepairHistory).toEqual([refreshed]);
    for (const head of [previous, HEAD]) {
        job.head = head;
        expect(metadataAdmissionRefusal(store, job)).toBe('a metadata repair already ran for this head');
    }
});

async function consecutive() {
    const f = stopped();
    const { store, job, state, delivery, queue, publish, update, root } = f;
    queue();
    await publish();
    job.steps.push({ stage: 'draft', result: { ...update } });
    job.stage = 'prepare-pr';
    const prepared = await claimedDelivery(store, job, () => harnessPrepare(delivery, job, root, true));
    job.steps.push({ stage: 'prepare-pr', result: prepared! });
    const next = 'd'.repeat(40);
    const second = { ...update, commit: next, evidence: update.evidence.map(e => ({ ...e, commit: next })) };
    job.steps.push({ stage: 'update-base', result: second });
    job.head = state.local.head = next;
    job.stage = 'draft';
    job.status = 'blocked';
    return { ...f, next, second };
}

test('consecutive sibling merges require separate selections and preserve the original review findings', async () => {
    const { queue, job, next, second, publish, pushes, store, delivery, claim, root, nativeAssessment, previous, writes } = await consecutive();
    const prior = structuredClone(job.prMetadataRepair!.refresh);
    queue();
    expect(job.prMetadataRepair!.refreshHistory).toEqual([prior]);
    expect(job.prMetadataRepair!.refresh?.previous.head).toBe(HEAD);
    expect(queue).toThrow();
    await publish();
    expect(pushes()).toEqual([HEAD, next].map(head => `git push origin ${head}:refs/heads/${job.branch}`));
    expect(writes.patches).toBe(0);
    job.stage = 'prepare-pr';
    const prepared = await claimedDelivery(store, job, () => harnessPrepare(delivery, job, root, true));
    job.steps.push({ stage: 'prepare-pr', result: prepared! });
    job.stage = 'lead-pr';
    job.status = 'working';
    const lead = store.claimWork(claim.work, 'fresh', 'lead-pr')!;
    const before = new Set(store.state.workLog!.map(w => w.id));
    const review: StageResult = { ...second, findings: [{ ...finding, status: 'verified' }] };
    nativeAssessment(review, { stage: 'github-lead-pr', claim: lead });
    job.steps.push({ stage: 'lead-pr', result: review });
    await withAssignment(lead, 'delivery', () => acceptMetadataReview(delivery, job, review, before));
    store.finishClaim(lead.id, 'completed');
    expect(job.prMetadataRepair!.phase).toBe('done');
    for (const head of [previous, HEAD, next]) {
        job.head = head;
        expect(metadataAdmissionRefusal(store, job)).toBe('a metadata repair is already bound');
    }
});

test.each(['receipt', 'gap', 'binding', 'prior update', 'old head', 'draft'])('refuse another refresh with invalid %s', async kind => {
    const { job, previous, queue, store, pushId, pushes, second } = await consecutive();
    if (kind === 'receipt') store.putEffect({ ...store.getEffect(pushId)!, receipt: { head: previous } });
    if (kind === 'gap') job.steps.splice(-3, 1);
    if (kind === 'binding') job.prMetadataRepair!.refresh!.previousSha256 = 'changed';
    if (kind === 'prior update') job.steps.at(-4)!.result.summary = 'changed';
    if (kind === 'old head') {
        job.head = second.commit = previous;
        second.evidence[0].commit = previous;
    }
    if (kind === 'draft') job.steps.at(-3)!.result.outcome = 'failed';
    expect(queue).toThrow();
    expect(job.status).toBe('blocked');
    expect(pushes()).toHaveLength(1);
});
