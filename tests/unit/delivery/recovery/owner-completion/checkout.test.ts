import { afterEach, expect, test } from 'vitest';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { ownerCompletionCheckout } from '../../../../../server/delivery/recovery/owner-completion/checkout';
import { cleanupFakes } from '../../support/fake-github';
import { closedImplementation } from './fixture';

afterEach(cleanupFakes);

test.each(['replacement clone','moved registration'])('protects the original checkout after a %s', async fault => {
    const {f,job,registry} = closedImplementation();
    if (fault === 'replacement clone') registry.admin = resolve(job.worktree,'.git');
    else {
        registry.worktree = resolve(f.repo,'moved');
        mkdirSync(registry.worktree);
    }
    await expect(ownerCompletionCheckout(f.delivery, job, {head:job.candidateBase!, branch:job.branch, worktree:job.worktree}))
        .rejects.toThrow(/original repository worktree registry|original linked-worktree registration/);
    expect(f.state.mutations).toEqual([]);
});
