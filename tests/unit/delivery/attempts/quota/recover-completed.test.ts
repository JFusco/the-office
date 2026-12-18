import { afterEach, expect, test, vi } from 'vitest';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { stoppedQuotaWriterFixture, quotaFixtureEffect, quotaBaseSalvage } from '../../../workers/quota/writer-evidence-fixture';
import { cleanupFakes } from '../../support/fake-github';
import { withAssignment } from '../../../../../server/workers/assignment-context';
import { enqueueRequest, executeRequest } from '../../../../../server/scheduling/requests';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import { verifyReviewBytes } from '../../../../../server/delivery/pipeline/technical-review/artifacts';
import { digest } from '../../../../../server/store/readback-evidence';
import { ResultSchema } from '../../../../../server/workers/stage-result-schema';
import type { Coordinator } from '../../../../../server/scheduling/coordination';
import { recoverCompletedQuota } from '../../../../../server/delivery/attempts/quota/recover-completed';

afterEach(() => { cleanupFakes(); vi.unstubAllEnvs(); vi.restoreAllMocks(); });

async function stopped(scenario: 'base' | 'recover' = 'recover', partialReviewInput = false) {
    const f = await stoppedQuotaWriterFixture(scenario, partialReviewInput);
    return { ...f, run: () => withAssignment(f.claim, 'delivery', () => recoverCompletedQuota(f.delivery, f.request)) };
}

test.each(['recover', 'base'] as const)('recover %s with native proof and no writer replay', async stage => {
    const f = await stopped(stage);
    expect(await f.run()).toBe(true);
    expect(f.worker.quotaSettingsSha256).toBe(f.sha);
    expect(f.worker.observedModel).toBe(f.worker.requestedModel);
    expect(f.worker.observedEffort).toBe(f.worker.requestedEffort);
    expect(f.job.steps.at(-1)).toMatchObject({ workerId: f.worker.id, quotaWriter: true, result: f.result });
    if (stage === 'base') {
        expect(f.job).toMatchObject({ status: 'blocked', head: f.binding.head, stage: 'update-base' });
        expect(f.result.evidence).toContainEqual(expect.objectContaining({ kind: 'pr', path: '', url: expect.stringContaining('/pull/') }));
        expect(f.job.steps.at(-1)).not.toHaveProperty('writerProposalSha256');
    }
    else {
        expect(f.job).toMatchObject({ status: 'queued', stage: 'review', head: f.result.commit, technicalReviewWriter: { claim: f.worker.claimId } });
        expect(f.job.steps.at(-1)?.writerProposalSha256).toBe(f.checks.find(check => check.kind === 'pr')!.file.sha256);
    }
    expect(f.runWorker).not.toHaveBeenCalled();
    expect(await f.run()).toBe(false);
    expect(f.job.steps).toHaveLength(1);
});

function expectUnrecovered(f: Awaited<ReturnType<typeof stopped>>) {
    const worker = f.store.state.workLog!.find(w => w.id === f.worker.id)!;
    expect(worker.quotaSettingsSha256).toBeUndefined();
    expect(worker.observedModel).toBeUndefined();
    expect(worker.observedEffort).toBeUndefined();
    expect(f.job.status).toBe('blocked');
    expect(f.job.steps).toHaveLength(0);
    expect(f.job.technicalReviewWriter).toBeUndefined();
    expect(f.runWorker).not.toHaveBeenCalled();
}

for (const stage of ['recover', 'base'] as const) {
    test.each(['issue', 'worker', 'final refresh'] as const)('%s Effect holds the ' + stage + ' quota writer', async source => {
        const f = await stopped(stage), originalStage = f.job.stage;
        if (source === 'issue') quotaFixtureEffect(f, {
            work: { projectId: f.store.project.id, kind: 'issue', id: f.job.key.slice(3) },
            attemptId: 'other-worker', status: 'uncertain',
        });
        if (source === 'worker') quotaFixtureEffect(f, { status: 'dispatching' });
        if (source === 'final refresh') f.refresh.mockImplementationOnce(async () => {})
            .mockImplementationOnce(async () => quotaFixtureEffect(f, { status: 'prepared' }));
        await expect(f.run()).rejects.toThrow('subject write still needs read-back');
        expect(f.job.stage).toBe(originalStage);
        expectUnrecovered(f);
    });
}

test.each(['remote branch', 'closed PR', 'verified delivery push', 'dispatched worker push', 'verified worker publication'] as const)(
    'implementation recovery refuses %s', async publication => {
        const f = await stopped();
        if (publication === 'remote branch') f.state.remote[f.job.branch] = f.result.commit;
        if (publication === 'closed PR') f.state.prs.push({ number: 110, state: 'closed', head: f.pr.head, base: f.pr.base });
        if (publication === 'verified delivery push') quotaFixtureEffect(f, {
            work: { projectId: f.store.project.id, kind: 'delivery', id: f.job.id },
            operation: 'git-push', status: 'verified', dispatchedAt: f.worker.endedAt,
        });
        if (publication === 'dispatched worker push') quotaFixtureEffect(f, {
            operation: 'git-push', status: 'rejected', dispatchedAt: f.worker.endedAt,
        });
        if (publication === 'verified worker publication') quotaFixtureEffect(f, { operation: 'github-pr-create', status: 'verified' });
        await expect(f.run()).rejects.toThrow(/published suffix|Prior publication/);
        expect(f.job.stage).toBe('implement');
        expectUnrecovered(f);
    },
);

