import { expect, test, vi } from 'vitest';
import { randomUUID } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { acceptStageResult } from '../../../../server/delivery/pipeline/accept-stage-result';
import { attestedMetadataAdvisories } from '../../../../server/delivery/publication/attested-metadata-advisories';
import { currentAttestedRecheck } from '../../../../server/delivery/publication/attested-metadata-state';
import { ownDescription } from '../../../../server/delivery/publication/own-description';
import { readDescriptionHistory } from '../../../../server/delivery/publication/description-history';
import { refreshEligible } from '../../../../server/delivery/repairs/refresh-conflicted';
import type { StageResult } from '../../../../src/shared';
import { attestedMetadataFixture, NOTE } from '../../../fixtures/attested-metadata';
import { claimedDelivery } from '../../../fixtures/delivery-claim';
import { queueAttestedMetadataReview } from '../../../../server/delivery/recovery/attested-metadata-intent';
import { metadataAdmissionRefusal } from '../../../../server/delivery/publication/metadata-context';
import { releaseAttestedStoppedCard, verifyAttestedReviewCard } from '../../../../server/delivery/stopped-card/attested-card-readback';
import { evaluatePRMetadata } from '../../../../server/delivery/publication/metadata-admission';
import { deliveryInputSha256 } from '../../../../server/github/github-context';
import { editDescription } from '../support/fake-github';
import { harnessPrepare } from '../../../../server/delivery/publication/prepare-stage';
import { withAssignment } from '../../../../server/workers/assignment-context';
import { acceptMetadataReview, requireMetadataReview } from '../../../../server/delivery/publication/metadata-review';

