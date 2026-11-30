import { afterEach, expect, test, vi } from 'vitest';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import { checkPublishedRefs } from '../../../../../server/delivery/recovery/unsent-draft/published-refs';
import { cleanupFakes } from '../../support/fake-github';
import { reviewedDraft } from '../stale-draft/reviewed-draft-fixture';
import { interruptReviewMove } from './review-lane-fixture';
import type { Execute } from '../../../../../server/delivery/publication/original-git';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

test.each(['old','authorized'] as const)('a push can leave the %s PR base observation through a persisted restart', async snapshot => {
    const f = await reviewedDraft('progress', { onDisk:true });
    await f.stage(); await f.stage();
    const execute: Execute = async (program,args,options) => {
        const result = await f.execute(program,args,options);
        if (snapshot === 'authorized' && program === 'git' && args[0] === 'push') f.state.prs[0].base.sha = f.input.target;
        return result;
    };
    const interrupted = await interruptReviewMove(f, new GitHubDelivery(f.store,f.engine,execute), true);
    await f.admit(interrupted.store);
    const delivery = new GitHubDelivery(interrupted.store,interrupted.engine,execute);
    await claimedDelivery(interrupted.store, interrupted.job, () => delivery.step(interrupted.job),false);
    expect(interrupted.job.stage,interrupted.job.detail).toBe('prepare-pr');
    expect(interrupted.writes()).toBe(1);
    expect(interrupted.pushes()).toBe(1);
});

test('matching provider refs cannot substitute for a verified original push',async () => {
    const f=await reviewedDraft('progress');
    await f.stage(); await f.stage();
    f.state.remote[f.job.branch]=f.job.head;
    f.state.prs[0].head.sha=f.job.head;
    f.state.prs[0].base.sha=f.input.target;
    await expect(checkPublishedRefs(f.store,f.job,f.execute)).rejects.toThrow('verified candidate push');
});
