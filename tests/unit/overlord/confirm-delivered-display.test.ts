import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { expect, test, vi } from 'vitest';
import type { ResumeSwitch } from '../../../src/contracts/incidents';
import { displayAuthority } from '../../../server/overlord/display-authority';
import { followStatus, withFollowCheckpoint } from '../../../server/overlord/follow-checkpoint';
import { followOffice } from '../../../server/overlord/follow-office';
import { followPolicy } from '../../../server/overlord/follow-policy';
import type { Follow } from '../../../server/overlord/follow-repair';
import { followWake } from '../../../server/overlord/follow-wake';
import { database } from '../../../server/overlord/read-checkpoint';
import { releasePaths } from '../../../server/release/release-paths';
import type { Store } from '../../../server/store/store';
import { merge, source } from '../incidents/display-fixture';
import { later } from '../incidents/incident-fixture';
import { laterDisplay, tip } from '../incidents/later-display-fixture';
import { displayDelivery } from './display-delivery-fixture';
import { checkpointFixture, diagnostic } from './follow-checkpoint-fixture';

const wait = 'Await proof of the original display repair in the active release.';

function claim(store: Store, key: string) {
    expect(store.claimWork({ projectId: store.project.id, kind: 'reconciliation', id: key }, 'Overlord', 'follow', 'operations')).toBeTruthy();
}

async function setup({ patch, withdrawn = true, seed }: {
    patch?: Partial<Follow>;
    withdrawn?: boolean;
    seed?: (row: Follow, store: Store, f: ReturnType<typeof laterDisplay>) => void;
} = {}) {
    const f = laterDisplay(), { data, dir, file, observation } = await checkpointFixture();
    await f.watch.compare();
    expect(f.run().admitted).toEqual([f.spec.subject]);
    const select = (probe: string) => writeFileSync(join(dir, 'display-check.json'), JSON.stringify({ version: 1, probe }), { mode: 0o600 });
    select(f.spec.probe);
    writeFileSync(file, JSON.stringify({ ...diagnostic, mode: 'deliver', grant: displayAuthority(source, f.spec.probe)!.grant }));
    const row = await withFollowCheckpoint(data, true, async ({ store, hash, journal }) => {
        const original = { ...displayDelivery(f, store), policy: hash, ...patch };
        seed?.(original, store, f);
        journal.save(original);
        return journal.find(original.key)!;
    });
    if (withdrawn) writeFileSync(file, JSON.stringify(diagnostic));
    const { status: _, ...release } = f.release;
    const active = { ...release, previous: 'f'.repeat(40), version: 1 as const, serviceInstanceId: 'activated' };
    const saveActive = (patch?: Partial<typeof active>) =>
        writeFileSync(releasePaths(data).active, JSON.stringify({ ...active, ...patch }), { mode: 0o600 });
    saveActive();
    const info = { ok: true, mode: 'running', serviceInstanceId: 'running', busy: true, release: f.release,
        readiness: [], repairResumes: f.control.read() as ResumeSwitch | undefined, fence: { status: 'open' } };
    const result = { incident: f.current(), events: f.events() };
    const request = vi.fn(async (url: URL | RequestInfo, init?: RequestInit) => {
        if (init?.method) throw Error('unexpected mutation');
        const path = new URL(String(url)).pathname;
        if (path === '/api/health') return Response.json(info);
        if (path === '/api/incidents/' + f.id) return Response.json(result);
        throw Error('unexpected request');
    });
    const forbidden = vi.fn((): never => { throw Error('no operations or deployment'); });
    const office = followOffice(data, 4318, request);
    const wake = (reconcile = false) => followWake(data, 4318, reconcile ? { status: 'reconcile' } : { status: 'checked', mode: 'drive', observation: {
        ...observation, instance: 'running', commit: tip, rows: [], selected: null,
    } }, { operations: forbidden, deployFollow: forbidden, followOffice: () => office });
    const snapshot = () => {
        const db = new DatabaseSync(database(dir), { readOnly: true });
        try {
            return {
                row: JSON.parse(String(db.prepare('SELECT body FROM overlord_follow WHERE id=?').get(row!.key)?.body)) as Follow,
                claims: db.prepare('SELECT id, status, body FROM work_claims ORDER BY id').all(),
                effects: db.prepare('SELECT id, status, body FROM effects ORDER BY id').all(),
            };
        } finally { db.close(); }
    };
    return { f, row: row!, data, dir, file, wake, forbidden, saveActive, result, request, office, select, snapshot, info };
}

