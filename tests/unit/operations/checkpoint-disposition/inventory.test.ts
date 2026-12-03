import { afterEach, expect, test } from 'vitest';
import type { EffectIntent } from '../../../../src/contracts/work';
import type { DeliveryRequest, WorkTime } from '../../../../src/shared';
import { subjectKey } from '../../../../src/contracts/incidents';
import { currentOutbox } from '../../../../server/conversations/current-outbox';
import { waitKey } from '../../../../server/incidents/repair/repair-wait';
import { checkpointDigest } from '../../../../server/operations/checkpoint-disposition/receipt';
import { admissionJournalMarker, admissionCursor, recordAdmission } from '../../../../server/store/admission-journal';
import { dispositionFixture, episode } from './fixture';

const cleanups: (() => void)[] = [];
function fixture() {
    const f = dispositionFixture();
    cleanups.push(f.close);
    return f;
}
afterEach(() => cleanups.splice(0).forEach(close => close()));

function effect(f: ReturnType<typeof fixture>, status: EffectIntent['status'], attemptId: string): EffectIntent {
    return {
        id: `fixture-${status}`, work: { projectId: f.project.id, kind: 'delivery', id: 'another-delivery' },
        attemptId, operation: 'synthetic-effect', target: 'synthetic-target', authorization: 'fixture',
        payload: {}, expectedState: null, status, createdAt: f.clock.now().toISOString(),
        dispatchedAt: status === 'prepared' ? '' : f.clock.now().toISOString(), verifiedAt: '',
        receipt: null, error: '', elapsedMs: null,
    };
}

test.each(['prepared', 'uncertain', 'verified'] as const)('rejects a %s Effect linked by its attempt ID', async status => {
    const f = fixture();
    f.store.putEffect(effect(f, status, f.checkpoint().id));
    await expect(f.post()).rejects.toThrow('Related Effect history');
    expect(f.requests()).toEqual([]);
});

test('the disposition leaves independently attributed Effects intact', async () => {
    const f = fixture(), unrelated = effect(f, 'uncertain', 'unrelated-attempt');
    f.store.putEffect(unrelated);
    recordAdmission(f.store.db, 'effect', unrelated.id, unrelated.createdAt);
    const claim = f.store.claimWork(unrelated.work, 'fixture', 'independent')!;
    f.store.finishClaim(claim.id, 'completed');
    expect((await f.post())?.status).toBe(202);
    await f.pump();
    expect(f.store.getEffect(unrelated.id)).toEqual(unrelated);
    expect(f.action().status).toBe('resolved');
    expect(f.execute).not.toHaveBeenCalled();
});

test.each([
    ['missing', undefined],
    ['empty', ''],
    ['whitespace only', '  '],
    ['numeric', 42],
    ['object-valued', { id: 'independent-attempt' }],
] as const)('an uncertain Effect with a %s attempt identity cannot be excluded by work key alone', async (_shape, attemptId) => {
    const f = fixture(), retained = effect(f, 'uncertain', 'independent-attempt');
    f.store.putEffect(retained);
    recordAdmission(f.store.db, 'effect', retained.id, retained.createdAt);
    f.store.db.prepare('UPDATE effects SET body=? WHERE id=?').run(JSON.stringify({ ...retained, attemptId }), retained.id);
    f.reopen();
    await expect(f.post()).rejects.toThrow('retained Effect attempt identity is unreadable');
    expect(f.requests()).toEqual([]);
    expect(f.checkpoint().disposition).toBeUndefined();
    expect(f.action().status).toBe('open');
});