test.each([false, true])('selected repair archives the prior write, then publishes once with interleaved edit=%s', async interleaved => {
    const f = await attestedMetadataFixture();
    const { store, job, selection } = f;
    expect(metadataAdmissionRefusal(store, job)).toContain('independent review');
    const approval = queueAttestedMetadataReview(store, job.key, job.head, selection);
    expect(queueAttestedMetadataReview(store, job.key, job.head, selection).id).toBe(approval.id);
    expect(() => queueAttestedMetadataReview(store, job.key, job.head, { ...selection, editId: 'other-edit' })).toThrow('different operator');
    expect(job.status).toBe('queued');
    await expect(requireMetadataReview(f.delivery, job)).rejects.toThrow('has not been published');
    expect(await releaseAttestedStoppedCard(f.delivery, job, () => {})).toBe(true);
    expect(job.stoppedCard?.phase).toBe('released');
    expect(store.getEffect(f.block.id)).toMatchObject({ status: 'rejected', dispatchedAt: f.block.dispatchedAt, receipt: null, notLandedAt: expect.any(String) });
    expect(f.state.mutations).toHaveLength(0);
    await verifyAttestedReviewCard(f.delivery, job);
    job.status = 'working';
    const result = f.lead(job.head);
    job.steps.push({ stage: 'lead-pr', result });
    const claim = store.claimWork({ projectId: store.project.id, kind: 'delivery', id: job.id }, 'metadata-lead', 'lead-pr')!;
    const decision = await withAssignment(claim, 'delivery', () => evaluatePRMetadata(f.delivery, job, result, deliveryInputSha256(store, job.key), structuredClone(f.pr)));
    expect(decision.route).toBe('takeover');
    expect(job.prMetadataRepairHistory).toEqual([f.prior]);
    expect(job.prMetadataRepairHistory?.[0]).toMatchObject({ phase: 'review' });
    expect(job.prMetadataRepairHistory?.[0].review).toBeUndefined();
    expect(store.getEffect(selection.priorEffect)).toEqual(f.priorEffect);
    expect(job.prMetadataRepair?.binding.attestation).toEqual({ id: approval.id, advisoryIds: ['applicability'] });
    expect(approval.consumedBy).toBe(job.prMetadataRepair?.id);
    expect(f.writes.patches).toBe(1);
    store.finishClaim(claim.id, 'completed');
    const updatedBody = `${f.selected.body}\nVerification for the exact new head ${job.head}.\n`;
    const verdict = { ...f.verdict, title: f.pr.title, body: updatedBody };
    job.status = 'working';
    const prep = store.claimWork({ projectId: store.project.id, kind: 'delivery', id: job.id }, 'body-publisher', 'prepare-pr')!;
    vi.spyOn(f.engine.agents, 'run').mockImplementation(async () => { f.nativeAssessment(verdict, { claim: prep }); return verdict as any; });
    const oldExecute = f.delivery.execute;
    f.delivery.execute = async (program, args, options) => {
        const patch = program === 'gh' && args.includes('PATCH');
        if (patch && interleaved) editDescription(f.pr, 'Intervening human words', new Date(store.clock.now().getTime() - 200).toISOString());
        const response = await oldExecute(program, args, options);
        if (patch) {
            const pr = f.pr as any, editedAt = store.clock.now().toISOString();
            Object.assign(pr.edits[0], { createdAt: editedAt, editedAt, editor: { login: 'JFusco', id: 'actor' } });
            pr.last_edited_at = editedAt;
        }
        return response;
    };
    const publish = () => withAssignment(prep, 'delivery', () => harnessPrepare(f.delivery, job, f.root, true));
    if (interleaved) {
        await expect(publish()).rejects.toThrow();
        expect(job.prMetadataRepair?.phase).toBe('publish');
        expect(approval.firstPostWriteHistory?.matched).toBe(false);
        expect(approval.postWriteRevision).toBeUndefined();
        await expect(publish()).rejects.toThrow();
        expect(f.writes.patches).toBe(2);
        expect(store.getEffect(selection.priorEffect)).toEqual(f.priorEffect);
        store.finishClaim(prep.id, 'completed');
        return;
    }
    const prepared = await publish();
    expect(job.prMetadataRepair?.phase).toBe('review');
    expect(f.writes.inputs.at(-1)).toEqual({ body: updatedBody });
    expect(approval.postWriteRevision?.lastEditId).toBeTruthy();
    job.steps.push({ stage: 'prepare-pr', result: prepared! });
    store.finishClaim(prep.id, 'completed');
    job.stage = 'lead-pr';
    const readiness = store.claimWork({ projectId: store.project.id, kind: 'delivery', id: job.id }, 'fresh-readiness', 'lead-pr')!;
    const beforeWorkers = new Set(store.state.workLog?.map(work => work.id));
    const final = f.step(job.head, [{ ...result.findings[0], status: 'verified' }, NOTE]);
    job.steps.push({ stage: 'lead-pr', result: final });
    f.nativeAssessment(final, { stage: 'github-lead-pr', claim: readiness });
    const oldEvidence = { ...final, evidence: final.evidence.map(item => ({ ...item, commit: f.oldHead })) };
    await expect(withAssignment(readiness, 'delivery', () => acceptMetadataReview(f.delivery, job, oldEvidence, beforeWorkers)))
        .rejects.toThrow('cite the exact head');
    await withAssignment(readiness, 'delivery', () => acceptMetadataReview(f.delivery, job, final, beforeWorkers));
    await withAssignment(readiness, 'delivery', () => requireMetadataReview(f.delivery, job));
    expect(job.prMetadataRepair?.phase).toBe('done');
    const conflicting = { ...f.pr, mergeable: false };
    const moved = { ...f.pr, mergeable: true, head: { ...f.pr.head, sha: 'e'.repeat(40) } };
    for (const current of [conflicting, moved]) {
        await expect(withAssignment(readiness, 'delivery', () => f.delivery.finishLeadReview(job, final, current)))
            .rejects.toThrow('The exact attested readiness head or mergeability changed before review finished');
        expect(job).toMatchObject({ head: selection.head, stage: 'lead-pr', status: 'working' });
        expect(currentAttestedRecheck(job)).toBe(approval);
        expect(f.state.mutations).toHaveLength(0);
    }
    const authorized = { ...job, status: 'watching' as const, mergeAuthorization: { head: job.head, at: store.clock.now().toISOString() } };
    expect(refreshEligible(store, { ...authorized, attestedMetadataRecheck: undefined }, conflicting)).toBe(true);
    expect(refreshEligible(store, authorized, conflicting)).toBe(false);
    expect(job.prMetadataRepairHistory).toEqual([f.prior]);
    expect(f.writes.patches).toBe(2);
    store.finishClaim(readiness.id, 'completed');

    const mergeCommit = 'f'.repeat(40);
    Object.assign(job, { stage: 'closeout', status: 'queued', mergeCommit });
    Object.assign(f.pr, { state: 'closed', merged_at: store.clock.now().toISOString(), merge_commit_sha: mergeCommit });
    f.state.runs.push({ name: 'Quality', head_sha: mergeCommit, event: 'push', head_branch: store.project.target, status: 'completed', conclusion: 'success' });
    f.state.localBranches.add(job.branch);
    f.state.remote[job.branch] = job.head;
    const markerComments = () => f.state.comments.filter(comment => comment.body.includes(`Office closeout ${job.id}`));
    const cardMutations = () => f.state.mutations.filter(mutation => mutation.target === 'project');
    const closeout = () => claimedDelivery(store, job, () => f.delivery.step(job), false);

    await closeout();
    expect(job).toMatchObject({ stage: 'closeout', status: 'watching', mergeCommit });
    expect(job.stop).toBeUndefined();
    expect(f.state.issue.state).toBe('closed');
    expect(markerComments()).toHaveLength(1);
    expect(f.state.cards[0].status).toBe('review');
    expect(cardMutations()).toHaveLength(0);
    const cleanup = structuredClone(job.candidateCleanup);
    expect(cleanup).toMatchObject({ status: 'done', detail: 'Removed the candidate worktree, local branch, remote branch.', at: expect.any(String) });
    expect(existsSync(job.worktree)).toBe(false);

    f.state.cards[0].status = 'done';
    await f.delivery.observe();
    expect(job).toMatchObject({ stage: 'closeout', status: 'queued', mergeCommit });
    await closeout();
    expect(job).toMatchObject({ stage: 'closeout', status: 'completed', mergeCommit });
    const saved = job.steps.at(-1)!;
    expect(saved).toMatchObject({ stage: 'closeout', result: { outcome: 'passed', commit: mergeCommit } });
    const evidence = JSON.parse(readFileSync(saved.result.evidence[0].path, 'utf8'));
    expect(evidence).toMatchObject({ mergeCommit, lane: 'Done' });
    expect(evidence.candidateCleanup).toEqual(cleanup);
    expect(job.candidateCleanup).toEqual(cleanup);
    expect(markerComments()).toHaveLength(1);
    expect(cardMutations()).toHaveLength(0);
});

