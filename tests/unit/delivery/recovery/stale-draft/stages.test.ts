import { afterEach,expect,test,vi } from 'vitest';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { staleDraft } from './fixture';
import { saveWorker } from './worker';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { cleanupFakes } from '../../support/fake-github';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import { bindRefreshClaim, verifyRefreshStage } from '../../../../../server/delivery/recovery/stale-draft/claim';
import { acceptRefreshStage } from '../../../../../server/delivery/recovery/stale-draft/accept';
import { freshStageResult } from './test-result';
import { assertBoundDraft } from '../../../../../server/delivery/recovery/unsent-draft/resume';
import { inspectResumingDraft } from '../../../../../server/delivery/recovery/unsent-draft/publication';
import { harnessDraft } from '../../../../../server/delivery/publication/draft-stage';
import { interruptReviewMove } from '../unsent-draft/review-lane-fixture';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

async function setup(sourceLane = 'review', options: { onDisk?: boolean } = {}) {
    const f=await staleDraft(sourceLane, options);
    await f.admit();
    await f.reconcileCard();
    const delivery=new GitHubDelivery(f.store,f.engine,f.execute);
    async function stage(accept=true) {
        await claimedDelivery(f.store,f.job,async () => {
            bindRefreshClaim(delivery,f.job);
            await verifyRefreshStage(delivery,f.job);
            const review=f.job.stage==='review';
            if (!review) f.git(['merge','--no-ff','-q','-m','chore: integrate current target',f.input.target]);
            const head=f.git(['rev-parse','HEAD']).trim();
            const path=resolve(f.root,review?'focused-review.txt':'integration-checks.txt');
            writeFileSync(path,'fixture verification\n');
            const result=freshStageResult(f.job,head,path,review);
            if (!accept) result.outcome='blocked';
            const before=new Set((f.store.state.workLog||[]).map(w=>w.id));
            saveWorker(f,result);
            await acceptRefreshStage(delivery,f.job,result,before);
        },false);
    }
    return {...f,delivery,stage};
}

test.each([false, true])('an interrupted stale draft honors its own exact final revision (later edit: %s)', async edited => {
    const f = await setup('progress', { onDisk: true });
    await f.stage();
    await f.stage();
    f.state.cards.push({ id: 'extra-pr-card', kind: 'PullRequest', number: 192, status: 'progress' });
    const r = await interruptReviewMove(f, f.delivery, true);
    if (edited) f.state.cards[0].editedAt = '2026-12-01T00:00:00Z';
    await f.admit(r.store);
    const delivery = new GitHubDelivery(r.store, r.engine, f.execute);
    await claimedDelivery(r.store, r.job, () => delivery.step(r.job), false);
    expect(!!r.job.unsentDraftRecovery?.completedAt, r.job.detail).toBe(!edited);
    expect(r.job.stage === 'draft').toBe(edited);
    expect(r.job.boardUpdates?.find(update => update.item === r.item && update.stage === 'draft')?.status).toBe(edited ? 'pending' : 'verified');
    expect(r.pushes()).toBe(1);
    expect(r.writes()).toBe(1);
    expect(f.state.cards.find(card => card.id === 'extra-pr-card')?.status).toBe('progress');
});

test('one integration and one independent exact-head review precede guarded publication',async () => {
    const f=await setup();
    await f.stage();
    expect(f.job).toMatchObject({stage:'review',status:'resuming-draft'});
    expect(f.job.unsentDraftRecovery).toBeUndefined();
    await f.stage();
    expect(f.job).toMatchObject({stage:'draft',status:'resuming-draft'});
    const newHead=f.job.head;
    f.state.cards.push({id:'extra-pr-card',kind:'PullRequest',number:192,status:'progress'});
    expect(f.git(['show','-s','--format=%P',newHead]).trim()).toBe(f.input.head+' '+f.input.target);
    expect(f.state.remote[f.job.branch]).toBe(f.input.published);
    await claimedDelivery(f.store,f.job,async () => {
        await inspectResumingDraft(f.store,f.job,f.execute);
        await harnessDraft(f.delivery,f.job,f.root);
    });
    expect(f.state.remote[f.job.branch]).toBe(newHead);
    expect(f.provider.filter(c=>c.startsWith('git push '))).toHaveLength(1);
    expect(f.job.unsentDraftRecovery?.completedAt).toBeTruthy();
    expect(f.state.cards.find(c=>c.id==='extra-pr-card')?.status).toBe('progress');
});

