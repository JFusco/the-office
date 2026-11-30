import { resolve } from 'node:path';
import { Store } from '../../../../../server/store/store';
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


test.each(['interrupted', 'blocked'] as const)('a %s draft settles only its existing board Effect when the target moved', async stopped => {
    const f = await reviewedDraft('progress', { onDisk: true });
    await f.stage(); await f.stage();
    const item = f.job.stoppedCard!.route!.item;
    const id = `harness:${f.job.id}:draft:${f.job.head}:in-review:lane:${item}`;
    const crash = resolve(f.root, 'before-independent-board-read.sqlite');
    let captured = false;
    const execute: Execute = async (program, args, options) => {
        if (!captured && program === 'gh' && args[1] === 'graphql' && options?.input?.includes('updatedAt optionId') &&
            !options.input.includes('clientMutationId') && f.store.getEffect(id)?.receipt) {
            // Capture the process exactly between durable reply and independent read-back.
            expect(f.store.getEffect(id)?.status).toBe('dispatching');
            f.store.db.prepare('VACUUM INTO ?').run(crash);
            captured = true;
            throw new Error('interrupted before verification');
        }
        return f.execute(program,args,options);
    };
    const delivery = new GitHubDelivery(f.store,f.engine,execute);
    await claimedDelivery(f.store,f.job,() => delivery.step(f.job),false);
    expect(captured).toBe(true);
    const reopened = stopped === 'interrupted' ? new Store(crash,f.store.project,f.store.dataRoot) : f.reopen().store;
    try {
        reopened.recover();
        const job = reopened.state.coordination!.jobs!.find(j => j.id === f.job.id)!;
        expect(job.status).toBe(stopped);
        if (stopped === 'interrupted') expect(job.unsentDraftRecovery!.failure?.uncertainIntent).toBeUndefined();
        const saved = structuredClone(job.boardUpdates);
        f.state.targetTip = f.input.previousTarget;
        await expect(admitStaleDraft(reopened,job.key,f.input,f.execute,f.release)).rejects.toThrow('changed during publication');
        expect(reopened.getEffect(id)).toMatchObject({ status:'verified',receipt:{ mutation:id,item,option:'review' } });
        expect(job.status).toBe(stopped);
        expect(job.boardUpdates).toEqual(saved);
        expect(job.unsentDraftRecovery?.completedAt).toBeUndefined();
        expect(f.provider.filter(call => call.startsWith('git push '))).toHaveLength(1);
        expect(f.state.mutations.filter(m => m.method==='GRAPHQL' && JSON.parse(m.args[0]).mutation===id)).toHaveLength(1);
        f.state.targetTip = f.input.target;
        job.admittedAssignees = ['OwnerOne', 'OwnerTwo'];
        f.state.issue.assignees = [{login:'Replacement'}];
        await expect(admitStaleDraft(reopened,job.key,f.input,f.execute,f.release)).rejects.toThrow('Issue no longer belongs');
        expect(job.status).toBe(stopped);
        expect(job.boardUpdates).toEqual(saved);
        expect(reopened.getEffect(id)?.status).toBe('verified');
        f.state.issue.assignees = [{login:'OwnerTwo'}];
        await admitStaleDraft(reopened,job.key,f.input,f.execute,f.release);
        expect(job.status).toBe('resuming-draft');
        expect(f.provider.filter(call => call.startsWith('git push '))).toHaveLength(1);
        expect(f.state.mutations.filter(m => m.method==='GRAPHQL' && JSON.parse(m.args[0]).mutation===id)).toHaveLength(1);
    } finally { if (stopped === 'interrupted') reopened.close(); }
});