test.each([1, 2])('attested Lead review blocks before dispatch when PR read %i reports a different head', async changedRead => {
    const f = await attestedMetadataFixture(), { store, job } = f;
    const approval = queueAttestedMetadataReview(store, job.key, job.head, f.selection);
    await releaseAttestedStoppedCard(f.delivery, job, () => {});
    const beforeWorkers = structuredClone(store.state.workLog);
    const run = vi.spyOn(f.engine.agents, 'run').mockRejectedValue(new Error('Unexpected Lead dispatch'));
    const read = vi.spyOn(f.delivery, 'verifyPR');
    if (changedRead === 2) read.mockResolvedValueOnce(f.pr);
    read.mockResolvedValueOnce({ ...f.pr, mergeable: true, head: { ...f.pr.head, sha: 'e'.repeat(40) } });

    await claimedDelivery(store, job, () => f.delivery.step(job), false);

    expect(read).toHaveBeenCalledTimes(changedRead);
    expect(job).toMatchObject({ head: f.selection.head, stage: 'lead-pr', status: 'blocked' });
    expect(job.detail).toContain('The exact operator-selected head changed or now conflicts with its target');
    expect(currentAttestedRecheck(job)).toBe(approval);
    expect(run).not.toHaveBeenCalled();
    expect(store.state.workLog).toEqual(beforeWorkers);
    expect(f.state.mutations).toHaveLength(0);
});

