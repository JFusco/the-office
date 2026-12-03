import { join } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { dispositionFixture, episode } from './fixture';
import { currentOutbox } from '../../../../server/conversations/current-outbox';
import { canonicalDigest } from '../../../../server/github/identity/route-entry';
import { stoppedCoverage } from '../../../../server/incidents/stopped-coverage';
import { stoppedRecord } from '../../../../server/incidents/sources/stopped-record';
import { applyCheckpointDisposition } from '../../../../server/operations/checkpoint-disposition/operation';
import { checkpointDispositionReceipt, dispositionAction } from '../../../../server/operations/checkpoint-disposition/receipt';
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
    const committed = join(f.root, 'receipt-commit.sqlite');
    let statusAtCommit: string | undefined;
    f.store.listeners.add(event => {
        if (event.kind !== 'checkpoint-disposed-before-admission') return;
        statusAtCommit = f.requests()[0].status;
        f.store.db.prepare('VACUUM INTO ?').run(committed);
    });
    await f.pump();
    expect(statusAtCommit).toBe('working');
    expect(f.requests()[0].status).toBe('completed');
    const { disposition, ...kept } = f.checkpoint();
    expect(kept).toEqual(before);
    expect(disposition).toMatchObject({ requestId: f.requests()[0].id, kind: 'pre-admission-checkpoint' });
    expect(f.action()).toMatchObject({ ...action, status: 'resolved', updatedAt: disposition!.at });
    f.advance();
    f.reopenFrom(committed);
    expect(f.requests()[0].status).toBe('interrupted');
    const readback = await f.post();
    expect(readback?.status).toBe(200);
    expect((await readback!.json()).receipt).toEqual(disposition);
    expect(() => f.entry().conversations.enqueue({
        id: crypto.randomUUID(), role: 'pm', actionId: action.id, body: 'Please review this stopped checkpoint.',
    })).toThrow('already resolved');
    applyCheckpointDisposition(f.store, f.requests()[0]);
    expect(f.requests()[0].status).toBe('interrupted');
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

test('a different case cannot replace an already queued disposition across restart', async () => {
    const f = fixture(), alert = structuredClone(f.action());
    const accepted = await f.post();
    expect(accepted?.status).toBe(202);
    const request = structuredClone(f.requests()[0]);
    expect(await accepted!.json()).toMatchObject({ id: request.id });
    await expect(f.post(undefined, { ...f.body, caseId: 'a-different-case' }))
        .rejects.toThrow('A conflicting disposition intent already exists');

    f.reopen();
    expect(f.requests()).toEqual([request]);
    expect(f.requests()[0]).toMatchObject({ status: 'queued', checkpointDisposition: { intent: { caseId: f.body.caseId } } });
    expect(f.store.db.prepare("SELECT ref FROM admissions WHERE kind='request'").all()).toEqual([{ ref: request.id }]);
    expect(f.store.db.prepare("SELECT 1 FROM events WHERE json_extract(body,'$.kind')='checkpoint-disposition-queued'").all())
        .toHaveLength(1);
    expect(f.action()).toEqual(alert);
    expect(f.checkpoint().disposition).toBeUndefined();
    expect(f.execute).not.toHaveBeenCalled();
});

