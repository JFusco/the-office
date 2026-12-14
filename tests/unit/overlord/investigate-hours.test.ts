import { mkdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, onTestFinished, test, vi } from 'vitest';
import { actionFacts } from '../../../server/incidents/action-facts';
import { checkIncidents, ledger, type RecoveryTarget } from '../../../server/overlord/check-incidents';
import { driveOffice, recoveryStatus } from '../../../server/overlord/drive-office';
import type { HoursActions } from '../../../server/overlord/investigate-hours';
import { recoveryRoute } from '../../../server/overlord/recovery-route';
import { assessHours } from '../../../server/time/hours-proof';
import { hoursFixture } from '../time/hours-fixture';
import { fixture, issue } from './fixture';

function setup() {
    const { store, entryId, execute, board, addWork } = hoursFixture();
    onTestFinished(() => store.db.close());
    const { dir, active: { commit } } = fixture(), root = join(dir, 'overlord');
    mkdirSync(root, { mode: 0o700 });
    writeFileSync(join(root, 'recovery.key'), 'c'.repeat(64), { mode: 0o600 });
    const file = join(root, 'hours-approval.json'), now = new Date();
    vi.spyOn(store.clock, 'now').mockReturnValue(now);
    store.state.paused = false;
    const original = issue(), projectId = store.project.id, expected = 'uncertain-effect';
    const subject = { ...original.subjects[0], kind: 'outbox', sources: ['outbox'], projectId, stage: 'time', id: 'time:' + entryId,
        stop: null, expected, unsettledEffect: true };
    const incident = { ...original, expected, cause: { ...original.cause, source: 'outbox', kind: 'time' },
        subjects: [subject, { ...subject, projectId: 'sibling' }] };
    const stores = new Map([[projectId, store]]);
    const live = ledger.parse({ incidents: [{ ...incident, actionFacts: actionFacts(incident as never, stores) }] });
    const targets: RecoveryTarget[] = [];
    const report = checkIncidents(live.incidents, new Set([projectId]), new Map(), target => targets.push(target));
    expect(report.selected).toBeNull();
    expect(report.rows[0].actions.find(item => item.projectId === projectId)?.owner).toBe('Overlord');
    expect(targets).toHaveLength(1);
    expect(targets[0].digests).toHaveLength(2);
    const offices = { stores: () => stores, entries: new Map([[projectId, { store }]]),
        serviceInstanceId: 'one', fenced: () => false, resumes: { read: () => ({ enabled: true }) },
        sessions: { forProject: () => ({ fresh: true, complete: true }) }, incidents: { current: () => [incident] },
        projection: () => [] };
    const assess = vi.fn<HoursActions['assess']>((s, id, _, hold) => assessHours(s, id, execute, hold));
    const correct = vi.fn<HoursActions['correct']>(async (_, __, authorized) =>
        ({ status: authorized() ? 'verified' : 'held', reason: 'private detail', effectId: 'private' }));
    const request: typeof fetch = async (input, init) => {
        const req = new Request(input, init);
        req.headers.set('content-length', String(Buffer.byteLength(String(init?.body))));
        return (await recoveryRoute(req, new URL(req.url), { offices } as never,
            { data: dir, release: () => commit, hours: { assess, correct } }))!;
    };
    const wake = async () => {
        await driveOffice(root, { request, port: 4318 }, { instance: 'one', commit, targets }, now.toISOString(), () => true);
        const last = recoveryStatus(root).lastDrive;
        expect(last?.outcome).toBe('received');
        return last?.hours ?? [];
    };
    const approve = (fingerprint: string) => writeFileSync(file, JSON.stringify({
        version: 1, projectId, entryId, publicationId: 'retry', commit, fingerprint,
        issuedAt: now.toISOString(), expiresAt: new Date(+now + 600_000).toISOString(),
    }), { mode: 0o600 });
    return { wake, approve, assess, correct, board, targets, incident, store, file, addWork, subject };
}

test('an actual drive proposes the new measured total and only admits the matching publication', async () => {
    const { wake, approve, correct, addWork } = setup();
    addWork();
    const [proposal] = await wake();
    expect(proposal).toMatchObject({ state: 'proposed', seconds: 2700, intendedValue: 0.75, attemptedValue: 0.5, previousValue: 0.25 });
    expect(proposal).not.toHaveProperty('sourceIds');
    expect(correct).not.toHaveBeenCalled();
    approve('a'.repeat(64));
    expect(await wake()).toMatchObject([{ state: 'approval-mismatch' }]);
    expect(correct).not.toHaveBeenCalled();
    if (proposal.state !== 'proposed') throw Error();
    approve(proposal.fingerprint);
    expect(await wake()).toEqual([{ projectId: 'library', entryId: proposal.entryId, state: 'verified' }]);
    expect(correct).toHaveBeenCalledTimes(1);
});

test('a conflicting field, lost authority, incomplete batch and stale ownership cannot authorize a correction', async () => {
    const { wake, approve, assess, correct, board, targets, store, file } = setup();
    const [proposal] = await wake();
    if (proposal.state !== 'proposed') throw Error();
    approve(proposal.fingerprint);
    board.value = 3;
    expect(await wake()).toMatchObject([{ state: 'field-changed' }]);
    board.value = 0.25;
    const original = assess.getMockImplementation()!;
    assess.mockImplementationOnce(async (...args) => {
        unlinkSync(file);
        return original(...args);
    });
    expect(await wake()).toMatchObject([{ state: 'approval-mismatch' }]);
    store.state.draining = true;
    expect(await wake()).toEqual([]);
    store.state.draining = false;
    targets[0].digests.pop();
    expect(await wake()).toEqual([]);
    expect(correct).not.toHaveBeenCalled();
});

test.each(['prepared', 'rejected', 'uncertain'])('a stale %s intent cannot solicit a second approval', async status => {
    const { store, wake, correct } = setup();
    const id = 'github-hours-correction:library:retry';
    vi.spyOn(store, 'getEffect').mockImplementation(key => key !== id ? undefined : {
        id, status, payload: { fingerprint: 'old' }, dispatchedAt: status === 'uncertain' ? new Date().toISOString() : '',
    } as never);
    expect(await wake()).toMatchObject([{ state: status === 'uncertain' ? 'uncertain' : 'held' }]);
    expect(correct).not.toHaveBeenCalled();
});
