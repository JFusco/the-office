import { afterEach, expect, test, vi } from 'vitest';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import { admitStaleDraft } from '../../../../../server/delivery/recovery/stale-draft/admit';
import { cleanupFakes } from '../../support/fake-github';
import { reviewedDraft } from '../stale-draft/reviewed-draft-fixture';
import type { Execute } from '../../../../../server/delivery/publication/original-git';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

test.each(['verified revision','lost reply','later edit'] as const)('an uncertain card write settles only against its correlated reply and revision: %s',async scenario => {
    const f=await reviewedDraft('progress',{ onDisk:true });
    await f.stage(); await f.stage();
    const item=f.job.stoppedCard!.route!.item;
    const id=`harness:${f.job.id}:draft:${f.job.head}:in-review:lane:${item}`;
    let interrupted=false, readBacks=0;
    const execute: Execute=async (program,args,options) => {
        const out=await f.execute(program,args,options);
        if (program === 'git' && args[0] === 'push') f.state.prs[0].base.sha=f.input.target;
        const request=program === 'gh' && args[1]==='graphql' ? options?.input || '' : '';
        if (request.includes('updatedAt optionId') && !request.includes('clientMutationId')) readBacks++;
        if (interrupted || f.store.getEffect(id)?.status!=='dispatching') return out;
        if ((scenario==='lost reply' && request.includes('clientMutationId')) ||
            (scenario!=='lost reply' && request.includes('updatedAt optionId') && !request.includes('clientMutationId'))) {
            interrupted=true;
            throw new Error('fixture lost response');
        }
        return out;
    };
    const delivery=new GitHubDelivery(f.store,f.engine,execute);
    await claimedDelivery(f.store,f.job,()=>delivery.step(f.job),false);
    expect(interrupted).toBe(true);
    expect(f.job.unsentDraftRecovery?.failure?.uncertainIntent,f.job.detail).toBe(id);
    expect(f.store.getEffect(id)?.status).toBe('uncertain');
    const restored=f.reopen(), job=restored.delivery.jobs.find(j=>j.id===f.job.id)!;
    if (scenario==='later edit') f.state.cards[0].editedAt='2026-12-01T00:00:00Z';
    const before=readBacks;
    // Use the original operator packet after restart, with only synthetic provider reads.
    const read: Execute=async(program,args,options)=>{
        if(program==='gh' && args[1]==='graphql' && options?.input?.includes('updatedAt optionId')) readBacks++;
        return f.execute(program,args,options);
    };
    const settle=()=>admitStaleDraft(restored.store,job.key,f.input,read,f.release);
    if (scenario==='verified revision') {
        await settle();
        const next=new GitHubDelivery(restored.store,restored.engine,read);
        await claimedDelivery(restored.store,job,()=>next.step(job),false);
        expect(job.stage,job.detail).toBe('prepare-pr');
        expect(restored.store.getEffect(id)?.status).toBe('verified');
    } else {
        await expect(settle()).rejects.toThrow();
        expect(job.status).toBe('blocked');
        expect(restored.store.getEffect(id)?.status).toBe('uncertain');
    }
    expect(readBacks).toBeGreaterThan(before);
    expect(f.provider.filter(call=>call.startsWith('git push '))).toHaveLength(1);
    expect(f.state.mutations.filter(m=>m.method==='GRAPHQL' && JSON.parse(m.args[0]).mutation===id)).toHaveLength(1);
});