test('a negative Sam verdict cannot produce a publish binding',async () => {
    const f=await setup();
    await f.stage();
    await expect(f.stage(false)).rejects.toThrow('did not pass');
    expect(f.job.unsentDraftRecovery).toBeUndefined();
    await expect(harnessDraft(f.delivery,f.job,f.root)).rejects.toThrow('focused independent review');
    expect(f.state.remote[f.job.branch]).toBe(f.input.published);
});

test('a lost writer cannot be restarted, even after its claim retires',async () => {
    const f=await setup();
    await claimedDelivery(f.store,f.job,async()=>{bindRefreshClaim(f.delivery,f.job);},false);
    await expect(f.stage()).rejects.toThrow('spent');
    expect(f.git(['rev-parse','HEAD']).trim()).toBe(f.input.head);
    expect(f.job.status).toBe('resuming-draft');
});

test('changed history after review revokes the guarded draft',async () => {
    const f=await setup();
    await f.stage();
    await f.stage();
    f.job.steps[0].result.summary='changed';
    expect(()=>assertBoundDraft(f.store,f.job)).toThrow('history');
});

test('normal delivery entry points use Alex and Sam once and publish the reviewed head',async () => {
    const f=await setup();
    const run=vi.spyOn(f.engine.agents,'run').mockImplementation(async (role, instructions) => {
        const review=role==='lead';
        expect(role).toBe(f.job.stage==='review'?'lead':'developer');
        expect(instructions).toContain('source-observation acceptance');
        if (!review) f.git(['merge','--no-ff','-q','-m','chore: resolve target',f.input.target]);
        const head=f.git(['rev-parse','HEAD']).trim();
        const path=resolve(f.root,review?'sam-focus.txt':'alex-checks.txt');
        writeFileSync(path,'synthetic exact-head evidence\n');
        const result=freshStageResult(f.job,head,path,review);
        saveWorker(f,result);
        return result as never;
    });
    const step=()=>claimedDelivery(f.store,f.job,()=>f.delivery.step(f.job),false);
    await step();
    expect(f.job.stage,f.job.detail).toBe('review');
    await step();
    expect(f.job.status,f.job.detail).toBe('resuming-draft');
    expect(f.job.staleDraftRefresh?.reviewClaim,f.job.detail).toBeTruthy();
    expect(f.job.unsentDraftRecovery?.accepted,f.job.detail).toBeTruthy();
    expect(f.job.stage,f.job.detail).toBe('draft');
    await step();
    expect(f.state.remote[f.job.branch],f.job.detail).toBe(f.job.head);
    expect(f.provider.filter(c=>c.startsWith('git push '))).toHaveLength(1);
    expect(run).toHaveBeenCalledTimes(2);
});

test.each(['moved target','human field revision','retired claim'] as const)('stops before dispatch after %s',async reason => {
    const f=await setup();
    if (reason==='moved target') f.state.targetTip=f.input.previousTarget;
    if (reason==='human field revision') f.state.cards[0].editedAt='2026-12-01T00:00:00Z';
    if (reason==='retired claim') await claimedDelivery(f.store,f.job,async()=>{bindRefreshClaim(f.delivery,f.job);},false);
    const run=vi.spyOn(f.engine.agents,'run').mockRejectedValue(new Error('Unexpected worker'));
    await claimedDelivery(f.store,f.job,()=>f.delivery.step(f.job),false);
    expect(run).not.toHaveBeenCalled();
    expect(f.job).toMatchObject({status:'blocked',stage:'draft',stop:{kind:'authority'}});
    expect(f.job.staleDraftRefresh?.failure).toBeTruthy();
    expect(f.job.stoppedCard?.phase).toBe('reparking');
    await f.reconcileCard();
    expect(f.state.cards[0].status).toBe(reason === 'human field revision' ? 'review' : 'block');
    expect(f.state.remote[f.job.branch]).toBe(f.input.published);
});

