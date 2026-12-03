import { join } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { HOLDS } from '../../../../server/office/config';
import { checkpointDigest, dispositionAction } from '../../../../server/operations/checkpoint-disposition/receipt';
import { enqueueRequest } from '../../../../server/scheduling/requests';
import type { HarnessRequest } from '../../../../src/contracts/work';
import { workKey } from '../../../../src/contracts/work';
import { dispositionFixture, episode } from './fixture';

const cleanups: (() => void)[] = [];
function fixture() {
    const f = dispositionFixture();
    cleanups.unshift(f.close);
    return f;
}
afterEach(() => cleanups.splice(0).forEach(close => close()));

const claimMessage = `${dispositionAction} claimed by the scheduler.`;
const checkpointClaimMessage = 'checkpoint claimed by the scheduler.';
const claimKey = (f: ReturnType<typeof fixture>, id: string) => workKey({ projectId: f.project.id, kind: 'reconciliation', id });

function appendCandidate(f: ReturnType<typeof fixture>, ticket: unknown, message: unknown) {
    const body = { id: 0, at: f.clock.now().toISOString(), kind: 'work-claimed', ticket, message };
    const inserted = f.store.db.prepare('INSERT INTO events(body) VALUES(?)').run(JSON.stringify(body));
    const id = Number(inserted.lastInsertRowid);
    f.store.db.prepare('UPDATE events SET body=? WHERE id=?').run(JSON.stringify({ ...body, id }), id);
}

test('the original dispatch search crosses both the replay page and recent snapshot', async () => {
    const f = fixture();
    let eventId = 0;
    f.store.transaction(() => {
        for (let i = 0; i < 1000; i++) f.store.emit('fixture-noise', 'Earlier event');
        eventId = f.store.emit('work-claimed', 'checkpoint claimed by the scheduler.', undefined, f.checkpoint().id).id;
        for (let i = 0; i < 101; i++) f.store.emit('fixture-noise', 'Later event');
    });
    expect(f.store.replay(0).some(event => event.id === eventId)).toBe(false);
    expect(f.store.state.events.some(event => event.id === eventId)).toBe(false);
    expect(f.store.db.prepare('SELECT 1 FROM work_claims UNION ALL SELECT 1 FROM queue_timings UNION ALL SELECT 1 FROM admissions').all()).toEqual([]);
    expect(f.checkpoint().timing).toBeUndefined();
    await expect(f.post()).rejects.toThrow('Retained checkpoint dispatch evidence');
});

test('an unqualified finish and another checkpoint dispatch do not match the original dispatch', async () => {
    const f = fixture();
    f.store.emit('checkpoint-finished', f.checkpoint().detail, 'pm');
    f.store.emit('work-claimed', checkpointClaimMessage, undefined, 'another-checkpoint');
    f.store.emit('work-claimed', claimMessage, undefined, 'another-disposition');
    appendCandidate(f, 'another-checkpoint', undefined);
    expect((await f.post())?.status).toBe(202);
    await f.pump();
    expect(f.action().status).toBe('resolved');
});

const unreadableTickets = [['missing', undefined], ['blank', ' \t'], ['non-string', 123]] as const;

test('a work-claimed event with neither attribution field readable prevents admission', async () => {
    const f = fixture();
    appendCandidate(f, undefined, undefined);
    f.reopen();
    await expect(f.post()).rejects.toThrow('retained scheduler ticket and stage message are unreadable');
    expect(f.requests()).toEqual([]);
    expect(f.checkpoint().disposition).toBeUndefined();
    expect(f.action().status).toBe('open');
});

