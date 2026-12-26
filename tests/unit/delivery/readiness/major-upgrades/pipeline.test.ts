import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { majorFixture } from './fixture';

vi.mock('../../../../../server/delivery/readiness/publisher-wait', () => ({ publisherWait: async () => undefined }));
afterEach(cleanupFakes);

test('a signed green major visits QA and Lead via the scheduled stages before any merge write', async () => {
    const f = majorFixture(), { job, delivery, store, pr } = f;
    const bot = { id: 351979519, login: 'pin-courier[bot]' };
    job.mergeAuthorization = { head: job.head, at: store.clock.now().toISOString() } as typeof job.mergeAuthorization;
    Object.assign(pr, { user: bot });
    Object.assign(pr.base, { repo: pr.head.repo });
    const execute = delivery.execute, api = delivery.api;
    delivery.execute = async (program, args, opts) => {
        if (program === 'gh' && args[1].includes('/pulls/200/commits')) return JSON.stringify([[{
            sha: job.head, author: bot, committer: { login: 'web-flow' },
            commit: { message: 'bump vite\n\nOffice-Update-Type: major', verification: { verified: true } },
        }]]);
        return execute(program, args, opts);
    };
    delivery.api = async path => {
        if (path.includes('/check-runs')) return { total_count: 1, check_runs: [
            { id: 1, head_sha: job.head, status: 'completed', conclusion: 'success' }] };
        if (path.endsWith('/status')) return { sha: job.head, state: 'pending', total_count: 0, statuses: [] };
        return api(path);
    };
    await claimedDelivery(store, job, () => delivery.merge(job));
    expect(job.stage).toBe('validate');
    await claimedDelivery(store, job, () => delivery.step(job));
    expect(job.stage, job.detail).toBe('lead-pr');
    await claimedDelivery(store, job, () => delivery.step(job));
    expect(job.stage, job.detail).toBe('merge');
    expect(job.steps.map(s => s.stage)).toEqual(['major-checks', 'major-review']);
    expect(job.mergeAttempt).toBeUndefined();
});
