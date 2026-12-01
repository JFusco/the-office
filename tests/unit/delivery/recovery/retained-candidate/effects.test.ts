import { afterEach, expect, test, vi } from 'vitest';
import { assess, interrupted } from './fixture';
import { cleanupFakes } from '../../support/fake-github';
import { priorMove } from '../../../../../server/delivery/stopped-card/board-write';
afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

test.each(['github-project-status','github-pr-metadata','github-merge','git-remote-branch-delete'])(
    'a later verified %s with unchanged refs or field stops a clean handoff', async operation => {
    const f = await interrupted();
    const original = priorMove(f.store, f.job, f.job.stoppedCard!, true)!;
    f.store.putEffect({...original, id: 'another-scoped-write', operation, target: f.job.prUrl, createdAt: f.job.staleDraftRefresh!.admittedAt});
    expect(await assess(f.store, f.job, f.head, f.execute)).toMatchObject({route: 'parked', reason: expect.stringMatching(/later publication or board Effect/)});
});