test.each(['unchanged', 'edited resolved successor', 'edited open alert'] as const)(
    'repository A to B to A preserves receipt standing only for an unchanged alert (%s)',
    async edit => {
        const f = fixture(), originalAlert = structuredClone(f.action());
        expect((await f.post())?.status).toBe(202);
        expect(f.requests()[0].checkpointDisposition?.repository).toBe(f.project.repository);
        await f.pump();
        const receipt = structuredClone(f.checkpoint().disposition);
        expect(receipt?.repository).toBe(f.project.repository);
        f.reopen();
        const readback = await f.post();
        expect(readback?.status).toBe(200);
        expect((await readback!.json()).receipt).toEqual(receipt);
        expect(f.action().status).toBe('resolved');

        f.advance();
        if (edit === 'edited resolved successor') f.action().createdAt = episode.startedAt;
        f.reopen({ ...f.project, repository: 'fixture/other-repository' });
        expect(f.store.state.project?.id).toBe(f.project.id);
        expect(f.store.state.project?.repository).toBe('fixture/other-repository');
        expect(f.action().status).toBe('open');
        if (edit === 'unchanged') expect(f.action()).toEqual(originalAlert);
        if (edit === 'edited resolved successor') expect(f.action().createdAt).toBe(episode.startedAt);
        expect(checkpointDispositionReceipt(f.store.state, f.checkpoint())).toBeUndefined();
        await expect(f.post()).rejects.toThrow('recorded disposition does not match');
        expect(() => applyCheckpointDisposition(f.store, f.requests()[0])).toThrow('missing or ambiguous');
        expect(f.checkpoint().disposition).toEqual(receipt);
        expect(f.items('delivery').find(item => item.work.id === f.checkpoint().id)?.eligibility.state).toBe('blocked');
        if (edit === 'edited open alert') f.action().createdAt = episode.startedAt;

        f.advance();
        f.reopen();
        if (edit === 'unchanged') {
            const returned = await f.post();
            expect(returned?.status).toBe(200);
            expect((await returned!.json()).receipt).toEqual(receipt);
            expect(f.action()).toEqual({ ...originalAlert, status: 'resolved', updatedAt: receipt!.at });
        } else {
            await expect(f.post()).rejects.toThrow('recorded disposition does not match');
            expect(f.action()).toMatchObject({ status: 'open', createdAt: episode.startedAt });
        }
        expect(f.checkpoint().disposition).toEqual(receipt);
        expect(f.store.retainedEventIds('checkpoint-disposed-before-admission', f.checkpoint().id,
            'Morgan’s original checkpoint stopped before maintenance admission. Its PM alert was resolved.')).toHaveLength(1);
        expect(f.execute).not.toHaveBeenCalled();
    },
);

test.each(['foreign open alert', 'approved resolved successor'] as const)(
    'a routing edit on the %s remains a receipt mismatch after projection and restart',
    async edited => {
        const f = fixture(), originalAlert = structuredClone(f.action());
        expect((await f.post())?.status).toBe(202);
        await f.pump();
        const receipt = structuredClone(f.checkpoint().disposition);
        const foreign = { ...f.project, repository: 'fixture/other-repository' };
        f.advance();
        if (edited === 'foreign open alert') {
            f.reopen(foreign);
            expect(f.action()).toEqual(originalAlert);
        } else expect(f.action().status).toBe('resolved');
        expect(f.requests()[0].status).toBe('completed');
        expect(f.requests()[0].checkpointDispositionAlertMismatch).toBeUndefined();
        f.action().maintenanceReadback = 'original-vendor';
        f.store.emit('fixture-refresh', 'Refresh the edited checkpoint action.');
        expect(f.action().maintenanceReadback).toBeUndefined();
        expect(f.requests()[0].checkpointDispositionAlertMismatch).toBe(true);
        if (edited === 'foreign open alert') expect(f.action()).toEqual(originalAlert);
        expect(f.action().status).toBe('open');
        f.reopen();
        await expect(f.post()).rejects.toThrow('recorded disposition does not match');
        expect(checkpointDispositionReceipt(f.store.state, f.checkpoint())).toBeUndefined();
        expect(() => applyCheckpointDisposition(f.store, f.requests()[0])).toThrow('recorded disposition does not match');
        expect(f.requests()[0].checkpointDispositionAlertMismatch).toBe(true);
        f.store.emit('fixture-refresh', 'Refresh again under the approved repository.');
        expect(f.action().status).toBe('open');
        expect(f.checkpoint().disposition).toEqual(receipt);
        expect(f.store.retainedEventIds('checkpoint-disposed-before-admission', f.checkpoint().id,
            'Morgan’s original checkpoint stopped before maintenance admission. Its PM alert was resolved.')).toHaveLength(1);
    },
);