test.each(['unchanged','changed checks','changed artifact'] as const)('a lost push response settles even with %s',async drift => {
    const f=await setup();
    await f.stage();
    await f.stage();
    let loseResponse=true;
    const delivery=new GitHubDelivery(f.store,f.engine,async(program,args,options)=>{
        const out=await f.execute(program,args,options);
        if(loseResponse && program==='git' && args[0]==='push') throw new Error('Lost fixture response after dispatch');
        return out;
    });
    const step=()=>claimedDelivery(f.store,f.job,()=>delivery.step(f.job),false);
    await step();
    const saved=f.job.unsentDraftRecovery!;
    expect(saved.failure?.uncertainIntent).toBe(saved.push?.id);
    expect(f.store.getEffect(saved.push!.id)?.status).toBe('uncertain');
    loseResponse=false;
    if (drift === 'changed checks') f.job.approach!.checks.push('pnpm run additional-check');
    if (drift === 'changed artifact') writeFileSync(resolve(f.root,'integration-checks.txt'),'changed after dispatch');
    if (drift === 'unchanged') {
        await f.admit();
        await step();
    } else {
        await expect(f.admit()).rejects.toThrow();
        expect(f.job.status).toBe('blocked');
        expect(saved.completedAt).toBeUndefined();
    }
    expect(f.store.getEffect(saved.push!.id)?.status).toBe('verified');
    expect(f.provider.filter(c=>c.startsWith('git push '))).toHaveLength(1);
});

test('a newer target after Sam passes stops before any push intent',async () => {
    const f=await setup();
    await f.stage();
    await f.stage();
    f.state.targetTip=f.input.previousTarget;
    await claimedDelivery(f.store,f.job,()=>f.delivery.step(f.job),false);
    expect(f.job.status).toBe('blocked');
    expect(f.job.unsentDraftRecovery?.push).toBeUndefined();
    expect(f.state.remote[f.job.branch]).toBe(f.input.published);
});

test.each(['writer','review'] as const)('changed %s evidence at the same path blocks the next stage',async which=>{
    const f=await setup();
    await f.stage();
    if(which==='review') await f.stage();
    const path = which === 'writer' ? resolve(f.root,'integration-checks.txt') : f.job.staleDraftRefresh!.reviewFiles!.find(file => file.path.endsWith('/result.json'))!.path;
    writeFileSync(path,'different bytes\n');
    if(which==='writer') await expect(f.stage()).rejects.toThrow('evidence changed');
    else await expect(claimedDelivery(f.store,f.job,()=>inspectResumingDraft(f.store,f.job,f.execute))).rejects.toThrow('evidence changed');
    expect(f.provider.filter(c=>c.startsWith('git push '))).toHaveLength(0);
});

test('a generic check log cannot satisfy the declared integrated-head commands',async () => {
    const f=await setup();
    await claimedDelivery(f.store,f.job,async () => {
        bindRefreshClaim(f.delivery,f.job);
        f.git(['merge','--no-ff','-q','-m','chore: fixture target',f.input.target]);
        const head=f.git(['rev-parse','HEAD']).trim(), path=resolve(f.root,'unspecified.txt');
        writeFileSync(path,'not the required check');
        const result=freshStageResult(f.job,head,path,false);
        result.evidence[0].summary='all good';
        const before=new Set(f.store.state.workLog!.map(w=>w.id));
        saveWorker(f,result);
        await expect(acceptRefreshStage(f.delivery,f.job,result,before)).rejects.toThrow('pnpm test');
        expect(f.job.head).toBe(f.input.head);
    },false);
});

test.each(['progress','review'])('a changed verdict during the final %s card read cannot complete the draft',async sourceLane => {
    const f=await setup(sourceLane);
    await f.stage();
    await f.stage();
    const pushId=`harness:${f.job.id}:push:${f.job.head}`;
    let changed=false;
    const delivery=new GitHubDelivery(f.store,f.engine,async(program,args,options)=>{
        const out=await f.execute(program,args,options);
        if (!changed && f.store.getEffect(pushId)?.status==='verified' &&
            program==='gh' && args[1]==='graphql' && String(options?.input).includes('updatedAt optionId')) {
            changed=true;
            f.job.approach!.checks.push('pnpm run newly-required-check');
        }
        return out;
    });
    await claimedDelivery(f.store,f.job,()=>delivery.step(f.job),false);
    expect(changed).toBe(true);
    expect(f.store.getEffect(pushId)?.status).toBe('verified');
    expect(f.state.cards[0].status).toBe(sourceLane);
    expect(f.job.status).toBe('blocked');
    expect(f.job.unsentDraftRecovery?.completedAt).toBeUndefined();
});
