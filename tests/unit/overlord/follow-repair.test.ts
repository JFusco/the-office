import { expect, test } from 'vitest';
import { compareMemory, recordDeployedFixes } from '../../../server/incidents/deployed-fixes';
import { judgeResumes } from '../../../server/incidents/repair/judge-resumes';
import { dispatchResumes } from '../../../server/incidents/repair/resume-arrivals';
import { settleIncidents } from '../../../server/incidents/repair/settle-incidents';
import { followOffice } from '../../../server/overlord/follow-office';
import { fakeGitHub, historyCall } from '../incidents/github-fake';
import { later } from '../incidents/incident-fixture';
import { ENABLED, FIX, OPERATION, PAUSED, RELEASE, VERIFIED } from '../incidents/repair/resume-fixture';
import { operations, progression } from './follow-fixture';

test('holds a diagnosed unpublished case when main moves', async () => {
    const f = progression();
    await f.until(row => row.stage === 'prepare');
    f.a.search.main = '2'.repeat(40);
    await f.step();
    expect(f.read()).toMatchObject({ stage: 'held', reason: 'main changed' });
    expect(f.journal.active()).toBeUndefined();
    expect(f.dispatch).toEqual([]);
});

test('holds a definitive refusal returned by the original publication attempt', async () => {
    const f = progression();
    await f.until(row => row.stage === 'prepare');
    let refused = false;
    f.io.publish = async () => {
        expect(f.read().pending).toBeDefined();
        refused = true;
        throw Error('Preflight refusal');
    };
    f.io.refused = () => refused;
    await f.step();
    expect(f.read()).toMatchObject({ stage: 'held', reason: 'The original App request was refused before dispatch.' });
    expect(f.read().pending).toBeUndefined();
    expect(f.dispatch).toEqual([]);
});

test('a repair waits for the reviewed merge result, one controller run and Office verification for both stops', async () => {
    const f = progression(), { w, a, read, step, dispatch, checks, status } = f;
    await f.until(row => !!row.verified.ready);
    expect(read()).toMatchObject({ issue: 38, pr: 59, stage: 'deliver' });
    await step();
    for (const change of [{ green: false }, { base: checks.head }, { head: checks.tree }, { tree: checks.base }, { mergeable: false }]) {
        a.checks = { ...checks, ...change };
        await step();
        expect(dispatch).toEqual(operations.slice(0, 4));
    }
    await f.bind();
    expect(dispatch).toEqual(operations);
    expect(f.diagnose).toHaveBeenCalledOnce();
    expect(f.prepare).toHaveBeenCalledOnce();
    expect(w.ledger.get(w.id)).toMatchObject({ state: 'shipped', fixes: [{ commit: FIX }] });
    status.control = PAUSED;
    await step();
    status.control = ENABLED;
    status.idle = false;
    await step();
    expect(f.deploy).not.toHaveBeenCalled();
    status.idle = true;
    await step();
    expect(read().launch).toBe('reserved');
    // Only the controller outside the lock records the actual return.
    f.journal.save({ ...read(), launch: 'returned' });
    await step();
    expect(read()).toMatchObject({ launch: 'returned', stage: 'observe' });
    expect(f.deploy).toHaveBeenCalledOnce();

    w.pass(3);
    await recordDeployedFixes({ ledger: w.ledger, identity: () => VERIFIED, loadedHash: VERIFIED.hash,
        execute: fakeGitHub({ [historyCall(FIX, RELEASE)]: { status: 'ahead' } }).execute, now: later(4), memory: compareMemory() });
    const office = { ledger: w.ledger, entries: [{ store: w.store }], running: () => ({ commit: RELEASE, operation: OPERATION }),
        fenced: () => false, report: (detail: string) => { throw Error(detail); } };
    await step();
    expect(read().outcomes?.map(s => s.status)).toEqual(['due', 'due']);
    expect(w.store.state.coordination?.requests ?? []).toHaveLength(0);
    expect(dispatchResumes({ ...office, control: { read: () => ENABLED }, now: () => later(5) }).admitted).toHaveLength(2);
    for (const [index, job] of w.jobs().entries()) {
        Object.assign(job, { stage: 'lead-pr', status: 'queued' });
        judgeResumes({ ...office, now: () => later(6 + index) });
        settleIncidents({ ...office, now: () => later(7 + index) });
        await step();
        expect(read().stage).toBe(index ? 'done' : 'observe');
        expect(read().outcomes?.map(s => s.status)).toEqual(['advanced', index ? 'advanced' : 'admitted']);
    }
    await step();
    expect(f.journal.active()).toBeUndefined();
    expect(w.store.state.coordination?.requests).toHaveLength(2);
    expect(f.deploy).toHaveBeenCalledOnce();
    expect(dispatch).toEqual(operations);
});