test.each(['duplicate with edit', 'missing with edit', 'duplicate without edit'] as const)(
    'a committed foreign alert retains mismatch evidence through %s',
    async variant => {
        const f = fixture(), originalAlert = structuredClone(f.action());
        expect((await f.post())?.status).toBe(202);
        await f.pump();
        const receipt = structuredClone(f.checkpoint().disposition);
        const foreign = { ...f.project, repository: 'fixture/other-repository' };
        f.advance();
        f.reopen(foreign);
        expect(f.action()).toEqual(originalAlert);
        f.requests()[0].status = 'interrupted';
        const originalRequest = structuredClone(f.requests()[0]);
        if (variant === 'missing with edit') f.requests().splice(0, 1);
        else {
            const unrelated = { ...originalRequest, action: 'check-it' as const, detail: 'Unrelated request with the same ID.' };
            delete unrelated.checkpointDisposition;
            f.requests().push(unrelated);
        }
        const edited = variant !== 'duplicate without edit';
        if (edited) f.action().maintenanceReadback = 'original-vendor';
        const unboundRequests = structuredClone(f.requests());
        const savedAlert = structuredClone(f.action());
        f.store.emit('fixture-refresh', 'Refresh while the receipt request is unavailable.');
        expect(f.requests()).toEqual(unboundRequests);
        expect(f.action()).toEqual(savedAlert);
        const projected = currentOutbox(f.store).find(action => action.id === f.action().id);
        expect(projected?.status).toBe('open');
        expect(projected?.maintenanceReadback).toBeUndefined();
        expect(checkpointDispositionReceipt(f.store.state, f.checkpoint())).toBeUndefined();
        await expect(f.post()).rejects.toThrow('recorded disposition does not match');
        f.reopen(foreign);
        expect(f.requests()).toEqual(unboundRequests);
        expect(f.action()).toEqual(savedAlert);

        f.requests().splice(0, f.requests().length, originalRequest);
        f.advance();
        f.reopen();
        if (edited) {
            expect(f.action()).toEqual(originalAlert);
            expect(f.requests()[0].checkpointDispositionAlertMismatch).toBe(true);
            await expect(f.post()).rejects.toThrow('recorded disposition does not match');
            f.store.emit('fixture-refresh', 'Refresh after the original request is identifiable.');
            expect(f.action().status).toBe('open');
            expect(checkpointDispositionReceipt(f.store.state, f.checkpoint())).toBeUndefined();
        } else {
            const returned = await f.post();
            expect(returned?.status).toBe(200);
            expect((await returned!.json()).receipt).toEqual(receipt);
            expect(f.action()).toEqual({ ...originalAlert, status: 'resolved', updatedAt: receipt!.at });
        }
        expect(f.checkpoint().disposition).toEqual(receipt);
        expect(f.store.retainedEventIds('checkpoint-disposed-before-admission', f.checkpoint().id,
            'Morgan’s original checkpoint stopped before maintenance admission. Its PM alert was resolved.')).toHaveLength(1);
        expect(f.execute).not.toHaveBeenCalled();
    },
);

test('an unchanged resolved alert keeps its original open fingerprint through a request collision', async () => {
    const f = fixture(), originalAlert = structuredClone(f.action());
    expect((await f.post())?.status).toBe(202);
    await f.pump();
    const receipt = structuredClone(f.checkpoint().disposition)!;
    expect(f.action()).toEqual({ ...originalAlert, status: 'resolved', updatedAt: receipt.at });

    f.advance();
    const unrelated = { ...f.requests()[0], action: 'check-it' as const, detail: 'An unrelated action with the same ID.' };
    delete unrelated.checkpointDisposition;
    f.requests().push(unrelated);
    const requests = structuredClone(f.requests());
    f.store.emit('fixture-refresh', 'Project the alert while the receipt request ID is ambiguous.');
    expect(f.action()).toEqual(originalAlert);
    await expect(f.post()).rejects.toThrow('recorded disposition does not match');
    expect(checkpointDispositionReceipt(f.store.state, f.checkpoint())).toBeUndefined();
    f.reopen();
    expect(f.action()).toEqual(originalAlert);
    expect(f.requests()).toEqual(requests);

    f.requests().pop();
    f.advance();
    f.reopen();
    const returned = await f.post();
    expect(returned?.status).toBe(200);
    expect((await returned!.json()).receipt).toEqual(receipt);
    expect(f.action()).toEqual({ ...originalAlert, status: 'resolved', updatedAt: receipt.at });
    expect(f.requests()).toEqual([requests[0]]);
    expect(f.store.retainedEventIds('checkpoint-disposed-before-admission', f.checkpoint().id,
        'Morgan’s original checkpoint stopped before maintenance admission. Its PM alert was resolved.')).toHaveLength(1);
});

