import { afterEach, expect, test } from 'vitest';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { retireStartedImplementations } from '../../../../../server/delivery/recovery/owner-completion/observe';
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
    await retireStartedImplementations(f.delivery);
    expect(job.status).toBe('blocked');
    expect(job.ownerCompletionWait?.detail).toMatch(/original repository worktree registry|original linked-worktree registration/);
    expect(job.steps).toEqual([]);
    expect(f.state.mutations).toEqual([]);
});