test.each(['human moved to Block', 'timeline page unavailable', 'provider change in the dispatch second', 'human reselected In review'])(
    'selected card read-back preserves the board when %s', async kind => {
        const f = await attestedMetadataFixture(), { store, job, selection } = f;
        queueAttestedMetadataReview(store, job.key, job.head, selection);
        if (kind === 'human moved to Block') f.state.cards[0].status = 'block';
        if (kind === 'timeline page unavailable') f.timeline.more = true;
        if (kind === 'provider change in the dispatch second') f.timeline.events.push({
            id: 'change', __typename: 'ProjectV2ItemStatusChangedEvent', project: { id: 'project' }, createdAt: f.block.dispatchedAt });
        if (kind === 'human reselected In review') {
            await releaseAttestedStoppedCard(f.delivery, job, () => {});
            f.state.cards[0].editedAt = store.clock.now().toISOString();
            await expect(verifyAttestedReviewCard(f.delivery, job)).rejects.toThrow('changed');
        } else {
            await expect(releaseAttestedStoppedCard(f.delivery, job, () => {})).rejects.toThrow();
            expect(job.stoppedCard?.phase).toBe('pending');
            expect(store.getEffect(f.block.id)?.status).toBe('uncertain');
        }
        expect(f.state.mutations).toHaveLength(0);
    },
);

test.each(['competing card claim', 'earlier card stop', 'omitted advisory', 'closed advisory'])(
    'operator selection refuses %s before saving or releasing anything', async condition => {
        const f = await attestedMetadataFixture(), { store, job, selection } = f;
        if (condition === 'competing card claim') {
            const request = { id: randomUUID(), key: job.key, action: 'reconcile-stopped-card' as const,
                head: job.stoppedCard!.id, status: 'queued' as const, lane: 'delivery' as const, requestedAt: store.clock.now().toISOString(), detail: '' };
            (store.state.coordination!.requests ??= []).push(request);
            store.claimWork({ projectId: store.project.id, kind: 'reconciliation', id: request.id }, 'card-claim', 'reconcile-stopped-card');
        }
        if (condition === 'earlier card stop') job.stoppedCard!.stop = JSON.stringify([job.stage, f.oldHead, job.stop!.at]);
        if (condition === 'omitted advisory') job.steps.at(-1)!.result.findings = [job.steps.at(-1)!.result.findings[0]];
        if (condition === 'closed advisory') {
            job.steps.at(-1)!.result.findings = [job.steps.at(-1)!.result.findings[0], { ...NOTE, status: 'verified' }];
        }
        if (condition === 'omitted advisory' || condition === 'closed advisory')
            expect(attestedMetadataAdvisories(store, job, f.prior, job.steps.length - 1)).toBeUndefined();
        expect(() => queueAttestedMetadataReview(store, job.key, job.head, selection)).toThrow();
        expect(job.status).toBe('blocked');
        expect(job.attestedMetadataRecheck).toBeUndefined();
        expect(store.getEffect(f.block.id)).toEqual(f.block);
    },
);

test('operator selection refuses matching historical Lead results that both omit the carried advisory', async () => {
    const f = await attestedMetadataFixture({ omitHistoricalLeadAdvisory: true }), { store, job, selection } = f;
    expect(() => queueAttestedMetadataReview(store, job.key, job.head, selection))
        .toThrow('The prior review and conflict writers did not retain the original advisories');
    expect(job.status).toBe('blocked');
    expect(job.attestedMetadataRecheck).toBeUndefined();
    expect(store.getEffect(f.block.id)).toEqual(f.block);
    expect(f.state.mutations).toHaveLength(0);
});