test.each([...operations, 'repair-started', 'fix-bound'] as const)('lost %s response reuses the saved action or ledger event', async lost => {
    const f = progression(lost);
    await expect(f.bind()).rejects.toThrow('Lost response');
    if (lost === 'fix-bound') {
        const release = f.io.inspectRelease;
        const event = f.w.ledger.get(f.w.id)!.fixes!.at(-1)!.event;
        expect(f.read().binding).toEqual(f.event.mock.calls.at(-1)![0]);
        expect(f.read().binding).toMatchObject({ eventId: event, reference: FIX });
        f.io.inspectRelease = async () => ({ ...await release(), events: [] });
        await f.step();
        expect(f.read().merge).toBeUndefined();
        expect(f.deploy).not.toHaveBeenCalled();
        f.io.inspectRelease = async () => {
            const view = await release();
            view.incident.subjects[0].status = 'cleared';
            return view;
        };
        // The Office cleared a stop before the observer came back. No new owner search should be needed.
        f.io.inspect = async () => null;
    } else if (lost !== 'repair-started') {
        expect(f.read().pending?.action.kind).toBe(lost);
    }
    await f.bind();
    expect(f.dispatch).toEqual(operations);
    expect(f.recover).toEqual(lost === 'repair-started' || lost === 'fix-bound' ? [] : [lost]);
    expect(f.w.ledger.events(f.w.id).filter(e => ['repair-started', 'fix-bound'].includes(e.kind)).map(e => e.kind))
        .toEqual(['repair-started', 'fix-bound']);
    expect(f.event).toHaveBeenCalledTimes(2);
    expect(f.read()).toMatchObject({ merge: FIX, issue: 38, pr: 59 });
    expect(f.read().pending).toBeUndefined();
    expect(f.read().binding).toBeUndefined();
    expect(f.prepare).toHaveBeenCalledOnce();
});

test.each(['repair-started', 'fix-bound'])('an invisible %s receipt never causes a second POST', async kind => {
    const f = progression(), inspect = f.io.inspectRelease;
    const posts: unknown[] = [];
    const office = followOffice('/synthetic', 4318, async (_, options) => {
        if (options?.method === 'POST') {
            posts.push({ request: JSON.parse(String(options.body)), saved: f.read().binding });
            throw Error('Lost POST reply');
        }
        return Response.json(await inspect());
    });
    f.io.event = async (event, reserve) => {
        if (!('kind' in event) || event.kind !== kind) return f.event(event, reserve);
        reserve();
        await office.event(f.w.id, event);
    };
    await expect(f.bind()).rejects.toThrow('Inconsistent Office provider evidence');
    const saved = f.read().binding!;
    expect(saved).toMatchObject({ kind, expectedRevision: f.w.ledger.get(f.w.id)!.revision });
    const waiting = async () => {
        await f.step();
        expect(f.read().binding).toEqual(saved);
        expect(f.read().merge).toBeUndefined();
        expect(f.deploy).not.toHaveBeenCalled();
        expect(posts).toEqual([{ request: saved, saved }]);
    };
    await waiting();
    await waiting();
    // The original POST finally appears in the synthetic Office ledger.
    await f.event(saved, () => {});
    const view = await inspect(), receipt = view.events.find(e => e.id === saved.eventId)!;
    const { eventId, ...request } = saved;
    const wrongRevision = { ...request, expectedRevision: request.expectedRevision + 1 };
    const wrongPayload = request.kind === 'repair-started' ? { ...request, issue: request.issue + 1 } : { ...request, bindings: [] };
    for (const events of [[receipt, receipt], [{ ...receipt, body: { request: wrongRevision } }],
        [{ ...receipt, body: { request: wrongPayload } }]]) {
        f.io.inspectRelease = async () => ({ ...view, events });
        await waiting();
    }
    if (saved.kind === 'fix-bound') {
        const row = f.read();
        // A legacy reservation lacks the request. Even an apparently matching event cannot complete it.
        Object.assign(row, { binding: { eventId, reference: saved.reference } });
        f.journal.save(row);
        f.io.inspectRelease = inspect;
        await f.step();
        expect(f.read().binding).toEqual(row.binding);
        expect(f.read().merge).toBeUndefined();
        f.journal.save({ ...row, binding: saved });
    }
    f.io.inspectRelease = inspect;
    await f.step();
    expect(f.read().binding).toBeUndefined();
    await f.bind();
    expect(f.read().merge).toBe(FIX);
    expect(posts).toHaveLength(1);
});

test('an already dispatched issue still reconciles when the delivery approval and routes disappear', async () => {
    const f = progression('issue');
    await expect(f.bind()).rejects.toThrow('Lost response');
    f.a.publication = new Set();
    f.status.approved = false;
    await f.step();
    expect(f.recover).toEqual(['issue']);
    expect(f.read().issue).toBe(38);
    await f.step();
    expect(f.event).not.toHaveBeenCalled();
    expect(f.dispatch).toEqual(['issue']);
});

