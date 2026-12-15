import { afterEach, expect, test } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { Store } from '../../../../server/store/store';
import { coordination } from '../../../../server/scheduling/coordination';
import { projectById } from '../../../../server/office/projects';
import { withAssignment } from '../../../../server/workers/assignment-context';
import { assessDeliveryAuthority, assessDeliveryEligibility, resolveDeliveryWork } from '../../../../server/delivery/harness/delivery-authority';
import { HOLDS } from '../../../../server/office/config';
import { requestCapture } from '../../../../server/features/handoff/capture-store';
import type { TicketJob, WorkKind } from '../../../../src/shared';
const stores: Store[] = [], roots: string[] = [];
afterEach(() => { stores.splice(0).forEach(s => s.close()); roots.splice(0).forEach(p => rmSync(p, { recursive: true, force: true })); delete HOLDS['GH-9999']; });
function fixture() {
    const root = mkdtempSync(resolve(tmpdir(), 'office-authority-')); roots.push(root);
    const store = new Store(':memory:', projectById('cms-field-vocabulary'), root); stores.push(store); store.state.coordination = coordination();
    const job: TicketJob = { id: 'job', key: 'GH-9999', requestedAt: '2026-11-10T00:00:00Z', status: 'working', stage: 'prepare-pr', head: 'a'.repeat(40), pr: 161,
        steps: [], detail: '', worktree: '', branch: 'topic', prUrl: 'https://github.com/JFusco/cms-field-vocabulary/pull/161',
        admission: { kind: 'linked-pr', projectId: store.project.id, jobId: 'job', key: 'GH-9999', reference: 'https://github.com/JFusco/cms-field-vocabulary/pull/161', at: '2026-11-10T00:00:00Z' } } satisfies TicketJob;
    store.state.coordination.jobs = [job];
    const claim = store.claimWork({ projectId: store.project.id, kind: 'delivery', id: job.id }, 'Office', job.stage)!;
    const run = <T>(f: () => T) => withAssignment(claim, 'delivery', f);
    return { store, job, claim, run };
}
test('an admitted exact claim works with unavailable optional context; context never becomes complete', () => {
    const f = fixture(), context = { project: f.store.project.id, key: f.job.key, complete: false, fresh: false, ownership: { status: 'unavailable' } };
    const authority = f.run(() => assessDeliveryAuthority(f.store, f.job, { context }));
    expect(authority.authorized).toBe(true); expect(authority.context).toEqual(context); expect(context.complete).toBe(false);
    expect(assessDeliveryAuthority(f.store, f.job).authorized).toBe(false);
});
test('missing admission, stale persisted claim, foreign lane, wrong stage and subject each refuse execution', () => {
    const f = fixture(), admission = f.job.admission;
    delete f.job.admission; expect(f.run(() => assessDeliveryAuthority(f.store, f.job).authorized)).toBe(false); f.job.admission = admission;
    expect(withAssignment(f.claim, 'operations', () => assessDeliveryAuthority(f.store, f.job).authorized)).toBe(false);
    f.job.stage = 'merge'; expect(f.run(() => assessDeliveryAuthority(f.store, f.job).authorized)).toBe(false); f.job.stage = 'prepare-pr';
    expect(f.run(() => assessDeliveryAuthority(f.store, f.job, { context: { project: 'brain', key: f.job.key, complete: true, fresh: true } }).authorized)).toBe(false);
    f.store.finishClaim(f.claim.id, 'completed'); expect(f.run(() => assessDeliveryAuthority(f.store, f.job).authorized)).toBe(false);
});
test.each(['daily-cto', 'knowledge-rollup', 'knowledge-source', 'retrospective', 'conversation', 'feature', 'maintenance', 'checkpoint', 'notice', 'intake', 'continuation', 'mail'] as WorkKind[])
    ('unrelated %s work does not become a delivery conflict (plan FIND-013)', kind => {
        const f = fixture(); f.store.claimWork({ projectId: f.store.project.id, kind, id: 'unrelated' }, 'other', 'other', 'knowledge');
        expect(f.run(() => assessDeliveryAuthority(f.store, f.job).authorized)).toBe(true);
    });
