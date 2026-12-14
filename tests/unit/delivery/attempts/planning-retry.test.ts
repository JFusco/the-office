import { afterEach, expect, test } from 'vitest';
import { deliveryRetryDecision } from '../../../../server/delivery/attempts/delivery-retry';
import { readRetryPending, reconcileReadRetries } from '../../../../server/scheduling/read-retries';
import { cleanupFakes, HEAD } from '../support/fake-github';
import { planningFixture } from '../support/planning-fixture';

afterEach(cleanupFakes);

const failure = 'gh exited 1: gh: HTTP 499';

test('a transient Lead failure keeps the planning stop without a timer or worker replay', async () => {
    const f = planningFixture();
    await f.step();
    expect(f.job).toMatchObject({ stage: 'review', head: '', status: 'queued' });
    f.run.mockRejectedValueOnce(new Error(failure));
    await f.step();
    expect(f.run.mock.calls[1][3].stage).toBe('plan-review');
    expect(f.job).toMatchObject({ status: 'blocked', detail: 'Error: ' + failure, stop: { kind: 'transient' } });
    const original = structuredClone(f.job), now = new Date(f.job.stop!.at);
    expect(deliveryRetryDecision(f.delivery.store, f.job, now).state).toBe('ineligible');
    expect(readRetryPending(f.job, now)).toBe(false);
    reconcileReadRetries(f.delivery.store, now);
    expect(f.job.retry?.nextAt).toBeFalsy();
    reconcileReadRetries(f.delivery.store, new Date(+now + 24 * 60 * 60 * 1000));
    expect(f.job).toEqual(original);
    expect(f.run).toHaveBeenCalledTimes(2);
});

test('after approval a pruned writer log cannot authorize retry until source review has a candidate', async () => {
    const f = planningFixture();
    await f.step();
    await f.step();
    expect(f.job).toMatchObject({ stage: 'implement', status: 'queued' });
    const { store } = f.delivery, now = store.clock.now();
    store.state.workLog = [];
    f.job.status = 'blocked';
    f.job.detail = 'Error: ' + failure;
    f.job.stop = { kind: 'transient', at: now.toISOString() };
    reconcileReadRetries(store, now);
    expect(f.job.retry?.nextAt).toBeFalsy();
    f.job.stage = 'review';
    f.job.head = HEAD;
    f.job.steps.push({ stage: 'implement', result: { ...f.proposal, outcome: 'passed', commit: HEAD, findings: [] } });
    expect(readRetryPending(f.job, now)).toBe(true);
    reconcileReadRetries(store, now);
    expect(f.job.retry).toMatchObject({ attempts: 0, binding: { mode: 'read', head: HEAD } });
    reconcileReadRetries(store, new Date(f.job.retry!.nextAt));
    expect(f.job).toMatchObject({ status: 'queued', retry: { attempts: 1 } });
});
