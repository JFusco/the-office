import { afterEach, expect, test } from 'vitest';
import { dispositionFixture, episode } from './fixture';
import { stoppedCoverage } from '../../../../server/incidents/stopped-coverage';
import { stoppedRecord } from '../../../../server/incidents/sources/stopped-record';
import { dispositionAction } from '../../../../server/operations/checkpoint-disposition/receipt';
import { workKey } from '../../../../src/contracts/work';

const cleanups: (() => void)[] = [];
function fixture() {
    const f = dispositionFixture();
    cleanups.push(f.close);
    return f;
}
afterEach(() => cleanups.splice(0).forEach(close => close()));

test('the real operations scheduler commits one receipt and resolves the same alert across a restart', async () => {
    const f = fixture(), before = structuredClone(f.checkpoint()), action = structuredClone(f.action());
    const responses = await Promise.all([f.post(), f.post()]);
    expect(responses.map(r => r?.status)).toEqual([202, 202]);
    expect(await responses[0]!.json()).toEqual(await responses[1]!.json());
    expect(f.requests()).toHaveLength(1);
    expect(f.store.db.prepare("SELECT COUNT(*) AS n FROM admissions WHERE kind='request'").get()).toMatchObject({ n: 1 });
    await f.pump();
    const { disposition, ...kept } = f.checkpoint();
    expect(kept).toEqual(before);
    expect(disposition).toMatchObject({ requestId: f.requests()[0].id, kind: 'pre-admission-checkpoint' });
    expect(f.action()).toMatchObject({ ...action, status: 'resolved', updatedAt: disposition!.at });
    f.requests()[0].status = 'working';
    f.advance();
    f.reopen();
    expect(f.requests()[0].status).toBe('interrupted');
    const readback = await f.post();
    expect(readback?.status).toBe(200);
    expect((await readback!.json()).receipt).toEqual(disposition);
    f.store.emit('fixture-refresh', 'Unrelated refresh');
    expect(f.action().updatedAt).toBe(disposition!.at);
    expect(f.store.retainedEventIds('checkpoint-disposed-before-admission', before.id,
        'Morgan’s original checkpoint stopped before maintenance admission. Its PM alert was resolved.')).toHaveLength(1);
    expect(f.items().find(item => item.work.id === f.requests()[0].id)?.eligibility.state).toBe('terminal');
    f.store.state.paused = true;
    const progression = [...f.items(), ...f.items('delivery')];
    expect([...stoppedCoverage({ projectId: f.project.id, state: f.store.state, progression }, [], [], new Set())]).toEqual([]);
    for (const { work, stage } of progression.filter(item => [f.checkpoint().id, f.requests()[0].id].includes(item.work.id)))
        expect(stoppedRecord(f.store.state, work, stage)?.standing).toBe('ignored');
    expect(f.execute).not.toHaveBeenCalled();
});

test.each([
    ['no exact selector', (f: ReturnType<typeof fixture>) => f.post('')],
    ['duplicate selector', (f: ReturnType<typeof fixture>) => f.post('project=fixture&project=fixture')],
    ['wrong selector', (f: ReturnType<typeof fixture>) => f.post('project=brain')],
    ['wrong digest', (f: ReturnType<typeof fixture>) => f.post('project=fixture', { ...f.body, checkpointSha256: 'a'.repeat(64) })],
])('refuses %s before queueing', async (_label, post) => {
    const f = fixture();
    await expect(post(f)).rejects.toThrow();
    expect(f.requests()).toEqual([]);
});

test.each([
    ['a foreign coverage database', (f: ReturnType<typeof fixture>) => { f.evidence.database += '.foreign'; f.authorize(); }],
    ['a malformed occupied receipt', (f: ReturnType<typeof fixture>) => { Object.assign(f.checkpoint(), { disposition: {} }); }],
    ['a current hold', (f: ReturnType<typeof fixture>) => { f.custody.hold = 'held'; f.authorize(); }],
    ['a misrouted alert', (f: ReturnType<typeof fixture>) => { f.action().ticket = 'GH-12'; }],
    ['a missing alert', (f: ReturnType<typeof fixture>) => { f.store.state.outbox = []; }],
    ['an unlinked run', (f: ReturnType<typeof fixture>) => {
        f.store.state.maintenance = { lastDaily: '', lastWeekly: '', ledger: '', runs: [{
            id: 'unlinked', requestedAt: episode.startedAt, startedAt: '', endedAt: '', status: 'queued', weekly: false, stage: 'follow-up', error: '', steps: [],
        }] };
    }],
    ['an original claim', (f: ReturnType<typeof fixture>) => {
        const claim = f.store.claimWork({ projectId: f.project.id, kind: 'checkpoint', id: f.checkpoint().id }, 'fixture', 'checkpoint')!;
        f.store.finishClaim(claim.id, 'completed');
    }],
    ['an original timing without a claim', (f: ReturnType<typeof fixture>) => {
        const key = workKey({ projectId: f.project.id, kind: 'checkpoint', id: f.checkpoint().id });
        f.store.db.prepare('INSERT INTO queue_timings VALUES(?,?,?)').run('missing-claim', key, '{}');
    }],
    ['a dispatch event without a claim', (f: ReturnType<typeof fixture>) => {
        f.store.emit('work-claimed', 'checkpoint claimed by the scheduler.', undefined, f.checkpoint().id);
        for (let i = 0; i < 101; i++) f.store.emit('fixture-noise', 'Later event');
    }],
])('refuses %s even though the checkpoint has no run ID', async (_label, arrange) => {
    const f = fixture();
    arrange(f);
    await expect(f.post()).rejects.toThrow();
    expect(f.requests()).toEqual([]);
    expect(f.execute).not.toHaveBeenCalled();
});

