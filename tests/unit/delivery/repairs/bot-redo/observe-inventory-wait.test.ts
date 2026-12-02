import { afterEach, expect, test } from 'vitest';
import { BASE, cleanupFakes } from '../../support/fake-github';
import { H1, H2 } from '../../support/fake-bot-pr';
import { PAGE, TIP, wikiInventoryFixture } from '../../support/wiki-inventory';

afterEach(cleanupFakes);

test('a stale numbered inventory remains one watching job through polls and store restart', async () => {
    const f = await wikiInventoryFixture(true);
    // Keep a real prior stop, its board return, comment, request and verified provider receipts.
    f.job.status = 'blocked'; f.job.detail = 'Earlier containment stop';
    f.job.stop = { kind: 'unclassified', at: f.store.clock.now().toISOString() };
    await f.pump();
    f.job.status = 'watching'; await f.pump();
    expect(f.job.stoppedCard?.phase).toBe('released');
    expect(f.state.comments).toHaveLength(1);
    await f.mismatch();
    const saved = { job: f.job.id, adoption: f.adoption.id, pr: 200, head: H1, effect: f.redo().effectId, run: f.state.runs[0].id,
        attempt: 1, base: BASE, target: TIP };
    expect(f.wait()).toEqual(saved);
    const history = () => ({ claims: f.claims(), requests: structuredClone(f.store.state.coordination!.requests),
        effects: f.store.db.prepare('SELECT id,body FROM effects ORDER BY id').all(), comments: structuredClone(f.state.comments),
        mutations: structuredClone(f.state.mutations), stoppedCard: structuredClone(f.job.stoppedCard) });
    const before = history();
    for (const stage of ['same', 'restart', 'still divergent']) {
        if (stage === 'restart') f.restart();
        if (stage === 'still divergent') f.state.targetTip = '9'.repeat(40);
        await f.observe(); await f.pump();
        expect(f.wait()).toEqual(saved);
        expect(f.job.status).toBe('watching');
        expect(f.job.stop).toBeUndefined();
        expect(history()).toEqual(before);
    }
});

test.each(['initial PR', 'run', 'target', 'missing attempt', 'later attempt', 'approval', 'human policy', 'other executor'])(
    '%s cannot admit or stop the waiting job', async mode => {
        const f = await wikiInventoryFixture(); await f.mismatch();
        const before = f.claims(), writes = f.state.mutations.length, wait = structuredClone(f.wait());
        f.pr.base.sha = TIP;
        if (mode === 'missing attempt') delete f.state.runs[0].run_attempt;
        if (mode === 'later attempt') f.state.runs[0].run_attempt = 2;
        if (mode === 'approval') f.job.mergeApprovalRequired = true;
        if (mode === 'human policy') f.store.project.provider = 'azure';
        if (mode === 'other executor') f.store.claimWork({ projectId: f.store.project.id, kind: 'delivery', id: f.job.id }, 'competitor', 'merge');
        f.state.fail = (_p, args) => (mode === 'initial PR' && args[1]?.endsWith('/pulls/200') ||
            mode === 'run' && args[1]?.includes('/actions/runs/') || mode === 'target' && args[1]?.includes('/git/ref/heads/')) ? 'Read unavailable' : false;
        await f.observe(); await f.pump();
        expect(f.wait()).toEqual(wait);
        expect(f.job.status).toBe('watching'); expect(f.job.stop).toBeUndefined();
        expect(f.claims().length).toBe(before.length + Number(mode === 'other executor'));
        expect(f.state.mutations).toHaveLength(writes);
    });

test.each(['contained', 'different'])('alignment admits one fresh proof for a %s tree', async mode => {
    const f = await wikiInventoryFixture(); await f.mismatch();
    const baseline = f.claims().length, calls = f.state.calls.length;
    f.pr.base.sha = TIP;
    if (mode === 'different') f.state.trees[TIP].tree[0].sha = H2;
    await Promise.all([f.observe(), f.observe()]); await f.observe();
    expect(f.job.status).toBe('queued');
    expect(f.wait()?.admitted?.aligned).toBe(TIP);
    await f.pump(); await f.observe();
    expect(f.claims()).toHaveLength(baseline + 1);
    expect(f.state.calls.slice(calls).some(c => c.includes('/pulls/200/files?'))).toBe(true);
    expect(f.state.calls.slice(calls).some(c => c.includes(`/git/trees/${TIP}`))).toBe(true);
    expect(f.wait()).toBeUndefined();
    expect(f.writes().filter(w => w.target.endsWith('/dispatches'))).toHaveLength(1);
    if (mode === 'different') { expect(f.redo().sameHead?.proof).toContain(PAGE); expect(f.pr.state).toBe('open'); }
    else { expect(f.pr.state).toBe('closed'); expect(f.state.issue.state).toBe('closed'); expect(f.job.status).toBe('cancelled'); }
});

test('qualified new head follows the ordinary redo replacement path', async () => {
    const f = await wikiInventoryFixture(); await f.mismatch();
    f.publish(H2, { checks: 'pass' }); await f.observe();
    expect(f.redo().settled?.replacement).toBe(H2);
    expect(f.job.head).toBe(H2);
    expect(f.job.status).toBe('queued');
});
