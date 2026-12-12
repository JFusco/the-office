import { expect, test, vi } from 'vitest';
import { scheduledInvestigations } from '../../../../server/it/investigations/scheduled';
import { syncInvestigations } from '../../../../server/it/investigations/ledger';
import { investigationFixture } from './fixture';
import { assertWorkerLane } from '../../../../server/workers/worker-lanes';
import { WorkerRuntime } from '../../../../server/workers/worker-runtime';
import type { InvestigationRunner } from '../../../../server/it/investigations/run';

test('pure scheduler projection rechecks termination at claim and retains exhausted ownership', () => {
    const f = investigationFixture(); try {
        syncInvestigations(f.store); let live = false; const run = vi.fn();
        const before = structuredClone(f.store.state.it), [item] = scheduledInvestigations(f.store, run, f.store.clock.now(), () => live);
        expect(f.store.state.it).toEqual(before); expect(item.eligibility.state).toBe('runnable'); expect(item.claimEligible!()).toBe(true);
        live = true; expect(item.claimEligible!()).toBe(false);
        const entry = f.store.state.it!.investigations![0]; entry.status = 'working'; entry.attempts = 3; entry.nextAt = f.store.clock.now().toISOString();
        expect(scheduledInvestigations(f.store, run, f.store.clock.now(), () => false)[0].eligibility).toMatchObject({ state: 'blocked', owner: 'Morgan' });
        expect(() => assertWorkerLane('it', 'it-investigation', true, { lane: 'it', claim: { work: item.work, lane: 'it' } as any })).not.toThrow();
        expect(() => assertWorkerLane('it', 'it-investigation', false)).toThrow();
    } finally { f.close(); }
});
test('an interrupted read waits for its deadline and stopped diagnosis group before a bounded retry', () => {
    const f = investigationFixture(); try {
        syncInvestigations(f.store); const entry = f.store.state.it!.investigations![0]; entry.attempts = 1; entry.status = 'working'; entry.nextAt = new Date(f.store.clock.now().getTime() + 1000).toISOString();
        expect(scheduledInvestigations(f.store, vi.fn(), f.store.clock.now(), () => false)[0].eligibility.state).toBe('waiting');
        f.advance(1001); f.store.state.workLog!.push({ ...f.worker, id: 'diagnosis', requestId: entry.id, stage: 'it-investigation', status: 'interrupted', processId: 123 });
        expect(scheduledInvestigations(f.store, vi.fn(), f.store.clock.now(), pid => pid === 123)[0].eligibility.state).toBe('waiting');
        expect(scheduledInvestigations(f.store, vi.fn(), f.store.clock.now(), () => false)[0].eligibility.state).toBe('runnable');
    } finally { f.close(); }
});

test('an oversized investigation can dispatch its corrected second attempt after backoff', async () => {
    const f = investigationFixture();
    try {
        syncInvestigations(f.store);
        const entry = f.store.state.it!.investigations![0];
        const report = { summary: 'Source delivery remains uncertain', cause: 'unknown',
            evidence: [{ ref: 'delivery:delivery', observation: 'No confirmed receipt' }],
            recommendation: 'Read back the original delivery', blocker: '' };
        const execute = vi.fn(async () =>
            JSON.stringify({ type: 'item.completed', item: { type: 'agent_message', text: JSON.stringify(report) } }));
        const runtime = new WorkerRuntime(f.store, execute), dead = () => false;
        let padding = 'X'.repeat(1_049_424);
        const run: InvestigationRunner = (prompt, schema, options) => runtime.run('it', prompt + padding, schema, options);
        const scheduled = () => scheduledInvestigations(f.store, run, f.store.clock.now(), dead)[0];

        await scheduled().execute();
        expect(execute).not.toHaveBeenCalled();
        expect(entry).toMatchObject({ status: 'queued', attempts: 1, nextAt: '2026-11-08T03:00:30.000Z' });
        const stopped = f.store.state.workLog!.at(-1)!;
        const contract = f.store.state.workerContracts![0];
        expect(contract).toMatchObject({ category: 'input-limit', dispatched: false });
        expect(stopped).toMatchObject({ requestId: entry.id, status: 'failed',
            failure: { contractId: contract.id, dispatched: false } });
        expect(stopped.processId).toBeUndefined();

        padding = '';
        f.advance(29_999);
        expect(scheduled().eligibility.state).toBe('waiting');
        await scheduled().execute();
        expect(execute).not.toHaveBeenCalled();
        f.advance(1);
        const failure = stopped.failure;
        for (const change of [{ status: 'running' }, { failure: { ...failure!, contractId: undefined } }]) {
            Object.assign(stopped, change);
            expect(scheduled().eligibility.state).toBe('waiting');
            await scheduled().execute();
            expect(execute).not.toHaveBeenCalled();
            Object.assign(stopped, { status: 'failed', failure });
        }
        const claim = f.store.claimWork({ projectId: 'brain', kind: 'notice', id: f.worker.requestId }, 'owner', 'send')!;
        expect(scheduled().claimEligible!()).toBe(false);
        await scheduled().execute();
        expect(execute).not.toHaveBeenCalled();
        f.store.finishClaim(claim.id, 'completed');

        const due = scheduled();
        expect(due.eligibility.state).toBe('runnable');
        expect(due.claimEligible!()).toBe(true);
        await due.execute();
        expect(execute).toHaveBeenCalledOnce();
        expect(entry).toMatchObject({ attempts: 2, status: 'diagnosed', report });
        expect(f.delivery.status).toBe('uncertain');
    } finally { f.close(); }
});
