import { afterEach, expect, test } from 'vitest';
import { HOLDS } from '../../../../server/office/config';
import { cleanupFakes } from '../support/fake-github';
import { TIP, wikiInventoryFixture } from '../support/wiki-inventory';

afterEach(cleanupFakes);

test.each(['target', 'attempt'])('a changed %s after admission cannot close the PR', async mode => {
    const f = await wikiInventoryFixture(); await f.mismatch();
    f.pr.base.sha = TIP; await f.observe();
    expect(f.job.status).toBe('queued');
    const baseline = f.state.mutations.length;
    if (mode === 'target') f.state.targetTip = '9'.repeat(40);
    else f.state.runs[0].run_attempt = 2;
    await f.pump();
    expect(f.wait()?.attempt).toBe(1);
    expect(f.wait()?.admitted).toBeUndefined();
    if (mode === 'target') expect(f.wait()).toMatchObject({ base: TIP, target: f.state.targetTip });
    expect(f.job.status).toBe('watching');
    expect(f.job.supersededWikiClose).toBeUndefined();
    expect(f.state.mutations).toHaveLength(baseline);
});

test.each(['success', 'failure'])('a displaced claimed read (%s) preserves the new job disposition', async mode => {
    const f = await wikiInventoryFixture(); await f.mismatch(); f.pr.base.sha = TIP; await f.observe();
    const writes = f.state.mutations.length;
    const updatedAt = '2026-11-26T08:17:00.000Z', stop = { kind: 'hold' as const, at: updatedAt };
    f.state.fail = (_p, args) => {
        if (args[1]?.includes('/git/trees/')) {
            Object.assign(f.job, { status: 'cancelled', detail: 'Retired by its new owner', updatedAt, stop });
            return mode === 'failure' ? 'Provider unavailable' : false;
        }
        return false;
    };
    await f.pump();
    expect(f.job).toMatchObject({ status: 'cancelled', detail: 'Retired by its new owner', updatedAt, stop });
    expect(f.redo().sameHead?.proof).toBeUndefined();
    expect(f.job.supersededWikiClose).toBeUndefined();
    expect(f.state.mutations).toHaveLength(writes);
});

test.each(['rerun', 'missing attempt'])('a contained first proof requires its selected attempt (%s)', async mode => {
    const f = await wikiInventoryFixture();
    f.pr.base.sha = TIP;
    await f.observe();
    expect(f.job.status).toBe('queued');
    const writes = f.state.mutations.length;
    if (mode === 'rerun') f.state.runs[0].run_attempt = 2;
    else delete f.state.runs[0].run_attempt;
    await f.pump();
    expect(f.job.status).toBe('watching');
    expect(f.job.supersededWikiClose).toBeUndefined();
    expect(f.redo().sameHead?.proof).toBeUndefined();
    expect(f.pr.state).toBe('open');
    expect(f.state.comments).toHaveLength(0);
    expect(f.state.mutations).toHaveLength(writes);
});

test('a later attempt cannot replace the attempt selected before the first mismatch', async () => {
    const f = await wikiInventoryFixture();
    await f.observe();
    expect(f.redo().run?.attempt).toBe(1);
    f.state.runs[0].run_attempt = 2;
    const writes = f.state.mutations.length;
    await f.pump();
    const claims = f.claims();
    await f.observe(); await f.pump();
    expect(f.job.status).toBe('watching');
    expect(f.redo().run?.attempt).toBe(1);
    expect(f.wait()).toBeUndefined();
    expect(f.claims()).toEqual(claims);
    expect(f.state.mutations).toHaveLength(writes);
});

test('a resumed tree read failure takes the ordinary retry route', async () => {
    const f = await wikiInventoryFixture(); await f.mismatch();
    f.pr.base.sha = TIP; await f.observe();
    const writes = f.state.mutations.length;
    f.state.fail = (_p, args) => args[1]?.includes('/git/trees/') ? 'HTTP 502: Bad Gateway' : false;
    await f.pump();
    expect(f.job).toMatchObject({ status: 'blocked', stop: { kind: 'transient' } });
    expect(f.job.detail).toContain('HTTP 502');
    expect(f.state.mutations).toHaveLength(writes);
    const claims = f.claims().length;
    f.state.fail = () => false;
    await Promise.all([f.observe(), f.observe()]); await f.pump();
    expect(f.claims()).toHaveLength(claims + 1);
    expect(f.pr.state).toBe('closed');
    expect(f.job.status).toBe('cancelled');
});

