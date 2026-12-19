import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import { workKey, type TicketJob } from '../../../src/shared';
import { coordination } from '../../../server/scheduling/coordination';
import { enqueueRequest } from '../../../server/scheduling/requests';
import { digest } from '../../../server/store/readback-evidence';
import { assertSupervisedWriter } from '../../../server/scheduling/saved-writer';
import { writerStore } from './writer-store';
import { refusedConflict } from '../../../server/scheduling/refused-conflict';

function refused() {
    const store = writerStore();
    const state = store.state.coordination = coordination();
    const at = store.clock.now().toISOString();
    const result = { outcome: 'passed', commit: 'c'.repeat(40), branch: 'candidate', worktree: store.dataRoot,
        prId: 42, findings: [], evidence: [], receipts: [] };
    const job = { id: 'original', key: 'GH-11', stage: 'update-base', repairReason: 'conflicts', status: 'blocked',
        head: 'a'.repeat(40), pr: result.prId, branch: result.branch, worktree: result.worktree, detail: 'Stopped',
        stop: { kind: 'uncertain-effect', at }, steps: [{ stage: 'update-base', result }] } as unknown as TicketJob;
    state.jobs = [job];
    const work = { projectId: store.project.id, kind: 'delivery' as const, id: job.id };
    const writer = store.claimWork(work, 'developer', job.stage)!;
    store.finishClaim(writer.id, 'completed');
    store.state.workLog = [{ id: 'worker', sessionId: 'worker', requestId: job.id, claimId: writer.id, ticket: job.key,
        stage: 'github-update-base', role: 'developer', status: 'completed', executionStatus: 'completed', provider: 'claude', endedAt: at } as never];
    const dir = resolve(store.dataRoot, 'sessions', 'worker');
    mkdirSync(dir, { recursive: true });
    writeFileSync(resolve(dir, 'result.json'), JSON.stringify(result));
    writeFileSync(resolve(dir, 'execution-completion.json'), JSON.stringify({
        workerId: 'worker', session: 'worker', provider: 'claude', resultSha256: digest(result) }));
    const prior = enqueueRequest(store, 'reconcile-base-update', job.key, 'worker');
    const claim = store.claimWork({ ...work, kind: 'reconciliation', id: prior.id }, 'scheduler', prior.action)!;
    prior.status = 'blocked';
    prior.detail = 'Error: The open PR or its target changed during read-back';
    prior.stop = { kind: 'unclassified', at: store.clock.now().toISOString() };
    store.finishClaim(claim.id, 'completed');
    const proof = () => refusedConflict(store, job, prior);
    return { store, job, claim, prior, proof, work };
}

test('an earlier refusal must match the saved writer binding through dispatch', () => {
    const { store, job, prior, proof } = refused();
    const refusedConflictSha256 = proof();
    expect(refusedConflictSha256).toMatch(/^[a-f0-9]{64}$/);
    const request = enqueueRequest(store, 'reconcile-base-update', job.key, 'worker');
    request.supervisedWriter = { job: job.id, stage: 'update-base', worker: 'worker', recovery: 'stale-base', refusedConflictSha256 };
    expect(() => assertSupervisedWriter(store, request)).not.toThrow();
    job.head = 'b'.repeat(40);
    expect(() => assertSupervisedWriter(store, request)).toThrow('changed');
    job.head = 'a'.repeat(40);
    prior.stop!.at = 'invalid';
    expect(() => assertSupervisedWriter(store, request)).toThrow('changed');
});

test.each(['missing claim','wrong admission','wrong refusal','prior supervision','request effect','uncertain delivery'] as const)(
    'withholds a revisit for %s', reason => {
        const { proof, prior, store, claim, work } = refused();
        expect(proof()).toBeTruthy();
        if (reason === 'missing claim') store.db.prepare('DELETE FROM work_claims WHERE id=?').run(claim.id);
        if (reason === 'wrong admission') store.db.prepare("UPDATE admissions SET kind='effect' WHERE ref=?").run(prior.id);
        if (reason === 'wrong refusal') prior.detail = 'Error: The published head or current target changed during recovery';
        if (reason === 'prior supervision') prior.supervisedWriter = { job: 'original', stage: 'update-base', worker: 'worker', recovery: 'stale-base' };
        if (reason === 'request effect' || reason === 'uncertain delivery') store.db.prepare('INSERT INTO effects VALUES(?,?,?,?)')
            .run('write', workKey(reason === 'request effect' ? claim.work : work), reason === 'request effect' ? 'verified' : 'uncertain', '{}');
        expect(proof()).toBeUndefined();
    });