test('a refresh retains the refusal before it normalizes a changed alert', async () => {
    const f = fixture();
    expect((await f.post())?.status).toBe(202);
    f.action().maintenanceReadback = 'original-vendor';
    f.store.emit('fixture-poll', 'Persisted outbox refresh');
    expect(f.action().maintenanceReadback).toBeUndefined();
    expect(f.requests()[0].checkpointDispositionRefusal).toBeTruthy();
    f.reopen();
    expect(f.items().find(item => item.stage === dispositionAction)?.eligibility.state).toBe('blocked');
    await expect(f.post()).rejects.toThrow('alert changed');
    await f.pump();
    expect(f.checkpoint().disposition).toBeUndefined();
    expect(f.action().status).toBe('open');
});

test('a reopened queued request with only an embedded timing is skipped', async () => {
    const f = fixture();
    await f.post();
    f.requests()[0].timing = [{ stage: dispositionAction, enqueuedAt: episode.requestedAt,
        readyAt: episode.startedAt, claimedAt: episode.endedAt, queueMs: 1000 }];
    f.reopen();
    await expect(f.post()).rejects.toThrow('dispatch evidence');
    expect(f.items().find(item => item.stage === dispositionAction)?.eligibility.state).toBe('blocked');
    await f.pump();
    expect(f.store.activeClaims()).toEqual([]);
    expect(f.checkpoint().disposition).toBeUndefined();
});

test('a custody change after selection cannot acquire the claim', async () => {
    const f = fixture();
    await f.post();
    const selection = f.items();
    expect(selection.find(item => item.stage === dispositionAction)?.eligibility.state).toBe('runnable');
    f.custody.version = 'custody-2';
    f.authorize();
    const scheduler = new (await import('../../../../server/scheduling/scheduler')).Scheduler(
        (await import('../../../../server/office/projects')).officeCapacity(), f.clock, 'operations',
    );
    await scheduler.pump([{ store: f.store, items: selection }]);
    expect(f.store.db.prepare('SELECT 1 FROM work_claims').all()).toEqual([]);
    expect(f.checkpoint().disposition).toBeUndefined();
    expect(f.action().status).toBe('open');
});

test('a receipt naming an unrelated stored request cannot resolve the actual alert', async () => {
    const f = fixture();
    await f.post();
    const prior = structuredClone(f.action());
    await f.pump();
    const receipt = structuredClone(f.checkpoint().disposition!);
    const request = f.requests()[0];
    request.action = 'retire-incomplete-history';
    f.store.state.outbox = [prior];
    f.store.emit('operation-finished', 'A later operation was refused.');
    expect(f.action().status).toBe('open');
    f.reopen();
    expect(f.action().status).toBe('open');
    expect(f.checkpoint().disposition).toEqual(receipt);
    await expect(f.post()).rejects.toThrow('does not match');
});

test('a mixed-action duplicate invalidates receipt standing before projection reopens the alert', async () => {
    const f = fixture();
    await f.post();
    await f.pump();
    const request = f.requests()[0];
    request.status = 'interrupted';
    f.requests().push({ ...request, action: 'retire-incomplete-history' });
    const assertStopped = (kind: 'checkpoint' | 'reconciliation', id: string) => {
        const item = [...f.items(), ...f.items('delivery')].find(item => item.work.kind === kind && item.work.id === id)!;
        expect(item.eligibility.state).not.toBe('terminal');
        expect(stoppedRecord(f.store.state, item.work, item.stage)?.standing).toBe('stopped');
    };
    expect(f.action().status).toBe('resolved');
    assertStopped('checkpoint', f.checkpoint().id);
    assertStopped('reconciliation', request.id);
    await expect(f.post()).rejects.toThrow('does not match');
    f.store.emit('fixture-refresh', 'Persisting ordinary projection after a request collision.');
    expect(f.action().status).toBe('open');
});