test('a work-claimed event lacking both attribution fields prevents an already selected claim', async () => {
    const f = fixture();
    expect((await f.post())?.status).toBe(202);
    const id = f.requests()[0].id, selection = f.items();
    expect(selection.find(item => item.work.id === id)?.eligibility.state).toBe('runnable');
    appendCandidate(f, ' \t', { stage: 'unreadable' });
    await expect(f.post()).rejects.toThrow('retained scheduler ticket and stage message are unreadable');
    await f.pump(selection);
    f.reopen();
    expect(f.items().find(item => item.work.id === id)?.eligibility.state).toBe('blocked');
    await f.pump();
    expect(f.store.db.prepare('SELECT id FROM work_claims UNION ALL SELECT claim_id FROM queue_timings').all()).toEqual([]);
    expect(f.checkpoint().disposition).toBeUndefined();
    expect(f.action().status).toBe('open');
});

test.each(unreadableTickets)('an original scheduler stage with a %s ticket prevents admission', async (_shape, ticket) => {
    const f = fixture();
    appendCandidate(f, ticket, checkpointClaimMessage);
    f.reopen();
    await expect(f.post()).rejects.toThrow('retained scheduler ticket is unreadable');
    expect(f.requests()).toEqual([]);
    expect(f.checkpoint().disposition).toBeUndefined();
    expect(f.action().status).toBe('open');
});

test.each(unreadableTickets)('a disposition scheduler stage with a %s ticket prevents another dispatch', async (_shape, ticket) => {
    const f = fixture();
    expect((await f.post())?.status).toBe(202);
    const id = f.requests()[0].id, selection = f.items();
    expect(selection.find(item => item.work.id === id)?.eligibility.state).toBe('runnable');
    appendCandidate(f, ticket, claimMessage);
    await expect(f.post()).rejects.toThrow('retained scheduler ticket is unreadable');
    await f.pump(selection);
    f.reopen();
    await expect(f.post()).rejects.toThrow('retained scheduler ticket is unreadable');
    expect(f.items().find(item => item.work.id === id)?.eligibility.state).toBe('blocked');
    await f.pump();
    expect(f.store.db.prepare('SELECT id FROM work_claims UNION ALL SELECT claim_id FROM queue_timings').all()).toEqual([]);
    expect(f.store.db.prepare("SELECT 1 FROM events WHERE json_extract(body,'$.kind')='work-claimed' AND json_extract(body,'$.message')=?").all(claimMessage))
        .toHaveLength(1);
    expect(f.checkpoint().disposition).toBeUndefined();
    expect(f.action().status).toBe('open');
});

test.each([
    ['missing', undefined],
    ['non-string', { stage: 'checkpoint' }],
    ['unreadable string', 'checkpoint claiming outcome unavailable'],
] as const)('an original claim candidate with a %s stage refuses admission', async (_shape, message) => {
    const f = fixture();
    appendCandidate(f, f.checkpoint().id, message);
    f.reopen();
    await expect(f.post()).rejects.toThrow('retained scheduler stage message is unreadable');
    expect(f.requests()).toEqual([]);
    expect(f.checkpoint().disposition).toBeUndefined();
    expect(f.action().status).toBe('open');
});

test.each([['missing', undefined], ['non-string', 123]] as const)(
    'a queued disposition candidate with a %s stage refuses repeat and final claim',
    async (_shape, message) => {
        const f = fixture();
        expect((await f.post())?.status).toBe(202);
        const id = f.requests()[0].id, selection = f.items();
        expect(selection.find(item => item.work.id === id)?.eligibility.state).toBe('runnable');
        appendCandidate(f, id, message);
        await expect(f.post()).rejects.toThrow('retained scheduler stage message is unreadable');
        await f.pump(selection);
        f.reopen();
        await expect(f.post()).rejects.toThrow('retained scheduler stage message is unreadable');
        expect(f.items().find(item => item.work.id === id)?.eligibility.state).toBe('blocked');
        await f.pump();
        expect(f.store.db.prepare('SELECT id FROM work_claims UNION ALL SELECT claim_id FROM queue_timings').all()).toEqual([]);
        expect(f.store.db.prepare("SELECT 1 FROM events WHERE json_extract(body,'$.kind')='work-claimed' AND json_extract(body,'$.ticket')=?").all(id))
            .toHaveLength(1);
        expect(f.checkpoint().disposition).toBeUndefined();
        expect(f.action().status).toBe('open');
    },
);