test.each(['missing', 'independently identified'])('an uncertain Effect added after claim is %s', async shape => {
    const f = fixture();
    expect((await f.post())?.status).toBe(202);
    const request = f.requests()[0], retained = effect(f, 'uncertain', 'independent-attempt');
    f.store.listeners.add(event => {
        if (event.kind !== 'work-claimed' || event.ticket !== request.id) return;
        f.store.putEffect(retained);
        recordAdmission(f.store.db, 'effect', retained.id, retained.createdAt);
        if (shape === 'missing')
            f.store.db.prepare("UPDATE effects SET body=json_remove(body,'$.attemptId') WHERE id=?").run(retained.id);
    });
    await f.pump();
    if (shape === 'missing') {
        expect(f.requests()[0]).toMatchObject({ status: 'blocked', detail: expect.stringContaining('retained Effect attempt identity is unreadable') });
        expect(f.checkpoint().disposition).toBeUndefined();
        expect(f.action().status).toBe('open');
    } else {
        expect(f.store.getEffect(retained.id)).toEqual(retained);
        expect(f.action().status).toBe('resolved');
    }
    expect(f.execute).not.toHaveBeenCalled();
});

test.each([true, false])('the independent run requires two readable request dates (%s)', async valid => {
    const f = fixture();
    const later = '2026-12-03T19:00:00.000Z';
    const requestedAt = valid ? later : 'unknown';
    f.store.state.coordination!.checkpoints.push({
        ...f.checkpoint(), id: 'later', date: '2026-12-03', dueAt: later, requestedAt,
        startedAt: later, endedAt: later, status: 'blocked', runId: 'later-run', detail: 'Independent checkpoint stopped.',
    });
    f.store.state.maintenance = { ledger: '', lastDaily: '', lastWeekly: '', runs: [{
        id: 'later-run', checkpointId: 'later', requestedAt, startedAt: later, endedAt: later, status: 'blocked',
        stage: 'follow-up', error: 'Independent maintenance stopped.', steps: [], weekly: false,
    }] };
    const projected = currentOutbox(f.store);
    expect(projected.find(action => action.id === f.action().id)).toEqual(f.action());
    expect(projected.find(action => action.id === 'maintenance:later-run')?.status).toBe('open');
    if (valid) {
        expect((await f.post())?.status).toBe(202);
        await f.pump();
        expect(f.action().status).toBe('resolved');
        expect(f.store.state.outbox.find(action => action.id === 'maintenance:later-run')?.status).toBe('open');
    } else {
        await expect(f.post()).rejects.toThrow('maintenance run belongs to or cannot be excluded');
        expect(f.action().status).toBe('open');
    }
    expect(f.store.state.maintenance.runs).toHaveLength(1);
});

test.each(['effect', 'claim', 'request', 'delivery'] as const)('a retained orphaned %s admission is not absence of work', async kind => {
    const f = fixture();
    recordAdmission(f.store.db, kind, 'missing-record', f.clock.now().toISOString());
    await expect(f.post()).rejects.toThrow(`retained ${kind} admission has no unique matching work record`);
    expect(f.requests()).toEqual([]);
    expect(f.action().status).toBe('open');
});

test('an uninterrupted empty admissions journal retains its generation and commits its watermark atomically', async () => {
    const f = fixture(), initial = admissionJournalMarker(f.store.db)!;
    expect(initial).toMatchObject({ sequence: 0, discontinuous: false });
    expect(() => f.store.transaction(() => {
        recordAdmission(f.store.db, 'request', 'rolled-back-request', f.clock.now().toISOString());
        expect(admissionJournalMarker(f.store.db)?.sequence).toBe(1);
        throw Error('rollback the synthetic admission');
    })).toThrow('rollback the synthetic admission');
    expect(admissionCursor(f.store.db)).toBe(0);
    f.reopen();
    expect(admissionJournalMarker(f.store.db)).toEqual(initial);
    expect((await f.post())?.status).toBe(202);
    expect(admissionJournalMarker(f.store.db)).toEqual({ ...initial, sequence: 1 });
    await f.pump();
    expect(admissionJournalMarker(f.store.db)).toEqual({ ...initial, sequence: 2 });
    expect(f.action().status).toBe('resolved');
});

