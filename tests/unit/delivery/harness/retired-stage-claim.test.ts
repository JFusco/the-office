import { afterEach, expect, test } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { Store } from '../../../../server/store/store';
import { projectById } from '../../../../server/office/projects';
import { retiredStageClaim } from '../../../../server/delivery/harness/retired-stage-claim';
import { workKey, type TicketJob, type WorkClaim } from '../../../../src/shared';

const roots: string[] = [], stores: Store[] = [];
afterEach(() => { stores.splice(0).forEach(s => s.close()); roots.splice(0).forEach(r => rmSync(r, { recursive: true, force: true })); });

function fixture() {
    const root = mkdtempSync(resolve(tmpdir(), 'office-retired-claim-'));
    roots.push(root);
    const store = new Store(':memory:', projectById('brain'), root);
    stores.push(store);
    const job = { id: 'job-1' } as TicketJob;
    const put = (claim: WorkClaim) => store.db.prepare('INSERT INTO work_claims(id,work_key,status,body) VALUES(?,?,?,?)')
        .run(claim.id, workKey(claim.work), claim.status, JSON.stringify(claim));
    const claim = (patch: Partial<WorkClaim> = {}): WorkClaim => ({ id: 'claim-1', work: { projectId: store.project.id, kind: 'delivery', id: job.id },
        owner: 'fixture', stage: 'review', status: 'completed', lane: 'delivery', claimedAt: '2026-01-01T00:00:00Z', endedAt: '2026-01-01T00:01:00Z', ...patch });
    return { store, job, put, claim };
}

test('returns the finished claim for the job and stage', () => {
    const f = fixture();
    f.put(f.claim());
    f.put(f.claim({ id: 'claim-2', status: 'interrupted' }));
    expect(retiredStageClaim(f.store, f.job, 'review', 'claim-1')).toEqual(f.claim());
    expect(retiredStageClaim(f.store, f.job, 'review', 'claim-2').status).toBe('interrupted');
});

test('a missing, unnamed or still running claim is refused', () => {
    const f = fixture();
    f.put(f.claim({ status: 'running', endedAt: '' }));
    for (const id of ['claim-1', 'absent', undefined])
        expect(() => retiredStageClaim(f.store, f.job, 'review', id)).toThrow('A retired original delivery claim is required for review');
});

test('a claim for another stage, job or lane is refused', () => {
    const f = fixture();
    f.put(f.claim());
    f.put(f.claim({ id: 'other-job', work: { projectId: f.store.project.id, kind: 'delivery', id: 'job-2' } }));
    f.put(f.claim({ id: 'other-lane', lane: 'operations' }));
    expect(() => retiredStageClaim(f.store, f.job, 'implement', 'claim-1')).toThrow('required for implement');
    expect(() => retiredStageClaim(f.store, f.job, 'review', 'other-job')).toThrow('required for review');
    expect(() => retiredStageClaim(f.store, f.job, 'review', 'other-lane')).toThrow('required for review');
});
