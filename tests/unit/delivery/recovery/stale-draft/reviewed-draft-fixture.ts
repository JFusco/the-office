import type { FixtureIdentity } from '../../support/marker-publication';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { staleDraft } from './fixture';
import { saveWorker } from './worker';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import { bindRefreshClaim, verifyRefreshStage } from '../../../../../server/delivery/recovery/stale-draft/claim';
import { acceptRefreshStage } from '../../../../../server/delivery/recovery/stale-draft/accept';
import { freshStageResult } from '../../support/fresh-stage-result';

export async function reviewedDraft(sourceLane = 'review', options: { onDisk?: boolean; identity?: FixtureIdentity } = {}) {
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
