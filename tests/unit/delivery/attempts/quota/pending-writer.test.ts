import { afterEach, expect, test, vi } from 'vitest';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { WorkTime } from '../../../../../src/shared';
import { assessDeliveryEligibility } from '../../../../../server/delivery/harness/delivery-authority';
import { planningFixture } from '../../support/planning-fixture';
import { digest } from '../../../../../server/store/readback-evidence';
import * as bound from '../../../../../server/delivery/attempts/bound-result';
import { pendingQuotaWriter } from '../../../../../server/delivery/attempts/quota/pending-writer';
import { withAssignment } from '../../../../../server/workers/assignment-context';
import { passingResult, savedReturn } from '../../support/marker-records';
import { cleanupFakes, fakeGitHub } from '../../support/fake-github';

afterEach(() => {vi.restoreAllMocks();cleanupFakes();});

test.each(['completed','failed'] as const)('a %s quota result before acceptance stays on the original claim after reopen',async status => {
    const f = fakeGitHub(5,{onDisk:true}), job = f.candidate({status:'working',stage:'implement'});
    const key = {projectId:f.store.project.id,kind:'delivery' as const,id:job.id};
    const claim = f.store.claimWork(key,'fixture',job.stage,'delivery')!, id = crypto.randomUUID(), at = f.store.clock.now().toISOString();
    const work = {id,claimId:claim.id,requestId:job.id,sessionId:crypto.randomUUID(),ticket:job.key,provider:'codex',
        stage:'github-implement',role:'developer',lane:'delivery',quotaWriter:true,status,executionStatus:'completed',
        startedAt:at,endedAt:at,writerRouteSha256:'a'.repeat(64)} as WorkTime;
    f.store.state.workLog = [work];
    const dir = resolve(f.store.dataRoot,'sessions',id), result = JSON.stringify({session:work.sessionId,provider:'codex',result:{outcome:status==='failed'?'failed':'passed'}});
    mkdirSync(dir,{recursive:true});
    writeFileSync(resolve(dir,'result.json'),result);
    expect(withAssignment(claim,'delivery',() => assessDeliveryEligibility(f.store,job).eligible)).toBe(true);
    expect(pendingQuotaWriter(f.store,job,crypto.randomUUID())?.id).toBe(id);
    f.store.finishClaim(claim.id,'interrupted');
    job.status='queued'; f.store.save();
    const {store,delivery,engine} = f.reopen(), next = delivery.jobs.find(j => j.id===job.id)!;
    expect(assessDeliveryEligibility(store,next).blockers).toContain('Original quota writer needs result readback');
    const nextClaim = store.claimWork(key,'scheduler',next.stage,'delivery')!, launch = vi.spyOn(engine.agents,'run');
    try { await withAssignment(nextClaim,'delivery',() => delivery.step(next)); }
    finally { store.finishClaim(nextClaim.id,'interrupted'); }
    expect(launch).not.toHaveBeenCalled();
    expect(next.steps).toEqual([]); expect(next.writerRestarts ?? []).toEqual([]);
    expect(readFileSync(resolve(dir,'result.json'),'utf8')).toBe(result);
    expect(store.state.workLog?.map(w => w.id)).toEqual([id]);
});

test('an original result retained for a bounded release-marker correction permits its existing owner to continue',() => {
    const f = fakeGitHub(), job = f.candidate(), returned = savedReturn();
    const work = {id:returned.workId,claimId:returned.claimId,requestId:job.id,quotaWriter:true,status:'completed',stage:'github-implement'} as WorkTime;
    f.store.state.workLog = [work];
    job.releaseMarkerReturns = {[work.id]:returned};
    const step = {stage:'release-marker-return',workerId:work.id,result:passingResult(returned.refusedHead)};
    expect(pendingQuotaWriter(f.store,job)).toBe(work);
    job.steps.push(step);
    expect(pendingQuotaWriter(f.store,job)).toBeUndefined();
    returned.claimId = 'other-claim';
    expect(pendingQuotaWriter(f.store,job)).toBe(work);
});

test('a sealed plan settles only the exact originating quota writer and survives a restart', async () => {
    const seal = 'e'.repeat(64);
    const f = planningFixture(worker => Object.assign(worker, { quotaWriter: true, provider: 'codex', writerRouteSha256: seal }));
    // Inject only the positive quota provider receipt. Acceptance still requires the sealed result,
    // the original claim and an unchanged checkout. Each damaged binding below must reinstate the hold.
    const proof = vi.spyOn(bound, 'readBoundResult').mockImplementationOnce(async (_delivery, _job, result, worker) =>
        ({ workerId: worker.id, quotaWriter: true, boundWriterSha256: seal, nativeResultSha256: digest(result) }));
    await f.step();
    expect(proof).toHaveBeenCalledTimes(1);
    f.reopen();
    const step = f.job.steps[0], store = f.delivery.store;
    expect(step).toMatchObject({ stage: 'plan', quotaWriter: true, boundWriterSha256: seal });
    expect(pendingQuotaWriter(store, f.job)).toBeUndefined();
    for (const fault of [{ boundWriterSha256: undefined }, { boundWriterSha256: 'b'.repeat(64) },
        { workerId: 'other' }, { planningSha256: undefined }, { nativeResultSha256: 'a'.repeat(64) }]) {
        const changed = { ...f.job, steps: [{ ...step, ...fault }] };
        expect(pendingQuotaWriter(store, changed)?.id).toBe(step.workerId);
    }
    expect(assessDeliveryEligibility(store, f.job).eligible).toBe(true);
    await f.step();
    expect(f.job.stage, f.job.detail).toBe('implement');
    await f.step();
    expect(f.run.mock.calls.map(([role]) => role)).toEqual(['developer', 'lead', 'developer']);
});