test.each(['routing field', 'status only'] as const)(
    'an ambiguous committed successor persists ordinary open standing and retains the %s mismatch',
    async edit => {
        const f = fixture(), originalAlert = structuredClone(f.action());
        expect((await f.post())?.status).toBe(202);
        await f.pump();
        expect(f.action().status).toBe('resolved');
        const receipt = structuredClone(f.checkpoint().disposition);
        const unrelated = { ...f.requests()[0], action: 'check-it' as const, detail: 'An unrelated action with the same ID.' };
        delete unrelated.checkpointDisposition;
        f.requests().push(unrelated);
        const requests = structuredClone(f.requests());
        f.advance();
        if (edit === 'routing field') f.action().maintenanceReadback = 'original-vendor';
        else Object.assign(f.action(), { status: 'watching', updatedAt: originalAlert.updatedAt });
        const mismatched = structuredClone(f.action());
        f.store.emit('fixture-refresh', 'Project the ordinary alert with the receipt request collision.');
        expect(f.action()).toEqual({
            ...mismatched, status: 'open', checkpointDispositionUnboundAlertSha256: canonicalDigest(mismatched),
        });
        f.reopen();
        expect(f.action()).toMatchObject({ status: 'open', checkpointDispositionUnboundAlertSha256: canonicalDigest(mismatched) });
        expect(f.requests()).toEqual(requests);
        await expect(f.post()).rejects.toThrow('recorded disposition does not match');
        expect(checkpointDispositionReceipt(f.store.state, f.checkpoint())).toBeUndefined();

        f.requests().pop();
        f.advance();
        f.reopen();
        expect(f.requests()[0]).toEqual({ ...requests[0], checkpointDispositionAlertMismatch: true });
        expect(f.action().status).toBe('open');
        expect(f.action().maintenanceReadback).toBeUndefined();
        expect(f.action().checkpointDispositionUnboundAlertSha256).toBeUndefined();
        expect(f.checkpoint().disposition).toEqual(receipt);
        await expect(f.post()).rejects.toThrow('recorded disposition does not match');
        expect(f.store.retainedEventIds('checkpoint-disposed-before-admission', f.checkpoint().id,
            'Morgan’s original checkpoint stopped before maintenance admission. Its PM alert was resolved.')).toHaveLength(1);
    },
);

