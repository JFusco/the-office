import { expect, test, vi } from 'vitest';
import { attestedMetadataFixture, NOTE } from '../../../fixtures/attested-metadata';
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
    await withAssignment(readiness, 'delivery', () => acceptMetadataReview(f.delivery, job, final, beforeWorkers));
    await withAssignment(readiness, 'delivery', () => requireMetadataReview(f.delivery, job));
    expect(job.prMetadataRepair?.phase).toBe('done');
    expect(job.prMetadataRepairHistory).toEqual([f.prior]);
    expect(f.writes.patches).toBe(2);
    store.finishClaim(readiness.id, 'completed');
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