test.each([true, false])('only the private case finishes in the later release, with grant withdrawn = %s', async withdrawn => {
    const { f, row, data, dir, wake, forbidden, request, office } = await setup({ withdrawn });
    const policy = followPolicy(dir)!;
    await expect(office.inspectRelease(row.id, { source })).rejects.toThrow();
    expect(await wake()).toMatchObject({ incident: row.id, stage: 'done' });
    expect(followStatus(dir)[0]).toMatchObject({ stage: 'done', commitId: merge, independentRelease: tip });
    const saved = await withFollowCheckpoint(data, true, async ({ journal, store }) => {
        expect(store.activeClaims()).toEqual([]);
        expect(store.db.prepare('SELECT COUNT(*) n FROM effects').get()?.n).toBe(5);
        return journal.find(row.key);
    });
    expect(saved).toEqual({ ...row, reason: expect.stringContaining('independently'), stage: 'done',
        independent: f.current().fixes![0].deployed!.release, outcomes: [{ subject: f.spec.subject, status: 'advanced' }] });
    request.mockClear();
    await wake();
    expect(request).not.toHaveBeenCalled();
    expect(forbidden).not.toHaveBeenCalled();
    expect(followPolicy(dir)).toEqual(policy);
});

test('stale health, missing comparison, revoked selection and changed policy leave the case intact', async () => {
    const { f, dir, file, wake, saveActive, result, forbidden, select, request } = await setup();
    const original = followStatus(dir);
    saveActive({ activatedAt: new Date(0).toISOString() });
    await wake();
    saveActive();
    const events = result.events;
    result.events = events.filter(event => event.kind !== 'resume-outcome');
    await wake();
    result.events = events;
    select('unknown');
    await wake();
    select(f.spec.probe);
    const read = request.getMockImplementation()!;
    request.mockImplementationOnce(async (...args) => {
        writeFileSync(file, JSON.stringify(diagnostic) + '\n');
        return read(...args);
    });
    await wake();
    expect(followStatus(dir)).toEqual(original);
    expect(forbidden).not.toHaveBeenCalled();
});

test.each([{ launch: 'reserved' as const }, { manifestDigest: 'a'.repeat(64) }, { fixEvent: 'other' },
    { reviews: {} }, { verified: {} }])('a changed or previously reserved case is never repurposed %j', async change => {
    const { dir, wake, forbidden } = await setup({ patch: change });
    const original = followStatus(dir);
    await wake();
    expect(followStatus(dir)).toEqual(original);
    expect(forbidden).not.toHaveBeenCalled();
});

test.each([false, true])('retires only the original claim with reconcile wake = %s', async reconcile => {
    const { f, row, data, wake, snapshot, forbidden, request } = await setup({ seed: (row, store) => claim(store, row.key) });
    const before = snapshot();
    expect(before.claims.filter(claim => claim.status === 'running')).toHaveLength(1);
    expect(await wake(reconcile)).toMatchObject({ stage: 'done', incident: row.id });
    const saved = snapshot();
    expect(saved.row).toMatchObject({ stage: 'done', independent: f.current().fixes![0].deployed!.release });
    expect(saved.claims).toMatchObject(before.claims.map(({ id, status }) =>
        ({ id, status: status === 'running' ? 'interrupted' : status })));
    expect(await withFollowCheckpoint(data, true, async ({ store }) => store.activeClaims())).toEqual([]);
    expect(saved.effects).toEqual(before.effects);
    request.mockClear();
    await wake(reconcile);
    expect(snapshot()).toEqual(saved);
    expect(request).not.toHaveBeenCalled();
    expect(forbidden).not.toHaveBeenCalled();
    expect(f.github.calls).toEqual([f.call]);
});