test.each(['preliminary pass', 'old-head evidence', 'advisory missing'] as const)(
    'the actual preliminary Lead entry point holds %s without queueing merge or publication', async scenario => {
        const f = await attestedMetadataFixture(), { store, job } = f;
        const selection = queueAttestedMetadataReview(store, job.key, job.head, f.selection);
        await releaseAttestedStoppedCard(f.delivery, job, () => {});
        job.status = 'working';
        const claim = store.claimWork({ projectId: store.project.id, kind: 'delivery', id: job.id }, 'selected-lead', 'lead-pr')!;
        const beforeWorkers = new Set(store.state.workLog?.map(work => work.id));
        const current = f.lead(job.head);
        const result: StageResult = scenario === 'preliminary pass' ? f.step(job.head, [NOTE]) :
            scenario === 'old-head evidence' ? { ...current, evidence: current.evidence.map(item => ({ ...item, commit: f.oldHead })) } :
            { ...current, findings: [current.findings[0]] };
        f.nativeAssessment(result, { stage: 'github-lead-pr', claim });
        await expect(withAssignment(claim, 'delivery', () => acceptStageResult.call(f.delivery, {
            job, result, root: f.root, project: store.project, issue: f.state.issue, role: 'lead', continuation: undefined, reviewStart: f.pr,
            inputSha256: deliveryInputSha256(store, job.key), beforeWorkers, technicalPhase: false,
            candidateAtStart: JSON.stringify({ id: job.id, stage: job.stage, head: job.head, branch: job.branch, worktree: job.worktree }),
        }))).rejects.toThrow();
        expect(job.steps.at(-1)?.result).toEqual(result);
        expect(job.stage).toBe('lead-pr');
        expect(selection.consumedBy).toBeUndefined();
        expect(f.writes.patches).toBe(1);
    },
);

test.each(['app writer', 'foreign editor', 'edit before dispatch'] as const)(
    'historical shared-login attestation refuses %s', async condition => {
        const f = await attestedMetadataFixture(), { store, job } = f;
        const historical = store.getEffect(f.selection.priorEffect)!;
        const native = f.pr as typeof f.pr & { edits: { editor: { login: string } }[] };
        if (condition === 'app writer') store.putEffect({ ...historical, writer: { ...historical.writer!, principal: 'app' } });
        if (condition === 'foreign editor') native.edits[0].editor.login = 'someone-else';
        if (condition === 'edit before dispatch') store.putEffect({ ...historical,
            dispatchedAt: new Date(Date.parse(f.selection.editedAt) + 2000).toISOString() });
        const read = await readDescriptionHistory(store, f.delivery.execute, job.pr);
        expect(ownDescription(store, job, read, undefined, f.selection.priorEffect).owned).toBe(false);
    },
);

test('historical shared-login attestation accepts an edit in the next provider second', async () => {
    const f = await attestedMetadataFixture(), { store, job, selection } = f;
    const dispatchedAt = '2026-12-04T20:00:16.581Z', editedAt = '2026-12-04T20:00:17Z';
    const native = f.pr as typeof f.pr & { edits: { createdAt: string; editedAt: string }[]; last_edited_at: string };
    Object.assign(native.edits[0], { createdAt: editedAt, editedAt });
    native.last_edited_at = editedAt;
    store.putEffect({ ...f.priorEffect, dispatchedAt });
    const read = await readDescriptionHistory(store, f.delivery.execute, job.pr);
    expect(read.revision).toMatchObject({ lastEditId: selection.editId, lastEditedAt: editedAt });
    expect(ownDescription(store, job, read, undefined, selection.priorEffect)).toMatchObject({
        owned: true, attribution: { head: f.oldHead, source: { effectId: selection.priorEffect }, contentSha256: selection.titleBodySha256 },
    });
});