test('an incident preflight refusal spends no request before dispatch', async () => {
    const f = progression();
    f.io.event = async () => { throw Error('Approval changed'); };
    await expect(f.bind()).rejects.toThrow('Approval changed');
    expect(f.read().binding).toBeUndefined();
    f.io.event = f.event;
    await f.bind();
    expect(f.read().merge).toBe(FIX);
});

test.each(['confirmed', 'lost'])('a %s binding survives reload and rejects a later event for the same merge', async reply => {
    const f = progression(reply === 'lost' ? 'fix-bound' : undefined);
    if (reply === 'lost') await expect(f.bind()).rejects.toThrow('Lost response');
    await f.bind();
    const view = await f.io.inspectRelease(), fix = view.incident.fixes!.at(-1)!;
    expect(f.read()).toMatchObject({ merge: FIX, fixEvent: fix.event });
    f.status.idle = false;
    await f.step();
    const previous = f.read();
    expect(previous.stage).toBe('release');
    expect(previous.outcomes).toHaveLength(2);
    // A recurrence bound the identical commit and already advanced its own subjects.
    view.incident.fixes!.push({ ...fix, event: 'bind-' + '9'.repeat(64), outcomes: fix.bindings.map(b => ({
        subject: b.subject, outcome: 'advanced', detail: 'New repair', event: 'another outcome', at: later(6).toISOString(),
    })) });
    f.io.inspectRelease = async () => view;
    f.status.idle = true;
    await f.step();
    await f.step();
    expect(f.read()).toMatchObject({ stage: 'held', fixEvent: fix.event, merge: FIX, outcomes: previous.outcomes });
    expect(f.read().launch).toBeUndefined();
    expect(f.deploy).not.toHaveBeenCalled();
});

test.each(['merge only', 'observed without a request'])('never adopts a binding from %s', async prior => {
    const f = progression();
    await f.bind();
    const row = f.read();
    delete row.fixEvent;
    if (prior === 'observed without a request') delete row.merge;
    f.journal.save(row);
    await f.step();
    expect(f.read().stage).toBe('held');
    expect(f.read().merge).toBe(row.merge);
    expect(f.read().fixEvent).toBeUndefined();
    expect(f.read().outcomes).toBeUndefined();
    expect(f.deploy).not.toHaveBeenCalled();
});

test('a controller interruption or a refused schedule cannot trigger a second launch', async () => {
    for (const crash of [true, false]) {
        const f = progression();
        await f.bind();
        if (crash) {
            f.deploy.mockRejectedValueOnce(Error('Interrupted'));
            await expect(f.step()).rejects.toThrow('Interrupted');
            expect(f.read().launch).toBe('reserved');
        } else {
            f.deploy.mockResolvedValueOnce(false);
            await f.step();
            expect(f.read().stage).toBe('held');
        }
        await f.step();
        await f.step();
        expect(f.deploy).toHaveBeenCalledOnce();
        expect(f.read().stage).not.toBe('done');
    }
});

test('a changed owner, revised head and stale reviewer stop publication before the next App step', async () => {
    const f = progression();
    await f.until(row => !!row.candidate);
    f.a.search.competingOwner = 'active owner';
    await f.step();
    expect(f.dispatch).toEqual(['issue']);
    f.a.search.competingOwner = null;
    await f.step();
    const branch = f.a.search.branch!;
    f.a.search.branch = { ...branch, head: f.a.source };
    await f.step();
    expect(f.dispatch).toEqual(['issue', 'push']);
    f.a.search.branch = branch;
    const row = f.read();
    row.review!.fingerprint = '0'.repeat(64);
    f.journal.save(row);
    await f.step();
    expect(f.read().stage).toBe('held');
    expect(f.dispatch).toEqual(['issue', 'push']);
    expect(f.prepare).toHaveBeenCalledOnce();
});

test('a learning diagnosis and an approval for another tree each hold without a speculative retry', async () => {
    const learning = progression();
    learning.diagnose.mockResolvedValueOnce({ route: 'learning', summary: 'Established procedure' });
    await learning.step();
    await learning.step();
    expect(learning.read().stage).toBe('held');
    expect(learning.diagnose).toHaveBeenCalledOnce();
    expect(learning.dispatch).toEqual([]);
    const stale = progression();
    stale.review.fingerprint = '0'.repeat(64);
    await stale.until(row => row.stage === 'held');
    expect(stale.prepare).toHaveBeenCalledOnce();
    expect(stale.read().candidate).toBeUndefined();
    expect(stale.dispatch).toEqual(['issue']);
});
