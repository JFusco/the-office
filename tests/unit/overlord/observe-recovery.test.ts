import type { DatabaseSync } from 'node:sqlite';
import { afterEach, expect, test } from 'vitest';
import { judgeResumes } from '../../../server/incidents/repair/judge-resumes';
import { dispatchResumes } from '../../../server/incidents/repair/resume-arrivals';
import { settleIncidents } from '../../../server/incidents/repair/settle-incidents';
import { observeRecovery } from '../../../server/overlord/observe-recovery';
import type { Store } from '../../../server/store/store';
import { later } from '../incidents/incident-fixture';
import { deployedWorld, ENABLED, FIX, OPERATION, PAUSED, RELEASE } from '../incidents/repair/resume-fixture';

const stores: Store[] = [], dbs: DatabaseSync[] = [];
afterEach(() => { stores.splice(0).forEach(s => s.close()); dbs.splice(0).forEach(db => db.close()); });

test('a paused switch, repeated wakes and mixed outcomes leave every admission with the Office', async () => {
    const w = await deployedWorld(stores, dbs, ['1', '2']);
    const context = { ledger: w.ledger, entries: [{ store: w.store }], running: () => ({ commit: RELEASE, operation: OPERATION }),
        fenced: () => false, report: (message: string) => { throw Error(message); } };
    const read = (control = ENABLED) => observeRecovery(w.ledger.get(w.id)!, FIX, control, w.ledger.events(w.id));
    const wake = (control = ENABLED) => dispatchResumes({ ...context, control: { read: () => control }, now: () => later(5) });
    expect(read(PAUSED).state).toBe('paused');
    expect(wake(PAUSED).admitted).toHaveLength(0);
    expect(wake().admitted).toHaveLength(2);
    w.reload();
    wake();
    expect(w.requests()).toHaveLength(2);
    Object.assign(w.jobs()[0], { stage: 'lead-pr', status: 'queued' });
    judgeResumes({ ...context, now: () => later(6) });
    const result = read();
    expect(result.automaticRecoveries).toBe(1);
    expect(result.subjects).toMatchObject([{ recovered: true }, { recovered: false }]);
    expect(read()).toEqual(result);
    expect(w.requests()).toHaveLength(2);
});

test('pausing new admissions preserves the recorded verification and recovery count', async () => {
    const w = await deployedWorld(stores, dbs, ['1']);
    const context = { ledger: w.ledger, entries: [{ store: w.store }], running: () => ({ commit: RELEASE, operation: OPERATION }),
        fenced: () => false, report: (message: string) => { throw Error(message); } };
    dispatchResumes({ ...context, control: { read: () => ENABLED }, now: () => later(5) });
    Object.assign(w.jobs()[0], { stage: 'lead-pr', status: 'queued' });
    judgeResumes({ ...context, now: () => later(6) });
    expect(settleIncidents({ ...context, now: () => later(7) }).verified).toEqual([w.id]);
    const incident = w.ledger.get(w.id)!, events = w.ledger.events(w.id);
    const result = observeRecovery(incident, FIX, ENABLED, events);
    expect(result).toMatchObject({ state: 'verified', automaticRecoveries: 1 });
    expect(observeRecovery(incident, FIX, PAUSED, events)).toEqual(result);
});

test('an absent or withdrawn fix never receives credit for the running release', async () => {
    const w = await deployedWorld(stores, dbs, ['1']);
    const incident = w.ledger.get(w.id)!, events = w.ledger.events(w.id);
    expect(observeRecovery(incident, RELEASE, ENABLED, events).state).toBe('unbound');
    const fix = incident.fixes!.at(-1)!;
    fix.withdrawn = { ...fix.deployed!, deployedAt: fix.deployed!.at, reason: 'not-in-release' };
    delete fix.deployed;
    incident.state = 'shipped';
    expect(observeRecovery(incident, FIX, ENABLED, events)).toMatchObject({ state: 'withdrawn', automaticRecoveries: 0 });
    incident.state = 'recurred';
    expect(observeRecovery(incident, FIX, ENABLED, events).state).toBe('escalate');
});