test('an unreadable timing value cannot establish that the original was never claimed', async () => {
    const f = fixture();
    Object.assign(f.checkpoint(), { timing: { stage: 'checkpoint', claimedAt: episode.endedAt } });
    f.reopen();
    await expect(f.post(undefined, { ...f.body, checkpointSha256: checkpointDigest(f.checkpoint()) }))
        .rejects.toThrow('retained timing is unreadable');
    expect(f.requests()).toEqual([]);
    expect(f.checkpoint().disposition).toBeUndefined();
    expect(f.action().status).toBe('open');
});

test.each([
    ['an unwrapped timing record', { stage: dispositionAction, claimedAt: episode.endedAt }],
    ['an empty string', ''],
    ['null', null],
] as const)('the saved request with %s refuses repeat and claim through restart', async (_description, timing) => {
    const f = fixture();
    expect((await f.post())?.status).toBe(202);
    const request = f.requests()[0], selection = f.items();
    expect(selection.find(item => item.work.id === request.id)?.eligibility.state).toBe('runnable');
    Object.assign(request, { timing });
    await expect(f.post()).rejects.toThrow('retained timing is unreadable');
    await f.pump(selection);
    f.reopen();
    expect(f.requests()[0].timing).toEqual(timing);
    await expect(f.post()).rejects.toThrow('retained timing is unreadable');
    expect(f.items().find(item => item.work.id === request.id)?.eligibility.state).toBe('blocked');
    await f.pump();
    expect(f.store.db.prepare('SELECT 1 FROM work_claims UNION ALL SELECT 1 FROM queue_timings').all()).toEqual([]);
    expect(f.store.retainedEventIds('work-claimed', request.id, claimMessage)).toEqual([]);
    expect(f.checkpoint().disposition).toBeUndefined();
    expect(f.action().status).toBe('open');
});

test.each(['absent', 'empty array'])('the first claim accepts %s timing on the saved request', async shape => {
    const f = fixture();
    expect((await f.post())?.status).toBe(202);
    if (shape === 'empty array') f.requests()[0].timing = [];
    f.reopen();
    expect((await f.post())?.status).toBe(202);
    await f.pump();
    expect(f.requests()[0].timing).toHaveLength(1);
    expect(f.store.retainedEventIds('work-claimed', f.requests()[0].id, claimMessage)).toHaveLength(1);
    expect(f.action().status).toBe('resolved');
});

