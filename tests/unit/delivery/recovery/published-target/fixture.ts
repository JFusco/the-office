import type { FixtureIdentity } from '../../support/marker-publication';
import { historicalStop } from '../unsent-draft/historical-stop';
import { integratePublishedTarget } from '../../../../../server/delivery/recovery/published-target/admit';
import { draftLaneReceipt } from '../../../../../server/delivery/stopped-card/lane-receipt';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import type { Execute } from '../../../../../server/delivery/publication/original-git';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { freshStageResult } from '../../support/fresh-stage-result';
import { saveWorker } from '../stale-draft/worker';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { currentAssignment } from '../../../../../server/workers/assignment-context';

export async function publishedFixture(identity?: FixtureIdentity) {
    const f = await historicalStop(identity), {job,store}=f;
    const first = job.unsentDraftRecovery!, initial = first.input.head;
    function advance(name:string) {
        f.git(['checkout','-q','main']); const target=f.commit({[name]:'target\n'},'docs: advance target');
        f.git(['checkout','-q',job.branch]); f.state.targetTip=target; return target;
    }
    let owner = 'JFusco', conditionalCalls = 0;
    const execute: Execute = async (p,args,options) => {
        if (p==='git' && args[0]==='push' && args.includes('--porcelain')) {
            const old=args[2].split(':').at(-1)!, [head,ref]=args.at(-1)!.split(':');
            if (old !== f.state.remote[job.branch]) throw new Error('stale lease');
            conditionalCalls++;
            await f.execute(p,['push','origin',head+':'+ref],options);
            return `To fixture\n \t${head}:${ref}\t${old.slice(0,7)}..${head.slice(0,7)}\nDone\n`;
        }
        const out = await f.execute(p,args,options);
        if (p==='gh' && args[0]==='api' && args[1]===`repos/${store.project.repository}/issues/${job.key.slice(3)}`) {
            return JSON.stringify({...JSON.parse(out),node_id:'fixture-issue-189',assignees:[{login:owner}]});
        }
        if (p==='gh' && args[1]?.endsWith('/pulls/192')) {
            const pr=JSON.parse(out); return JSON.stringify({...pr,node_id:'fixture-pr-192',draft:false,base:{...pr.base,repo:{full_name:store.project.repository}}});
        }
        return out;
    };
    const delivery = new GitHubDelivery(store,f.engine,execute);
    const packet = () => {
        const r=job.staleDraftRefresh!, d=job.unsentDraftRecovery, prev=job.publishedTargets?.at(-1);
        return {job:job.id,stop:first.input.stop,pr:job.pr,previous:prev?.id || '', baseline:job.head, oldTarget:r.input.target,
            target:f.state.targetTip,snapshot:f.state.prs[0].base.sha,published:f.state.remote[job.branch],
            push:`harness:${job.id}:push:${f.state.remote[job.branch]}`,revision:draftLaneReceipt(store,job,true).revision,
            failureAt:(d?.failure || r.failure)!.at,owner:'JFusco',release:f.replacement.commit};
    };
    const run = (e:Execute=execute) => claimedDelivery(store,job,()=>new GitHubDelivery(store,f.engine,e).step(job),false);
    async function model(advanceDuring?:()=>void, changeResult?: (result: ReturnType<typeof freshStageResult>) => void) {
        const review=job.stage==='review';
        const stub = vi.spyOn(f.engine.agents,'run').mockImplementation(async () => {
            if (!review) f.git(['merge','--no-ff','-q','-m','chore: integrate approved target',job.staleDraftRefresh!.input.target]);
            const head=f.git(['rev-parse','HEAD']).trim();
            const path=resolve(f.root,'published-target-'+job.publishedTargets!.at(-1)!.id,'check-'+currentAssignment()!.claim.id+'.txt');writeFileSync(path,'exact fixture output');
            const result=freshStageResult(job,head,path,review);
            if (review) result.evidence.push(...job.steps.at(-1)!.result.evidence.filter(e => e.kind === 'checks'));
            changeResult?.(result);
            saveWorker({...f,store,job},result); advanceDuring?.();
            return result as any;
        });
        try { await run(); } finally {stub.mockRestore();}
    }
    const admit=(value=packet())=> integratePublishedTarget(store,job.key,value,execute,()=>f.replacement);
    return {...f,delivery,job,store,execute,advance,packet,admit,run,model,initial,setOwner:(v:string)=>{owner=v;},calls:()=>conditionalCalls};
}
import { vi } from 'vitest';