test('reopening a recreated admissions table cannot erase an orphan after an empty approved episode', async () => {
    const f = fixture(), initial = admissionJournalMarker(f.store.db)!;
    expect(admissionCursor(f.store.db)).toBe(0);
    expect(initial).toMatchObject({ sequence: 0, discontinuous: false });
    recordAdmission(f.store.db, 'effect', 'later-orphan', f.clock.now().toISOString());
    await expect(f.post()).rejects.toThrow('retained effect admission has no unique matching work record');
    f.store.db.exec(`DROP TABLE admissions;
        CREATE TABLE admissions (seq INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, ref TEXT NOT NULL, at TEXT NOT NULL)`);
    f.reopen();
    expect(admissionCursor(f.store.db)).toBe(0);
    expect(admissionJournalMarker(f.store.db)).toEqual({ ...initial, sequence: 1, discontinuous: true });
    await expect(f.post()).rejects.toThrow('admission journal has an unexplained sequence gap');

    const unrelated = { projectId: f.project.id, kind: 'delivery' as const, id: 'after-reset' };
    const claim = f.store.claimWork(unrelated, 'fixture', 'independent scheduling');
    expect(claim).toBeTruthy();
    f.store.finishClaim(claim!.id, 'completed');
    expect(admissionCursor(f.store.db)).toBe(1);
    expect(admissionJournalMarker(f.store.db)).toEqual({ ...initial, sequence: 1, discontinuous: true });
    await expect(f.post()).rejects.toThrow('admission journal has an unexplained sequence gap');
    expect(f.requests()).toEqual([]);
    expect(f.checkpoint().disposition).toBeUndefined();
    expect(f.action().status).toBe('open');
});

test('removing the disposition request admission after claim prevents application', async () => {
    const f = fixture();
    expect((await f.post())?.status).toBe(202);
    const id = f.requests()[0].id;
    f.store.listeners.add(event => {
        if (event.kind === 'work-claimed' && event.ticket === id)
            f.store.db.prepare("DELETE FROM admissions WHERE kind='request' AND ref=?").run(id);
    });
    await f.pump();
    expect(f.requests()[0].detail).toContain('own request admission is missing');
    expect(f.checkpoint().disposition).toBeUndefined();
    expect(f.action().status).toBe('open');
});

function delivery(f: ReturnType<typeof fixture>, subject: string): DeliveryRequest {
    const requestedAt = f.clock.now().toISOString();
    return {
        id: 'delivery-request', key: 'GH-101', action: 'resume-ticket', requestedAt, status: 'queued', error: '',
        repairResume: {
            id: 'fixture-resume', incident: 'fixture-incident', subject, digest: 'fixture-subject-digest', fix: 'fixture-fix',
            commit: 'fixture-commit', action: 'resume-ticket', payload: 'fixture-payload', release: { commit: 'fixture-commit', operation: 'fixture-release' },
            admittedAt: requestedAt,
        },
    };
}

test.each(['before admission', 'after claim', 'independent'] as const)('the delivery queue is checked for a repair subject %s', async point => {
    const f = fixture();
    const subject = subjectKey({ projectId: f.project.id, kind: 'checkpoint',
        id: point === 'independent' ? 'other-original' : f.checkpoint().id });
    const queued = delivery(f, subject);
    const arrange = () => {
        (f.store.state.deliveryQueue ??= []).push(queued);
        recordAdmission(f.store.db, 'delivery', queued.id, queued.requestedAt);
    };
    if (point === 'before admission') {
        arrange();
        await expect(f.post()).rejects.toThrow('Related local work or follow-up');
    } else {
        if (point === 'independent') arrange();
        expect((await f.post())?.status).toBe(202);
        if (point === 'after claim') {
            const id = f.requests()[0].id;
            f.store.listeners.add(event => { if (event.kind === 'work-claimed' && event.ticket === id) arrange(); });
        }
        await f.pump();
        if (point === 'after claim') expect(f.requests()[0].detail).toContain('Related local work or follow-up');
    }
    expect(f.action().status).toBe(point === 'independent' ? 'resolved' : 'open');
    expect(f.store.state.deliveryQueue).toEqual([queued]);
    expect(f.execute).not.toHaveBeenCalled();
});