test('a settled Effect change invalidates only the unused admission', async () => {
    const f = await wikiInventoryFixture(); await f.mismatch();
    const wait = structuredClone(f.wait());
    f.pr.base.sha = TIP; await f.observe();
    const snapshot = f.wait()?.admitted?.effects;
    const original = f.store.getEffect(f.redo().effectId!)!;
    f.store.putEffect({ ...original, id: 'fixture-settled-write', operation: 'test-write', status: 'verified' });
    const writes = f.state.mutations.length;
    await f.pump();
    expect(f.job.status).toBe('watching');
    expect(f.wait()).toEqual(wait);
    expect(f.state.mutations).toHaveLength(writes);
    const claims = f.claims().length;
    await Promise.all([f.observe(), f.observe()]);
    expect(f.job.status).toBe('queued');
    expect(f.wait()?.admitted?.effects).not.toBe(snapshot);
    await f.pump();
    expect(f.claims()).toHaveLength(claims + 1);
    expect(f.job.status).toBe('cancelled');
});

test.each([
    ['ticket', 'aligned'], ['ticket', 'divergent'], ['ticket', 'changed ledger'], ['ticket', 'different stop'],
    ['PR', 'aligned'], ['PR', 'divergent'],
])('a %s hold during a resumed proof (%s)', async (subject, mode) => {
    const f = await wikiInventoryFixture(); await f.mismatch();
    f.pr.base.sha = TIP; await f.observe();
    const key = subject === 'PR' ? `GH-${f.job.pr}` : f.job.key;
    const previous = HOLDS[key], writes = f.state.mutations.length, count = f.claims().length;
    f.state.fail = (_p, args) => {
        if (args[1]?.includes('/git/trees/')) HOLDS[key] = 'Fixture hold during inventory proof';
        return false;
    };
    try {
        await f.pump();
        expect(f.job).toMatchObject({ status: 'blocked', stop: { kind: 'hold' } });
        expect(f.job.detail).toBe(`Error: ${key} is held: Fixture hold during inventory proof`);
        expect(f.wait()?.admitted).toMatchObject({ claim: f.claims().at(-1), hold: f.job.detail });
        await f.observe(); await f.pump();
        expect(f.job.status).toBe('blocked');
        expect(f.claims()).toHaveLength(count + 1);
        expect(f.state.mutations).toHaveLength(writes);

        delete HOLDS[key]; f.state.fail = () => false;
        if (mode === 'divergent') f.pr.base.sha = 'b'.repeat(40);
        if (mode === 'changed ledger') {
            const effect = f.store.getEffect(f.redo().effectId!)!;
            f.store.putEffect({ ...effect, id: 'intervening-settled-write', status: 'verified' });
        }
        if (mode === 'different stop') f.job.detail = 'Held by another owner';
        await Promise.all([f.observe(), f.observe()]);
        if (mode === 'changed ledger' || mode === 'different stop') {
            expect(f.job.status).toBe('blocked');
            expect(f.claims()).toHaveLength(count + 1);
            expect(f.state.mutations).toHaveLength(writes);
            return;
        }
        if (mode === 'divergent') {
            expect(f.job.status).toBe('watching');
            expect(f.wait()?.admitted).toBeUndefined();
            await f.observe(); await f.pump();
            expect(f.claims()).toHaveLength(count + 1);
            f.pr.base.sha = TIP;
            await f.observe();
        }
        expect(f.job.status).toBe('queued');
        expect(f.state.mutations).toHaveLength(writes);
        await f.pump();
        expect(f.claims()).toHaveLength(count + 2);
        expect(f.job.status).toBe('cancelled');
        expect(f.pr.state).toBe('closed');
    } finally {
        if (previous === undefined) delete HOLDS[key];
        else HOLDS[key] = previous;
    }
});
