import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';
import { readAttemptedStop } from '../../../../server/delivery/stopped-card/read-attempted-stop';
afterEach(cleanupFakes);
test('a protected stop with pending local card work makes no fresh write', async () => {
    const f = fakeGitHub(),
        job = f.candidate();
    job.stoppedCard = { id: 'stop', repository: f.store.project.repository, phase: 'pending' } as any;
    await readAttemptedStop(
        f.store,
        async () => {
            throw Error('unexpected provider call');
        },
        job
    );
    expect(job.stoppedCard!.phase).toBe('pending');
});
