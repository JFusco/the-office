import {it,expect} from 'vitest';
import {reviewFixture} from '../delivery/recovery/technical-review/fixture';
import {recordReviewDecision} from '../../../server/delivery/pipeline/technical-review/receipt-store';
import {experiencePreview,reconcileExperience} from '../../../server/initiative/experience';
import {teamFor} from '../../../server/initiative/records';

it('requires the actual accepted review receipt and excludes proof contradicted before import',async()=>{
    const f=await reviewFixture({live:true,change:r=>{r.outcome='passed';r.findings=[];}});
    try {
        const {store,reviewClaim,attempt,negative,job}=f;
        const at=store.clock.now().toISOString();
        store.finishClaim(reviewClaim.id,'completed');
        job.steps.push({stage:'review',result:negative,workerId:attempt} as typeof job.steps[number]);
        const team=teamFor(store);
        expect(experiencePreview(store,team).result).toHaveLength(0);
        store.transaction(()=>recordReviewDecision(store.db,{project:store.project.id,id:attempt} as never,{
            version:1,at,disposition:'accepted',reason:'accepted-technical-review',verdict:'passed',citedInputIds:[],
            lookupSha256:null,unresolvedWrite:false,transition:{from:'review',to:'validate',status:'queued'},
        }));
        const hasReview=()=>experiencePreview(store,team).result.some(m=>m.assignment===attempt);
        expect(hasReview()).toBe(true);
        store.state.knowledge!.observedActions=[{assignmentId:attempt,result:'contradicted',id:'old'} as never];
        expect(hasReview()).toBe(false);
        reconcileExperience(store,team);
        expect(team.memories.some(m=>m.assignment===attempt)).toBe(false);
    } finally { f.close(); }
});