test('an approved request cannot apply if the repository changes after its scheduler claim', async () => {
    const f = fixture();
    expect((await f.post())?.status).toBe(202);
    const request = f.requests()[0], store = f.store;
    store.listeners.add(event => {
        if (event.kind === 'work-claimed' && event.ticket === request.id)
            store.project = { ...f.project, repository: 'fixture/other-repository' };
    });
    await f.pump();
    expect(f.requests()[0]).toMatchObject({ status: 'blocked', detail: expect.stringContaining('approved for a different repository') });
    expect(f.checkpoint().disposition).toBeUndefined();
    expect(f.action().status).toBe('open');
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
    ['a foreign coverage database', 'does not bind this Store', (f: ReturnType<typeof fixture>) => { f.evidence.database += '.foreign'; f.authorize(); }],
    ['a malformed occupied receipt', 'does not match', (f: ReturnType<typeof fixture>) => { Object.assign(f.checkpoint(), { disposition: {} }); }],
    ['a current hold', 'allows-disposition', (f: ReturnType<typeof fixture>) => { f.custody.hold = 'held'; f.authorize(); }],
    ['a misrouted ticket', 'One exact saved, open Morgan', (f: ReturnType<typeof fixture>) => { f.action().ticket = 'GH-12'; }],
    ['a misrouted URL', 'One exact saved, open Morgan', (f: ReturnType<typeof fixture>) => { f.action().url = 'https://example.test/issues/12'; }],
    ['a missing alert', 'One exact saved, open Morgan', (f: ReturnType<typeof fixture>) => { f.store.state.outbox = []; }],
    ['a duplicated alert', 'One exact saved, open Morgan', (f: ReturnType<typeof fixture>) => { f.store.state.outbox.push({ ...f.action() }); }],
    ['a resolved alert', 'One exact saved, open Morgan', (f: ReturnType<typeof fixture>) => { f.action().status = 'resolved'; }],
    ['a reassigned alert', 'One exact saved, open Morgan', (f: ReturnType<typeof fixture>) => { f.action().role = 'it'; }],
    ['an unlinked run', 'maintenance run belongs to or cannot be excluded', (f: ReturnType<typeof fixture>) => {
        f.store.state.maintenance = { lastDaily: '', lastWeekly: '', ledger: '', runs: [{
            id: 'unlinked', requestedAt: episode.startedAt, startedAt: '', endedAt: '', status: 'queued', weekly: false, stage: 'follow-up', error: '', steps: [],
        }] };
    }],
    ['an original claim', 'Retained checkpoint dispatch evidence', (f: ReturnType<typeof fixture>) => {
        const claim = f.store.claimWork({ projectId: f.project.id, kind: 'checkpoint', id: f.checkpoint().id }, 'fixture', 'checkpoint')!;
        f.store.finishClaim(claim.id, 'completed');
    }],
    ['an original timing without a claim', 'Retained checkpoint dispatch evidence', (f: ReturnType<typeof fixture>) => {
        const key = workKey({ projectId: f.project.id, kind: 'checkpoint', id: f.checkpoint().id });
        f.store.db.prepare('INSERT INTO queue_timings VALUES(?,?,?)').run('missing-claim', key, '{}');
    }],
])('refuses %s even though the checkpoint has no run ID', async (_label, reason, arrange) => {
    const f = fixture();
    arrange(f);
    await expect(f.post()).rejects.toThrow(reason);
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

test('a transaction failure after the receipt and alert resolution restores both records', async () => {
    const f = fixture(), original = structuredClone(f.checkpoint()), alert = structuredClone(f.action());
    expect((await f.post())?.status).toBe(202);
    f.store.db.exec(`CREATE TRIGGER fixture_refuse_receipt BEFORE INSERT ON state_parts
        WHEN NEW.key='coordination' AND json_extract(NEW.body, '$.checkpoints[0].disposition.kind')='pre-admission-checkpoint'
        BEGIN SELECT RAISE(ABORT, 'fixture rejects the receipt write'); END;`);
    await f.pump();
    expect(f.requests()[0]).toMatchObject({ status: 'blocked', detail: expect.stringContaining('fixture rejects the receipt write') });
    f.reopen();
    expect(f.checkpoint()).toEqual(original);
    expect(f.action()).toEqual(alert);
    expect(f.store.db.prepare("SELECT 1 FROM events WHERE json_extract(body,'$.kind')='checkpoint-disposed-before-admission'").all()).toEqual([]);
});

test('an occupied receipt with an alert fingerprint differing only in createdAt cannot apply', async () => {
    const f = fixture(), open = structuredClone(f.action());
    expect((await f.post())?.status).toBe(202);
    const request = f.requests()[0];
    const occupied = {
        ...request.checkpointDisposition!, kind: 'pre-admission-checkpoint' as const,
        requestId: request.id, intentSha256: request.head, at: f.clock.now().toISOString(),
    };
    f.checkpoint().disposition = occupied;
    f.store.state.outbox = [{ ...open, createdAt: episode.startedAt }];
    f.requests()[0].status = 'interrupted';
    await expect(f.post()).rejects.toThrow('does not match');
    expect(() => applyCheckpointDisposition(f.store, f.requests()[0])).toThrow('does not match');
    f.reopen();
    expect(f.action()).toMatchObject({ status: 'open', createdAt: episode.startedAt });
    expect(f.checkpoint().disposition).toEqual(occupied);
    expect(f.store.db.prepare("SELECT 1 FROM events WHERE json_extract(body,'$.kind')='checkpoint-disposed-before-admission'").all()).toEqual([]);
});