test.each(['retained claim and timing', 'event only', 'embedded timing only'])(
    'restart before execution conserves %s and dispatches the next equal-rank operation',
    async witness => {
        const f = fixture();
        expect((await f.post())?.status).toBe(202);
        const requestId = f.requests()[0].id;
        f.advance();
        const second = enqueueRequest(f.store, 'check-it', '', '', 'operations');
        const snapshot = join(f.root, 'claimed.sqlite');
        const originalSelection = f.items();
        const first = originalSelection.find(item => item.work.id === requestId)!;
        expect(first.rank).toBe(originalSelection.find(item => item.work.id === second.id)?.rank);
        expect(first.enqueuedAt < second.requestedAt).toBe(true);
        f.store.listeners.add(event => {
            if (event.kind !== 'work-claimed' || event.ticket !== requestId) return;
            expect(f.requests()[0].status).toBe('queued');
            f.store.db.prepare('VACUUM INTO ?').run(snapshot);
        });
        await f.pump(originalSelection);
        f.reopenFrom(snapshot);
        const claim = f.store.db.prepare('SELECT id FROM work_claims WHERE work_key=?').get(claimKey(f, requestId)) as { id: string };
        const events = f.store.retainedEventIds('work-claimed', requestId, claimMessage);
        expect(events).toHaveLength(1);
        expect(f.requests()[0].status).toBe('queued');
        expect(f.checkpoint().disposition).toBeUndefined();
        if (witness !== 'retained claim and timing') {
            f.store.db.prepare('DELETE FROM work_claims WHERE id=?').run(claim.id);
            f.store.db.prepare("DELETE FROM admissions WHERE kind='claim' AND ref=?").run(claim.id);
            f.store.db.prepare('DELETE FROM queue_timings WHERE claim_id=?').run(claim.id);
            if (witness === 'event only') delete f.requests()[0].timing;
            else f.store.db.prepare('DELETE FROM events WHERE id=?').run(events[0]);
            f.reopen();
        }
        await expect(f.post()).rejects.toThrow('dispatch evidence');
        expect(f.items().find(item => item.work.id === requestId)?.eligibility.state).toBe('blocked');
        await f.pump();
        expect(f.store.retainedEventIds('work-claimed', requestId, claimMessage))
            .toEqual(witness === 'embedded timing only' ? [] : events);
        expect(f.store.db.prepare('SELECT id FROM work_claims WHERE work_key=?').all(claimKey(f, requestId)))
            .toEqual(witness === 'retained claim and timing' ? [claim] : []);
        expect(f.store.db.prepare('SELECT claim_id FROM queue_timings WHERE work_key=?').all(claimKey(f, requestId)))
            .toEqual(witness === 'retained claim and timing' ? [{ claim_id: claim.id }] : []);
        expect(f.store.retainedEventIds('work-claimed', second.id, 'check-it claimed by the scheduler.')).toHaveLength(1);
        expect(f.requests().find(row => row.id === second.id)?.status).toBe('completed');
        expect(f.action().status).toBe('open');
        expect(f.execute).not.toHaveBeenCalled();
    },
);

test.each(['extra claim event', 'extra embedded timing', 'different embedded timing', 'SQL timing on a different work key'])(
    'application refuses %s after the scheduler commits its claim',
    async mismatch => {
        const f = fixture();
        expect((await f.post())?.status).toBe(202);
        const request = f.requests()[0];
        let changed = false;
        f.store.listeners.add(event => {
            if (event.kind !== 'work-claimed' || event.ticket !== request.id || changed) return;
            changed = true;
            if (mismatch === 'extra claim event') f.store.emit(event.kind, event.message, event.role, event.ticket);
            else if (mismatch === 'extra embedded timing') request.timing!.push({ ...request.timing![0] });
            else if (mismatch === 'different embedded timing') request.timing![0].queueMs++;
            else f.store.db.prepare('UPDATE queue_timings SET work_key=? WHERE work_key=?')
                .run(claimKey(f, 'another-request'), claimKey(f, request.id));
        });
        await f.pump();
        expect(changed).toBe(true);
        expect(f.requests()[0]).toMatchObject({ status: 'blocked', detail: expect.stringContaining('claim, timing and event do not agree') });
        expect(f.checkpoint().disposition).toBeUndefined();
        expect(f.action().status).toBe('open');
    },
);

test.each(['array-like timing', 'incomplete matching copies'])('application refuses %s for the current claim', async shape => {
    const f = fixture();
    expect((await f.post())?.status).toBe(202);
    const request = f.requests()[0];
    f.store.listeners.add(event => {
        if (event.kind !== 'work-claimed' || event.ticket !== request.id) return;
        const measured = request.timing![0];
        if (shape === 'array-like timing') Object.assign(request, { timing: { 0: measured, length: 1 } });
        else {
            const partial = { stage: measured.stage, claimedAt: measured.claimedAt };
            Object.assign(request, { timing: [partial] });
            f.store.db.prepare('UPDATE queue_timings SET body=? WHERE work_key=?')
                .run(JSON.stringify(partial), claimKey(f, request.id));
        }
    });
    await f.pump();
    expect(f.store.retainedEventIds('work-claimed', request.id, claimMessage)).toHaveLength(1);
    expect(f.requests()[0]).toMatchObject({
        status: 'blocked',
        detail: expect.stringContaining(shape === 'array-like timing' ? 'retained timing is unreadable' : 'claim, timing and event do not agree'),
    });
    expect(f.checkpoint().disposition).toBeUndefined();
    expect(f.action().status).toBe('open');
});

