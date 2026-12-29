import { afterEach, expect, test } from 'vitest';
import { writeFileSync, unlinkSync } from 'node:fs';
import { cleanupFakes } from '../../support/fake-github';
import { majorFixture } from './fixture';
afterEach(cleanupFakes);

test.each(['log', 'report', 'session', 'claim', 'result'])('changed %s stops even an approved merge', async kind => {
    const f = majorFixture();
    await f.gate(); await f.step(); await f.step();
    const [qa, review] = f.job.steps, workers = f.store.state.workLog!.filter(w => w.provider !== 'harness');
    if (kind === 'log') writeFileSync(qa.major!.root + '/before.json', 'replaced');
    if (kind === 'report') unlinkSync(review.result.evidence[0].path);
    if (kind === 'session') workers[1].sessionId = workers[0].sessionId;
    if (kind === 'claim') workers[1].claimId = workers[0].claimId;
    if (kind === 'result') review.result.evidence.pop();
    await expect(f.gate(true)).rejects.toThrow();
});
