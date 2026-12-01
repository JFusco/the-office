import { afterEach, expect, test } from 'vitest';
import { randomUUID } from 'node:crypto';
import { resolve } from 'node:path';
import { writeFileSync } from 'node:fs';
import { fakeGitHub, cleanupFakes } from '../../support/fake-github';
import { failedWriter, assess } from './fixture';
afterEach(cleanupFakes);

test('partial coverage by other PRs supplies no original proposal or completion on the stopped implementation', async () => {
    const f = fakeGitHub(34, {onDisk: true}), job = f.candidate({stage: 'implement'});
    const failure = 'Error: The original worker PR proposal filename is required';
    Object.assign(job, {id: randomUUID(), status: 'blocked', pr: 0, existingPR: false, head: '', candidateBase: '1'.repeat(40), steps: [], detail: failure});
    job.admission!.jobId = job.id;
    const claim = f.store.claimWork({projectId: f.store.project.id, kind: 'delivery', id: job.id}, 'original','implement','delivery')!;
    const {id, outputs} = failedWriter(f.store, job, claim, failure);
    writeFileSync(resolve(outputs,'overlap-review.json'), JSON.stringify({prs: [61,62], coverage: 'partial'}));
    f.store.finishClaim(claim.id,'completed');
    f.store.save();
    const {store,delivery} = f.reopen(), current = delivery.jobs.find(j => j.id === job.id)!;
    expect(await assess(store, current, job.candidateBase!, f.execute)).toMatchObject({route:'parked',
        writer:{id, status:'failed'}, reason: expect.stringMatching(/original worker PR proposal/)});
    expect(current.steps).toHaveLength(0);
    expect(current.pr).toBe(0);
});