test('unknown delivery/reconciliation and same-job cross-kind stopping claims block; foreign project does not', () => {
    const f = fixture();
    expect(resolveDeliveryWork(f.store, { projectId: 'brain', kind: 'delivery', id: 'other' }).kind).toBe('unrelated');
    expect(f.run(() => assessDeliveryAuthority(f.store, f.job).authorized)).toBe(true);
    for (const kind of ['delivery', 'reconciliation'] as const) {
        const other = f.store.claimWork({ projectId: f.store.project.id, kind, id: 'unknown' }, 'other', 'other', 'operations')!;
        expect(f.run(() => assessDeliveryAuthority(f.store, f.job).authorized)).toBe(false); f.store.finishClaim(other.id, 'completed');
    }
    const request = { id: 'request', action: 'reconcile-pr-metadata', lane: 'delivery', status: 'working', key: f.job.key, head: f.job.head,
        prMetadataRecovery: { jobId: f.job.id, head: f.job.head }, requestedAt: '2026-11-10T00:00:00Z' } as any;
    f.store.state.coordination!.requests = [request];
    const competitor = f.store.claimWork({ projectId: f.store.project.id, kind: 'reconciliation', id: request.id }, 'other', request.action)!;
    f.store.finishClaim(competitor.id, 'stopping');
    expect(f.run(() => assessDeliveryAuthority(f.store, f.job).authorized)).toBe(false);
    f.store.finishClaim(f.claim.id, 'completed');
    expect(withAssignment(competitor, 'delivery', () => assessDeliveryAuthority(f.store, f.job).authorized)).toBe(false);
});
test('the read-only Overlord investigation can run alongside an exact delivery claim', () => {
    const f = fixture();
    const investigation = f.store.claimWork({ projectId: f.store.project.id, kind: 'reconciliation',
        id: 'overlord-investigation' }, 'Overlord', 'overlord-investigation', 'operations')!;
    expect(investigation.status).toBe('running');
    expect(f.run(() => assessDeliveryAuthority(f.store, f.job))).toMatchObject({ authorized: true, blockers: [] });
    expect(withAssignment(investigation, 'delivery', () => assessDeliveryAuthority(f.store, f.job)).authorized).toBe(false);
});
test.each([
    ['another owner', 'Office', 'overlord-investigation', 'operations'],
    ['another stage', 'Overlord', 'overlord-recovery', 'operations'],
    ['another lane', 'Overlord', 'overlord-investigation', 'delivery'],
] as const)('an investigation-shaped claim with %s remains a possible delivery conflict', (_, owner, stage, lane) => {
    const f = fixture();
    const claim = f.store.claimWork({ projectId: f.store.project.id, kind: 'reconciliation',
        id: 'overlord-investigation' }, owner, stage, lane)!;
    expect(f.run(() => assessDeliveryAuthority(f.store, f.job))).toMatchObject({
        authorized: false, blockers: [claim.id + ': Unidentified delivery or reconciliation claim'],
    });
});
test('eligibility grants no write; drain permits existing stage, pause and hold do not', () => {
    const f = fixture(); f.store.finishClaim(f.claim.id, 'completed'); expect(assessDeliveryEligibility(f.store, f.job).eligible).toBe(true);
    expect(assessDeliveryAuthority(f.store, f.job).authorized).toBe(false);
    const claim = f.store.claimWork(f.claim.work, 'Office', f.job.stage)!;
    f.store.state.draining = true;
    expect(assessDeliveryEligibility(f.store, f.job).eligible).toBe(false);
    expect(withAssignment(claim, 'delivery', () => assessDeliveryAuthority(f.store, f.job).authorized)).toBe(true);
    f.store.state.paused = true; expect(withAssignment(claim, 'delivery', () => assessDeliveryAuthority(f.store, f.job).authorized)).toBe(false);
    f.store.state.paused = false; HOLDS[f.job.key] = 'human'; expect(withAssignment(claim, 'delivery', () => assessDeliveryAuthority(f.store, f.job).authorized)).toBe(false);
});
test('a capture of ticket evidence that is saved in the store is unrelated to a delivery; one that is not saved stays unknown', () => {
    const f = fixture(), target = 'assessment:648da88b-75ea-47a1-acf5-2238e23fccbb', work = { projectId: f.store.project.id, kind: 'reconciliation' as const, id: `evidence-capture:${target}` };
    expect(resolveDeliveryWork(f.store, work)).toEqual({ kind: 'unresolved', reason: 'Unidentified delivery or reconciliation claim' });
    const live = f.store.claimWork(work, 'Office', 'evidence-capture', 'operations')!;
    expect(f.run(() => assessDeliveryAuthority(f.store, f.job))).toMatchObject({ authorized: false, blockers: [`${live.id}: Unidentified delivery or reconciliation claim`] });
    requestCapture(f.store, target, 'GH-9999', 'observation', 'v1');
    expect(resolveDeliveryWork(f.store, work)).toEqual({ kind: 'unrelated' });
    expect(f.run(() => assessDeliveryAuthority(f.store, f.job).authorized)).toBe(true);
    // Only the saved target, under the kind its producer claims it with.
    expect(resolveDeliveryWork(f.store, { ...work, id: `evidence-capture:${target}-other` }).kind).toBe('unresolved');
    expect(resolveDeliveryWork(f.store, { ...work, id: 'evidence-capture:' }).kind).toBe('unresolved');
    expect(resolveDeliveryWork(f.store, { ...work, kind: 'delivery' }).kind).toBe('unresolved');
});
test.each([
    ['an hours read-back', 'time-readback:publication', (s: Store) => { s.state.coordination!.time = { entries: [], publications: [{ id: 'publication' }] } as any; }],
    ['an unsent hours day', 'time-unsent:GH-9999:2026-11-10:2', (s: Store) => { s.state.coordination!.time = { entries: [{ id: 'GH-9999:2026-11-10' }] } as any; }],
    ['a Slack re-read', 'slack-reread:delivery', (s: Store) => { s.state.slackDeliveries = [{ id: 'delivery' }] as any; }],
] as const)('a scheduled reconciliation for %s whose subject is saved is unrelated to a delivery; otherwise it stays unknown', (_, id, save) => {
    const f = fixture(), work = { projectId: f.store.project.id, kind: 'reconciliation' as const, id };
    expect(resolveDeliveryWork(f.store, work)).toEqual({ kind: 'unresolved', reason: 'Unidentified delivery or reconciliation claim' });
    const live = f.store.claimWork(work, 'Office', 'scheduled', 'operations')!;
    expect(f.run(() => assessDeliveryAuthority(f.store, f.job))).toMatchObject({ authorized: false, blockers: [`${live.id}: Unidentified delivery or reconciliation claim`] });
    save(f.store);
    expect(resolveDeliveryWork(f.store, work)).toEqual({ kind: 'unrelated' });
    expect(f.run(() => assessDeliveryAuthority(f.store, f.job).authorized)).toBe(true);
    // Only the exact saved subject, under the kind its producer claims it with.
    const prefix = id.slice(0, id.indexOf(':') + 1);
    for (const other of [`${prefix}other`, `${id}-other`, `${id}:1`, `x${id}`, prefix])
        expect(resolveDeliveryWork(f.store, { ...work, id: other }).kind).toBe('unresolved');
    expect(resolveDeliveryWork(f.store, { ...work, kind: 'delivery' }).kind).toBe('unresolved');
});
test('an hours read-back names a publication, never a time entry', () => {
    const f = fixture();
    f.store.state.coordination!.time = { entries: [{ id: 'GH-9999:2026-11-10' }], publications: [] } as any;
    expect(resolveDeliveryWork(f.store, { projectId: f.store.project.id, kind: 'reconciliation', id: 'time-readback:GH-9999:2026-11-10' }).kind).toBe('unresolved');
    expect(resolveDeliveryWork(f.store, { projectId: f.store.project.id, kind: 'reconciliation', id: 'time:GH-9999:2026-11-10' }).kind).toBe('unrelated');
});
test('accounting requests are unrelated, but a non-delivery kind borrowing a real job ID is unresolved', () => {
    const f = fixture(); f.store.state.coordination!.requests = [{ id: 'accounting', action: 'reconcile-time', key: f.job.key } as any];
    expect(resolveDeliveryWork(f.store, { projectId: f.store.project.id, kind: 'reconciliation', id: 'accounting' }).kind).toBe('unrelated');
    expect(resolveDeliveryWork(f.store, { projectId: f.store.project.id, kind: 'daily-cto', id: f.job.id }).kind).toBe('unresolved');
});
test('claim loss during an await is detected by the next assessment', async () => {
    const f = fixture(); await f.run(async () => {
        expect(assessDeliveryAuthority(f.store, f.job).authorized).toBe(true);
        await Promise.resolve().then(() => f.store.finishClaim(f.claim.id, 'completed'));
        expect(assessDeliveryAuthority(f.store, f.job).authorized).toBe(false);
    });
});
test('positively bound delivery and original readback claims exclude one another in both directions', () => {
    const f = fixture(); f.store.state.workLog!.push({ id: 'original', requestId: f.job.id, ticket: f.job.key, status: 'failed' } as any);
    const request = { id: 'readback', action: 'reconcile-validation', key: f.job.key, head: 'original', status: 'working', lane: 'delivery' } as any;
    f.store.state.coordination!.requests = [request];
    const claim = f.store.claimWork({ projectId: f.store.project.id, kind: 'reconciliation', id: request.id }, 'Sam', request.action)!;
    expect(resolveDeliveryWork(f.store, claim.work).kind).toBe('job');
    expect(f.run(() => assessDeliveryAuthority(f.store, f.job).authorized)).toBe(false);
    expect(withAssignment(claim, 'delivery', () => assessDeliveryAuthority(f.store, f.job).authorized)).toBe(false);
    f.store.finishClaim(f.claim.id, 'completed');
    expect(withAssignment(claim, 'delivery', () => assessDeliveryAuthority(f.store, f.job).authorized)).toBe(false);
    expect(withAssignment(claim, 'delivery', () => assessDeliveryAuthority(f.store, f.job).blockers)).toContain('This recovery retains its existing native ownership checks');
    request.head = 'unbound'; expect(withAssignment(claim, 'delivery', () => assessDeliveryAuthority(f.store, f.job).authorized)).toBe(false);
});
