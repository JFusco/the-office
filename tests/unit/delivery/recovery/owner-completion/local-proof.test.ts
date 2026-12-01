import { afterEach, expect, test } from 'vitest';
import { closingPull } from '../../../../../server/delivery/recovery/owner-completion/closing-pull';
import { localProof } from '../../../../../server/delivery/recovery/owner-completion/local-proof';
import { cleanupFakes } from '../../support/fake-github';
import { closedImplementation } from './fixture';

afterEach(cleanupFakes);

test.each(['uncertain write','Office merge','dispatched rejection','active claim'])('stops for %s across subject identities', async fault => {
    const {f,job,work} = closedImplementation(), pull = (await closingPull(f.delivery,job))!;
    const key = {projectId:f.store.project.id,kind:'delivery' as const,id:'different-job'};
    if (fault === 'active claim') f.store.claimWork({...key,id:'ticket:' + job.key},'other','implement','delivery');
    else f.store.putEffect({id:'protect',work:key,attemptId:fault === 'Office merge' ? 'other' : work.id,
        operation:fault === 'Office merge' ? 'github-merge' : 'github-issue-comment',target:pull.url,authorization:'office-harness',
        payload:{},expectedState:{},status:fault === 'Office merge' ? 'verified' : fault === 'uncertain write' ? 'uncertain' : 'rejected',
        createdAt:work.startedAt,dispatchedAt:work.startedAt,verifiedAt:'',receipt:null,error:'',elapsedMs:null});
    expect(() => localProof(f.delivery,job,pull,() => new Map())).toThrow(/protect|claim/i);
});
