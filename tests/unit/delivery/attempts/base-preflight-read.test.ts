import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../support/fake-github';
import { basePreflightFixture, HTTP499 } from '../support/base-preflight';

afterEach(cleanupFakes);

test('the second card read witnesses a pre-worker failure after no write or a settled issue card move', async () => {
    for (const alreadyCorrect of [true, false]) {
        const o = basePreflightFixture();
        if (!alreadyCorrect) o.f.state.cards[0].status = 'ready';
        await o.pump();
        expect(o.job.detail).toContain(HTTP499);
        expect(o.worker).not.toHaveBeenCalled();
        expect(o.job.stop?.basePreflight?.kind).toBe('board');
        expect(!!o.job.stop?.basePreflight?.settledBoard).toBe(!alreadyCorrect);
        expect(o.f.state.mutations.length).toBe(alreadyCorrect ? 0 : 1);
        o.tick();
        expect(o.job.retry?.nextAt).toBeTruthy();
    }
});

test.each(['mutation', 'readback', 'worker'] as const)('a %s 499 never proves a preflight stop', async location => {
    const o = basePreflightFixture();
    o.controls.failCard = false;
    if (location !== 'worker') o.f.state.cards[0].status = 'ready';
    let wrote = false;
    o.controls.before = ({ item, mutation }) => {
        if (mutation) { wrote = true; if (location === 'mutation') throw new Error(HTTP499); }
        if (!mutation && item && wrote && location === 'readback') throw new Error(HTTP499);
    };
    o.controls.workerError = HTTP499;
    await o.pump();
    expect(o.job.detail).toContain(HTTP499);
    expect(o.job.stop?.basePreflight).toBeUndefined();
    expect(o.job.stop?.kind).toBe(location === 'worker' ? 'transient' : 'uncertain-effect');
    o.tick();
    expect(o.job.retry?.nextAt).toBeFalsy();
});

test('owner drift during the original failed read cannot certify the new owner or overwrite a replacement record', async () => {
    for (const replace of [false, true]) {
        const o = basePreflightFixture();
        o.controls.before = ({ item }) => {
            if (item !== 'pr-card') return;
            if (replace) o.store.state.coordination!.jobs![0] = { ...o.job, status: 'cancelled', detail: 'Replacement' };
            else o.job.admittedAssignees = ['new-owner'];
        };
        await o.pump(); o.tick();
        const live = o.store.state.coordination!.jobs![0];
        expect(live.stop?.basePreflight).toBeUndefined();
        expect(live.retry).toBeUndefined();
        expect(live.status).toBe(replace ? 'cancelled' : 'blocked');
    }
});