test('selection cannot create dispatch evidence for a now interrupted saved request', async () => {
    const f = fixture();
    expect((await f.post())?.status).toBe(202);
    const id = f.requests()[0].id, selection = f.items();
    expect(selection.find(item => item.work.id === id)?.eligibility.state).toBe('runnable');
    f.requests()[0].status = 'interrupted';
    await f.pump(selection);
    expect(f.store.db.prepare('SELECT 1 FROM work_claims UNION ALL SELECT 1 FROM queue_timings').all()).toEqual([]);
    expect(f.store.retainedEventIds('work-claimed', id, claimMessage)).toEqual([]);
});

test('first application refuses a post-claim collision while preserving the unrelated saved request', async () => {
    const f = fixture();
    expect((await f.post())?.status).toBe(202);
    const request = f.requests()[0], originalAction = structuredClone(f.action());
    const unrelated: HarnessRequest = { ...request, action: 'check-it', key: 'another-target', status: 'interrupted', detail: 'Keep my original details.' };
    delete unrelated.checkpointDisposition;
    const unrelatedBefore = structuredClone(unrelated);
    f.store.listeners.add(event => {
        if (event.kind === 'work-claimed' && event.ticket === request.id) f.requests().unshift(unrelated);
    });
    await f.pump();
    expect(f.requests()[0]).toEqual(unrelatedBefore);
    expect(f.requests()[1]).toMatchObject({ status: 'blocked', detail: expect.stringContaining('missing or ambiguous') });
    expect(f.checkpoint().disposition).toBeUndefined();
    expect(f.action()).toEqual(originalAction);
    expect(f.store.db.prepare("SELECT 1 FROM events WHERE json_extract(body,'$.kind')='checkpoint-disposed-before-admission'").all()).toEqual([]);
    await expect(f.post()).rejects.toThrow('missing or ambiguous');
    expect(f.store.retainedEventIds('work-claimed', request.id, claimMessage)).toHaveLength(1);
});

test('a same-ID mixed-action collision already saved prevents a repeat or a disposition claim', async () => {
    const f = fixture();
    expect((await f.post())?.status).toBe(202);
    const request = f.requests()[0];
    f.requests().push({ ...request, action: 'check-it', status: 'interrupted' });
    await expect(f.post()).rejects.toThrow('missing or ambiguous');
    await f.pump();
    expect(f.store.retainedEventIds('work-claimed', request.id, claimMessage)).toEqual([]);
    expect(f.action().status).toBe('open');
});

test.each(['before repeat and claim', 'after claim', 'unrelated'])('a configured hold %s is matched to the exact request', async point => {
    const f = fixture();
    expect((await f.post())?.status).toBe(202);
    const request = f.requests()[0], selection = f.items();
    const holdKey = point === 'unrelated' ? 'unrelated-disposition-test' : request.id;
    const existing = HOLDS[holdKey];
    const hold = () => { HOLDS[holdKey] = 'Fixture custody hold'; };
    cleanups.unshift(() => { if (existing === undefined) delete HOLDS[holdKey]; else HOLDS[holdKey] = existing; });
    if (point === 'after claim') {
        f.store.listeners.add(event => { if (event.kind === 'work-claimed' && event.ticket === request.id) hold(); });
    } else {
        hold();
        if (point === 'before repeat and claim')
            await expect(f.post()).rejects.toThrow('competing checkpoint hold');
    }
    await f.pump(selection);
    const events = f.store.retainedEventIds('work-claimed', request.id, claimMessage);
    expect(events).toHaveLength(point === 'before repeat and claim' ? 0 : 1);
    expect(f.action().status).toBe(point === 'unrelated' ? 'resolved' : 'open');
    if (point === 'after claim') expect(f.requests()[0].detail).toContain('competing checkpoint hold');
});
