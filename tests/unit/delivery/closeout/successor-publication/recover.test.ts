import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, onTestFinished, test, vi } from 'vitest';
import { PROJECT_POLICY_INPUTS } from '../../../../../server/office/projects';
import type { ProjectPolicyInput } from '../../../../../server/office/project-policy-config';
import { artifact } from '../../../../../server/store/readback-evidence';
import * as github from '../../../../../server/delivery/closeout/successor-publication/github-proof';
import * as npm from '../../../../../server/delivery/closeout/successor-publication/npm-proof';
import * as audit from '../../../../../server/delivery/repairs/reconcile-ci-diagnosis';
import { admitPublisherRecovery, recoverSuccessorPublication, verifiedSuccessorForCloseout } from '../../../../../server/delivery/closeout/successor-publication/recover';
import type { WorkTime } from '../../../../../src/shared';
import { ciFixture, newHead, oldHead } from '../../../../fixtures/ci-repair';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';

const request = { failedRun: 1, failedAttempt: 1, successorRun: 2, successorAttempt: 1, version: '1.2.3',
    auditWorker: '88e7cb89-bdc3-4fd7-aab0-6bd0bad444be' };
const source = 'd'.repeat(40), commit = 'e'.repeat(40), integrity = 'sha512-fixture';
const release = 'https://github.com/JFusco/brain/releases/tag/v1.2.3';

function fixture() {
    const f = ciFixture(), policies = PROJECT_POLICY_INPUTS as Map<string, ProjectPolicyInput>;
    const prior = policies.get(f.store.project.id);
    policies.set(f.store.project.id, { ...prior, handsOff: true, npmPublisher: 'push' });
    onTestFinished(() => {
        if (prior) policies.set(f.store.project.id, prior);
        else policies.delete(f.store.project.id);
    });
    Object.assign(f.job, { stage: 'ci-recovery', status: 'blocked', mergeCommit: newHead, ciRecoveryAttemptAt: '2026-12-15T01:00:00Z' });
    f.store.state.workLog = [{ id: request.auditWorker, requestId: f.job.id, stage: 'ci-recovery-original-readback',
        status: 'completed', executionStatus: 'completed' } as WorkTime];
    vi.spyOn(github, 'verifySuccessorRun').mockResolvedValue({
        id: request.successorRun, run_attempt: request.successorAttempt, head_sha: source,
        run_started_at: '2026-12-15T01:10:00Z', updated_at: '2026-12-15T01:12:00Z',
    } as Awaited<ReturnType<typeof github.verifySuccessorRun>>);
    vi.spyOn(github, 'verifySuccessorTag').mockResolvedValue({ name: 'brain', commit, release });
    const verifyNpm = vi.spyOn(npm, 'verifyNpmPublication').mockResolvedValue(integrity);
    const readback = vi.spyOn(audit, 'reconcileCIDiagnosis').mockImplementation(async () => {
        const path = resolve(f.artifactRoot, 'audit.json');
        writeFileSync(path, '{"status":"verified"}');
        f.job.ciRecoveryNoWriteProof = { readerWorkerId: request.auditWorker, originalWorkerId: 'original',
            evidencePath: path, sha256: artifact(f.store, path).sha256, attemptAt: f.job.ciRecoveryAttemptAt! };
        return true;
    });
    const queue = (head = oldHead) => admitPublisherRecovery(f.store, f.job, head, request);
    const recover = () => claimedDelivery(f.store, f.job, () => recoverSuccessorPublication(f.delivery, f.job));
    return { ...f, queue, recover, readback, verifyNpm };
}

test('moves the original delivery to closeout only after npm and the original audit are verified', async () => {
    const f = fixture();
    f.queue();
    expect(f.job).toMatchObject({ status: 'queued', stage: 'ci-recovery', mergeCommit: newHead });
    await f.recover();
    expect(f.job).toMatchObject({ status: 'queued', stage: 'closeout', mergeCommit: newHead,
        ciPublisherRecovery: { request, head: oldHead, proof: { integrity, source, release } } });
    expect(f.readback).toHaveBeenCalledOnce();
    await expect(verifiedSuccessorForCloseout(f.delivery, f.job)).resolves.toContain('brain@1.2.3');
    expect(f.readback).toHaveBeenLastCalledWith(f.delivery, f.job, undefined, undefined, 'closeout');
    expect(f.verifyNpm).toHaveBeenCalledTimes(2);
    f.verifyNpm.mockResolvedValueOnce('sha512-details-changed');
    await expect(verifiedSuccessorForCloseout(f.delivery, f.job)).rejects.toThrow('publication changed');
    f.readback.mockResolvedValueOnce(false);
    await expect(verifiedSuccessorForCloseout(f.delivery, f.job)).rejects.toThrow('diagnosis is no longer verified');
    expect(f.calls).toHaveLength(0);
});

test('refuses the wrong candidate and preserves a stopped job after an unverifiable audit', async () => {
    const f = fixture();
    expect(() => f.queue(newHead)).toThrow('exact reviewed head');
    expect(f.job.ciPublisherRecovery).toBeUndefined();
    f.queue();
    f.readback.mockResolvedValueOnce(false);
    await expect(f.recover()).rejects.toThrow('still needs no-write proof');
    expect(f.job.stage).toBe('ci-recovery');
    expect(f.job.ciPublisherRecovery?.proof).toBeUndefined();
    expect(f.calls).toHaveLength(0);
});
