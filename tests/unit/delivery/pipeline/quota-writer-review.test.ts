import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { quotaWriterReview } from '../../../../server/delivery/pipeline/quota-writer-review';
import { workerProfile } from '../../../../server/workers/worker-profiles';
import { artifact, digest } from '../../../../server/store/readback-evidence';
import { currentAssignment } from '../../../../server/workers/assignment-context';
import { claimedDelivery } from '../../../fixtures/delivery-claim';
import { cleanupFakes } from '../support/fake-github';
import { quotaWriterFixture } from '../../workers/quota/writer-evidence-fixture';

afterEach(() => { cleanupFakes(); vi.unstubAllEnvs(); });
test('a fresh stage cannot attribute its writer session or claim to its independent reviewer',async () => {
    const {store,worker,job,result}=await quotaWriterFixture();
    job.stage='review'; job.head=result.commit;
    expect(quotaWriterReview(store,job,result,new Set())).toBeUndefined();
    job.steps.push({stage:'implement',quotaWriter:true,result,workerId:worker.id,boundWriterSha256:worker.writerRouteSha256,nativeResultSha256:digest(result)});
    const before = new Set([worker.id]);
    await claimedDelivery(store,job,async () => {
        const reviewer = {...worker,id:crypto.randomUUID(),stage:'github-review',role:'lead' as const,quotaWriter:false,
            claimId:currentAssignment()!.claim.id};
        store.state.workLog!.push(reviewer);
        expect(() => quotaWriterReview(store,job,result,before)).toThrow('fresh independent lead');
        reviewer.sessionId=crypto.randomUUID();
        reviewer.claimId=worker.claimId!;
        expect(() => quotaWriterReview(store,job,result,before)).toThrow('fresh independent lead');
        const claim=currentAssignment()!.claim, dir=resolve(store.dataRoot,'sessions',reviewer.id);
        const {repository,id:projectId}=store.project;
        Object.assign(reviewer,{claimId:claim.id,processId:2147483646,lane:'delivery'});
        const put=(name:string,doc:unknown)=>writeFileSync(resolve(dir,name),JSON.stringify(doc));
        mkdirSync(dir);
        put('result.json',{session:reviewer.sessionId,provider:'codex',result});
        put('execution-completion.json',{workerId:reviewer.id,session:reviewer.sessionId,provider:'codex',
            resultSha256:artifact(store,resolve(dir,'result.json')).sha256});
        put('provider.json',{project:projectId,repository,provider:'codex',role:'lead',readOnly:true});
        put('assignment.json',{id:reviewer.id,work:claim.work,stage:'github-review',role:'lead',lane:'delivery',
            claimId:claim.id,scope:{repository,worktree:job.worktree,artifacts:dir},profile:'reader'});
        put('assignment-identity.json',{attemptId:reviewer.id,requestId:job.id,projectId,repository,role:'lead',threadId:reviewer.sessionId});
        put('capabilities.json',workerProfile('github-review',true));
        // An eligible repair reader cannot substitute for the Codex-only quota writer proof.
        reviewer.provider='claude';
        expect(() => quotaWriterReview(store,job,result,before)).toThrow('fresh independent lead');
        reviewer.provider='codex';
        expect(quotaWriterReview(store,job,result,before)).toEqual({workerId:reviewer.id,nativeResultSha256:digest(result)});
        expect(() => quotaWriterReview(store,job,{...result,summary:'changed'},before)).toThrow('review result changed');
    });
});