test.each([undefined, 'other/repository'])('base receipt refuses PR head repository %s', async repository => {
    const f = await stopped('base');
    f.verifyPR.mockResolvedValue({ ...f.pr, head: { ...f.pr.head, repo: repository && { full_name: repository } } });
    await expect(f.run()).rejects.toThrow('Original PR changed');
    expect(f.job.stage).toBe('update-base');
    expectUnrecovered(f);
});

test('executeRequest retains the recovered base step and reaches ordinary stale-base salvage', async () => {
    const f = await stopped('base');
    const execute = quotaBaseSalvage(f);
    vi.spyOn(GitHubDelivery.prototype, 'verifyPR').mockImplementation(async () => structuredClone(f.pr));
    const coordinator = { execute, sessionBridge: f.delivery.sessionBridge } as unknown as Coordinator;
    f.request.status = 'queued';
    await withAssignment(f.claim, 'delivery', () => executeRequest(f.store, f.engine, coordinator, f.request));
    expect(f.request.status, f.request.detail).toBe('completed');
    expect(f.job.steps).toEqual([expect.objectContaining({ result: f.result, workerId: f.worker.id, quotaWriter: true,
        nativeResultSha256: digest(ResultSchema.parse(f.result)), boundWriterSha256: f.worker.writerRouteSha256 })]);
    expect(f.job).toMatchObject({ status: 'queued', stage: 'update-base', head: f.binding.head,
        baseRefreshResume: { localHead: f.result.commit, publishedHead: f.binding.head, requestId: f.request.id } });
    expect(f.worker.quotaSettingsSha256).toBe(f.sha);
    expect(f.state.local.head).toBe(f.binding.head);
    expect(execute.mock.calls.some(([program, args]) => program === 'git' && args[0] === 'update-ref')).toBe(true);
    expect(f.runWorker).not.toHaveBeenCalled();
});

test('a rolled-back recovery reuses exact handoff bytes under a fresh claim', async () => {
    const f = await stopped(), emit = f.store.emit.bind(f.store);
    vi.spyOn(f.store, 'emit').mockImplementation((kind, ...args) => {
        if (kind === 'quota-writer-recovered') throw Error('Forced recovery transaction failure');
        return emit(kind, ...args);
    });
    await expect(f.run()).rejects.toThrow('Forced recovery transaction failure');
    expectUnrecovered(f);
    const filenames = ['review-accepted-writer.json', 'input-0', 'input-1'];
    const retained = filenames.map(name => readFileSync(resolve(f.dir, name)));
    vi.mocked(f.store.emit).mockRestore();
    f.request.status = 'blocked';
    f.store.finishClaim(f.claim.id, 'completed');
    const request = enqueueRequest(f.store, f.request.action, f.job.key, f.worker.id);
    expect(request.id).not.toBe(f.request.id);
    request.status = 'working';
    const claim = f.store.claimWork({ projectId: f.store.project.id, kind: 'reconciliation', id: request.id }, 'fixture', request.action)!;
    await expect(withAssignment(claim, 'delivery', () => recoverCompletedQuota(f.delivery, request))).resolves.toBe(true);
    expect(f.worker.quotaSettingsSha256).toBe(f.sha);
    expect(f.job.steps).toHaveLength(1);
    const handoff = f.job.technicalReviewWriter!;
    expect(verifyReviewBytes(f.store.dataRoot, handoff.savedResult)).toEqual(retained[0]);
    expect(handoff.inputs).toHaveLength(2);
    for (const [index, input] of handoff.inputs.entries()) {
        expect(input.gap).toBeNull();
        expect(verifyReviewBytes(f.store.dataRoot, input.artifact!)).toEqual(retained[index + 1]);
    }
    expect(handoff.inputs[0].required).toBe(true);
    expect(filenames.map(name => readFileSync(resolve(f.dir, name)))).toEqual(retained);
    expect(f.job.stage).toBe('review');
    expect(f.runWorker).not.toHaveBeenCalled();
});

test.each(['review-accepted-writer.json', 'input-0', 'input-1'])('conflicting retained %s refuses recovery without overwriting it', async name => {
    const f = await stopped(), path = resolve(f.dir, name);
    writeFileSync(path, 'conflicting bytes', { flag: 'wx' });
    await expect(f.run()).rejects.toThrow('Cannot seal or reuse retained review artifact');
    expect(readFileSync(path, 'utf8')).toBe('conflicting bytes');
    expectUnrecovered(f);
});

test('a conflicting retained partial comparison refuses recovery instead of becoming an input gap', async () => {
    const f = await stopped('recover', true), path = resolve(f.dir, 'input-2');
    writeFileSync(path, 'conflicting partial comparison', { flag: 'wx' });
    await expect(f.run()).rejects.toThrow('Cannot seal or reuse retained review artifact');
    expect(readFileSync(path, 'utf8')).toBe('conflicting partial comparison');
    expectUnrecovered(f);
});

test.each(['scope', 'evidence', 'partial', 'claim', 'owner'] as const)('preserves the stop on %s drift', async change => {
    const f = await stopped();
    if (change === 'scope') f.worker.writerRouteSha256 = 'a'.repeat(64);
    if (change === 'evidence') writeFileSync(f.proposal, 'changed');
    if (change === 'partial') f.worker.observedModel = 'unknown';
    if (change === 'claim') f.worker.claimId = 'changed';
    if (change === 'owner') f.owner.ownership.status = 'owned';
    await expect(f.run()).rejects.toThrow();
    expect(f.store.state.workLog!.find(w => w.id === f.worker.id)?.quotaSettingsSha256).toBeUndefined();
    expect(f.job.status).toBe('blocked');
    expect(f.job.steps).toHaveLength(0);
});