test.each(['worker', 'effect'] as const)('application refuses a %s linked only to the currently applying claim', async kind => {
    const f = fixture();
    expect((await f.post())?.status).toBe(202);
    const id = f.requests()[0].id;
    f.store.listeners.add(event => {
        if (event.kind !== 'work-claimed' || event.ticket !== id) return;
        const claim = f.store.activeClaims().find(row => row.work.id === id)!;
        if (kind === 'effect') f.store.putEffect(effect(f, 'uncertain', claim.id));
        else {
            const at = f.clock.now().toISOString();
            const record: WorkTime = {
                id: 'another-worker', claimId: claim.id, requestId: 'another-request', role: 'pm', task: 'Synthetic record', ticket: '',
                stage: 'other-stage', sessionId: '', provider: 'fixture', model: 'fixture', effort: '', status: 'completed',
                startedAt: at, lastHeartbeatAt: at, endedAt: at, elapsedMs: 0, queuedMs: 0, inputTokens: null,
                outputTokens: null, durationUncertain: false, reportedAt: at,
            };
            (f.store.state.workLog ??= []).push(record);
        }
    });
    await f.pump();
    expect(f.requests()[0].detail).toContain(kind === 'worker' ? 'Related local work or follow-up' : 'Related Effect history');
    expect(f.checkpoint().disposition).toBeUndefined();
    expect(f.action().status).toBe('open');
});

test('an embedded original timing independently proves prior dispatch', async () => {
    const f = fixture(), checkpoint = f.checkpoint();
    checkpoint.timing = [{ stage: 'checkpoint', enqueuedAt: episode.requestedAt,
        readyAt: episode.startedAt, claimedAt: episode.endedAt, queueMs: 1000 }];
    await expect(f.post(undefined, { ...f.body, checkpointSha256: checkpointDigest(checkpoint) }))
        .rejects.toThrow('Retained checkpoint dispatch evidence');
});

test('the structured repair wait key keeps the original held', async () => {
    const f = fixture();
    const name = waitKey({ kind: 'checkpoint', id: f.checkpoint().id });
    const waits = f.store.state.coordination!.repairWaits ??= {};
    Object.defineProperty(waits, name, { enumerable: true, value: {} });
    await expect(f.post()).rejects.toThrow('competing checkpoint hold');
});

test.each(['forward', 'reverse'])('the original cannot be disposed with a retained %s maintenance link', async direction => {
    const f = fixture(), original = f.checkpoint(), at = f.clock.now().toISOString();
    f.store.state.maintenance = { ledger: '', lastDaily: '', lastWeekly: '', runs: [{
        id: 'linked-run', checkpointId: direction === 'reverse' ? original.id : undefined,
        requestedAt: at, startedAt: at, endedAt: at, status: 'completed', stage: 'complete', error: '', steps: [], weekly: false,
    }] };
    if (direction === 'forward') original.runId = 'linked-run';
    await expect(f.post(undefined, { ...f.body, checkpointSha256: checkpointDigest(original) })).rejects.toThrow(direction === 'forward'
        ? 'cannot be attributed to the pre-admission handover guard' : 'maintenance run belongs to or cannot be excluded');
});

test.each(['message', 'request', 'claim'])('an additional related %s prevents disposition independently', async kind => {
    const f = fixture(), at = f.clock.now().toISOString();
    if (kind === 'message') f.store.state.messages.push({
        id: 'different-message', requestId: 'different-request', from: 'human', to: 'pm', ticket: '',
        actionId: f.action().id, body: 'Read back the original', status: 'interrupted', createdAt: at, sessionId: '', recheck: true,
        error: 'Unfinished follow-up', recipients: [], receipts: [],
    });
    if (kind === 'request') {
        const repair = delivery(f, subjectKey({ projectId: f.project.id, kind: 'checkpoint', id: f.checkpoint().id }));
        (f.store.state.coordination!.requests ??= []).push({
            id: repair.id, key: repair.key, head: '', action: 'check-it', lane: 'operations', status: 'queued', requestedAt: at,
            detail: '', repairResume: repair.repairResume,
        });
    }
    if (kind === 'claim') {
        const claim = f.store.claimWork({ projectId: f.project.id, kind: 'reconciliation', id: f.action().id }, 'fixture', 'different-operation')!;
        f.store.finishClaim(claim.id, 'completed');
    }
    await expect(f.post()).rejects.toThrow(kind === 'claim' ? 'Related claim history' : 'Related local work or follow-up');
});
