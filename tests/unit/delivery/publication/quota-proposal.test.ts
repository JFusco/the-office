import { writeFileSync } from 'node:fs';
import { afterEach, expect, test, vi } from 'vitest';
import { digest, artifact } from '../../../../server/store/readback-evidence';
import * as capture from '../../../../server/delivery/publication/record-push';
import { publishCandidate } from '../../../../server/delivery/publication/publish-pr';
import { claimedDelivery } from '../../../fixtures/delivery-claim';
import { prContent } from '../../../../server/delivery/publication/pr-body';
import { quotaProposal } from '../../../../server/delivery/publication/quota-proposal';
import { cleanupFakes } from '../support/fake-github';
import { quotaWriterFixture } from '../../workers/quota/writer-evidence-fixture';

afterEach(() => { cleanupFakes(); vi.unstubAllEnvs(); });
test('generic quota implementation publishes only the accepted current-head proposal',async() => {
    const {store,job,result,root,worker,proposal,execute}=await quotaWriterFixture();
    job.head=result.commit;
    job.steps.push({stage:'implement',result,workerId:worker.id,quotaWriter:true,boundWriterSha256:worker.writerRouteSha256,
        nativeResultSha256:digest(result),writerProposalSha256:artifact(store,proposal).sha256});
    expect(await prContent(execute,job,11,root,store)).toEqual({title:'fix: quota fixture',body:'Closes #11',source:'developer'});
    expect(() => quotaProposal(undefined,job,root)).toThrow();
    job.steps[0].workerId=crypto.randomUUID();
    expect(() => quotaProposal(store,job,root)).toThrow();
    job.steps[0].workerId=worker.id;
    const accepted=job.steps.pop()!;
    expect(() => quotaProposal(store,job,root)).toThrow('implementation step required');
    job.steps.push(accepted);
    writeFileSync(proposal,'{}');
    await expect(prContent(execute,job,11,root,store)).rejects.toThrow('proposal changed');
});


test('a changed proposal after the repository lint cannot create a PR',async () => {
    const {store,job,result,root,worker,proposal,execute,delivery,state}=await quotaWriterFixture();
    job.stage='draft'; job.head=result.commit; state.local.head=result.commit;
    job.steps.push({stage:'implement',result,workerId:worker.id,quotaWriter:true,boundWriterSha256:worker.writerRouteSha256,
        nativeResultSha256:digest(result),writerProposalSha256:artifact(store,proposal).sha256});
    const race: typeof execute = async (program,args,options) => {
        const value=await execute(program,args,options);
        if (program === 'pnpm' && args.includes('lint:pr')) writeFileSync(proposal,'{}');
        return value;
    };
    await expect(claimedDelivery(store,job,()=>publishCandidate(store,race,delivery.jobs,job,root))).rejects.toThrow('proposal changed');
    expect(state.prs).toHaveLength(0);
});

test('a quota proposal that changes at the recorded push boundary stops before any native push', async () => {
    const { store, job, result, root, worker, proposal, execute, delivery, state } = await quotaWriterFixture();
    job.stage = 'draft';
    job.head = result.commit;
    state.local.head = result.commit;
    job.steps.push({ stage: 'implement', result, workerId: worker.id, quotaWriter: true,
        boundWriterSha256: worker.writerRouteSha256, nativeResultSha256: digest(result),
        writerProposalSha256: artifact(store, proposal).sha256 });
    const recordedPush = capture.recordedPush;
    const dispatch = vi.spyOn(capture, 'recordedPush').mockImplementationOnce((...args) => {
        writeFileSync(proposal, '{}');
        return recordedPush(...args);
    });
    try {
        await expect(claimedDelivery(store, job, () =>
            publishCandidate(store, execute, delivery.jobs, job, root))).rejects.toThrow('proposal changed');
        expect(dispatch).toHaveBeenCalledOnce();
        expect(state.calls.filter(call => call.startsWith('git push'))).toHaveLength(0);
        expect(state.prs).toHaveLength(0);
    } finally {
        dispatch.mockRestore();
    }
});
