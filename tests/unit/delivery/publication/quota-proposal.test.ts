import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { digest, artifact } from '../../../../server/store/readback-evidence';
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

test('a sealed proposal with no verified quota writer behind it is refused before anything is pushed',async () => {
    const {store,job,result,root,worker,proposal,execute,delivery,state}=await quotaWriterFixture();
    job.stage='draft'; job.head=result.commit; state.local.head=result.commit;
    writeFileSync(resolve(root,'pr.json'),JSON.stringify({title:'fix: unsigned content',body:'Closes #11'}));
    // The step keeps its proposal seal, but neither it nor any worker says a quota writer produced it.
    job.steps.push({stage:'implement',result,workerId:worker.id,boundWriterSha256:worker.writerRouteSha256,
        nativeResultSha256:digest(result),writerProposalSha256:artifact(store,proposal).sha256});
    delete worker.quotaWriter;
    const refusal='A sealed writer PR proposal requires its verified quota implementation';
    expect(() => quotaProposal(store,job,root)).toThrow(refusal);
    expect(() => quotaProposal(undefined,job,root)).toThrow(refusal);
    await expect(prContent(execute,job,11,root,store)).rejects.toThrow(refusal);
    await expect(claimedDelivery(store,job,()=>publishCandidate(store,execute,delivery.jobs,job,root))).rejects.toThrow(refusal);
    expect(state.prs).toHaveLength(0);
    expect(state.remote).toEqual({});
    // A seal on a superseded head binds nothing at the current one.
    job.steps[0].result={...result,commit:'d'.repeat(40)};
    expect(quotaProposal(store,job,root)).toBeUndefined();
    job.steps[0].result=result;
    // Without the seal this is an ordinary step, and the developer's own pr.json is used as before.
    delete job.steps[0].writerProposalSha256;
    expect(quotaProposal(store,job,root)).toBeUndefined();
    expect(await prContent(execute,job,11,root,store)).toEqual({title:'fix: unsigned content',body:'Closes #11',source:'developer'});
});