test.each(['receipt', 'unrelated claim', 'unsettled effect'])('holds the case with conflicting %s', async conflict => {
    const { row, wake, saveActive, snapshot, forbidden } = await setup({ seed: (row, store) => {
        claim(store, conflict === 'unrelated claim' ? '1'.repeat(64) : row.key);
        if (conflict === 'unsettled effect')
            store.putEffect({ ...store.getEffect(row.verified.merge!)!, id: 'unsettled', status: 'uncertain' });
    } });
    if (conflict === 'receipt') saveActive({ commit: '2'.repeat(40) });
    const before = snapshot();
    expect(await wake()).toEqual({ incident: row.id, reason: wait });
    await wake(true);
    expect(snapshot()).toEqual(before);
    expect(forbidden).not.toHaveBeenCalled();
});

test.each(['matching', 'missing event', 'changed revision'])('reads back the saved binding with %s evidence', async evidence => {
    const { f, row, wake, result, snapshot, forbidden, request } = await setup({ seed: (row, store, f) => {
        row.binding = { ...f.binding, expectedRevision: f.binding.expectedRevision + (evidence === 'changed revision' ? 1 : 0) };
        delete row.merge;
        delete row.fixEvent;
        claim(store, row.key);
    } });
    if (evidence === 'missing event') result.events = result.events.filter(event => event.kind !== 'fix-bound');
    const before = snapshot();
    const outcome = await wake(true);
    if (evidence === 'matching') {
        expect(outcome).toMatchObject({ incident: row.id, stage: 'done' });
        expect(snapshot().row).toMatchObject({ merge, fixEvent: f.binding.eventId, independent: f.current().fixes![0].deployed!.release });
        expect(snapshot().row.binding).toBeUndefined();
    } else {
        expect(outcome).toEqual({ incident: row.id, reason: wait });
        expect(snapshot()).toEqual(before);
    }
    expect(request.mock.calls.every(([, init]) => !init?.method)).toBe(true);
    expect(forbidden).not.toHaveBeenCalled();
    expect(f.github.calls).toEqual([f.call]);
});

test.each(['recorded pause', 'invalid pause', 'missing switch', 'unrecorded pause', 'changing switch'])(
    'uses only stable valid resume control evidence during private completion: %s', async control => {
        const { f, row, wake, info, snapshot, request, forbidden } = await setup();
        const paused = f.control.pause('Pause after verification', later(7));
        info.repairResumes = paused;
        if (control === 'invalid pause') info.repairResumes = { ...paused, invalid: true };
        if (control === 'missing switch') info.repairResumes = undefined;
        if (control === 'unrecorded pause') info.repairResumes = { ...paused, revision: 0, at: null };
        if (control === 'changing switch') {
            const read = request.getMockImplementation()!;
            request.mockImplementationOnce(async (...args) => {
                const response = await read(...args);
                info.repairResumes = f.control.enable(paused.revision, 'Changed during read-back', later(8));
                return response;
            });
        }
        const before = snapshot();
        const outcome = await wake();
        if (control === 'recorded pause') expect(outcome).toMatchObject({ incident: row.id, stage: 'done' });
        else {
            expect(outcome).toEqual({ incident: row.id, reason: wait });
            expect(snapshot()).toEqual(before);
        }
        expect(f.events().filter(event => event.kind === 'resume-admitted')).toHaveLength(1);
        expect(forbidden).not.toHaveBeenCalled();
    },
);

test('a pause before Office admission holds the display recheck', async () => {
    const f = laterDisplay();
    await f.watch.compare();
    expect(f.current().state).toBe('deployed');
    f.control.pause('Pause before verification', later(5));
    expect(f.run()).toMatchObject({ admitted: [], held: [f.spec.subject] });
    expect(f.current().state).toBe('deployed');
    expect(f.events().some(event => event.kind === 'resume-admitted')).toBe(false);
});
