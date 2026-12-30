import { appendFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes } from '../../delivery/support/fake-github';
import { approvedRefusalResolution, APPROVED_REFUSAL } from '../../../../server/it/investigations/approved-refusal-resolution';
import { syncInvestigations } from '../../../../server/it/investigations/ledger';
import { reconcileBlockerFollowups } from '../../../../server/knowledge/blocker-followups';
import { approvedRefusal } from './approved-refusal';

afterEach(() => { vi.unstubAllEnvs(); vi.restoreAllMocks(); cleanupFakes(); });

test('the IT ledger confirms an approved refusal once, preserving the failure, and reopens on changed native evidence', async () => {
    const { f, job, entry, work, file } = await approvedRefusal();
    const before = structuredClone({ job, work });
    syncInvestigations(f.store);
    expect(entry).toMatchObject({ status: 'resolved', resolution: { kind: 'confirmed', sourceId: work.id,
        receipt: expect.stringContaining(APPROVED_REFUSAL) } });
    const once = structuredClone(entry);
    syncInvestigations(f.store);
    expect(entry).toEqual(once);
    appendFileSync(file, '\n{"type":"cost-state"}');
    syncInvestigations(f.store);
    expect(entry.status).toBe('blocked');
    expect(entry.resolution).toBeUndefined();
    expect({ job, work }).toEqual(before);
    expect(f.state.mutations).toEqual([]);
});

test.each(['completed', 'cancelled'] as const)('a %s delivery with lost refusal evidence becomes history without claiming confirmation', async status => {
    const { f, entry, job, file } = await approvedRefusal();
    syncInvestigations(f.store);
    const receipt = entry.resolution!.receipt;
    appendFileSync(file, '\n{"type":"cost-state"}');
    job.status = status;
    syncInvestigations(f.store);
    expect(entry).toMatchObject({ status: 'resolved', resolution: {
        kind: 'superseded', sourceId: job.id, receipt: 'job:' + job.id + ':' + status } });
    const history = structuredClone(entry);
    syncInvestigations(f.store);
    expect(entry).toEqual(history);
    expect(f.store.state.it!.approvedRefusalReceipts?.[entry.id]).toBe(receipt);
});

test.each(['Harper', 'ledger'])('approval creates no recovery lesson when %s sees it first', async first => {
    const { f, entry, job } = await approvedRefusal();
    const { store } = f, knowledge = store.state.knowledge!;
    const restart = job.writerRestarts!.pop()!;
    reconcileBlockerFollowups(store);
    job.writerRestarts!.push(restart);
    const id = entry.id;
    knowledge.pending.push({ id: 'learning:queued', jobId: id, key: '', source: { kind: 'investigation', id },
        subject: 'investigation', trigger: 'learning', createdAt: '2026-11-23T09:06:00Z', attempts: 0,
        nextAt: '', lastError: '', eventIds: [], opportunities: [] } as any);
    const before = (knowledge.learningConsumed ?? []).filter(key => key.includes(id));
    if (first === 'ledger') syncInvestigations(store);
    reconcileBlockerFollowups(store);
    expect(knowledge.followups!.find(item => item.id === 'investigation:' + id)?.disposition).toBe('confirmed');
    expect(knowledge.pending.filter(item => item.source?.id === id)).toEqual([]);
    expect((knowledge.learningConsumed ?? []).filter(key => key.includes(id))).toEqual(before);
});

test.each(['new confirmation', 'earlier saved confirmation'])('changed approval cannot replace a %s', async history => {
    const { f, job, entry, now } = await approvedRefusal();
    syncInvestigations(f.store);
    const receipt = entry.resolution!.receipt, decision = job.writerRestarts![0].quotaDecision!;
    const proof = decision.proof;
    if (history === 'earlier saved confirmation') delete f.store.state.it!.approvedRefusalReceipts;

    decision.proof = '8'.repeat(64);
    syncInvestigations(f.store);
    expect(entry.status).toBe('blocked');
    expect(entry.resolution).toBeUndefined();
    f.store.save();

    const { store, delivery } = f.reopen();
    vi.spyOn(store.clock, 'now').mockReturnValue(now);
    const reopened = store.state.it!.investigations!.find(row => row.id === entry.id)!;
    syncInvestigations(store);
    expect(reopened.status).toBe('blocked');
    expect(reopened.resolution).toBeUndefined();
    expect(store.state.it!.approvedRefusalReceipts?.[entry.id]).toBe(receipt);

    delivery.jobs[0].writerRestarts![0].quotaDecision!.proof = proof;
    syncInvestigations(store);
    expect(reopened).toMatchObject({ status: 'resolved', resolution: { receipt } });
    const restored = structuredClone(reopened);
    syncInvestigations(store);
    expect(reopened).toEqual(restored);
});

test.each(['job', 'ticket', 'worker', 'session', 'claim', 'approval', 'process', 'result', 'tools', 'working', 'owner'])(
    'a different or incomplete %s cannot resolve the source', async fault => {
        const { f, job, work, dir, entry, file } = await approvedRefusal();
        if (fault === 'job') entry.source.requestId = 'different';
        if (fault === 'ticket') entry.source.ticket = 'GH-88';
        if (fault === 'worker') entry.source.id = crypto.randomUUID();
        if (fault === 'session') work.sessionId = crypto.randomUUID();
        if (fault === 'claim') job.writerRestarts![0].quotaDecision!.claim = crypto.randomUUID();
        if (fault === 'approval') delete job.writerRestarts![0].quotaDecision;
        if (fault === 'process') work.processId = 0;
        if (fault === 'result') writeFileSync(resolve(dir, 'result.json'), '{}');
        if (fault === 'tools') appendFileSync(file, '\n{"type":"tool_use"}');
        if (fault === 'owner') f.store.claimWork({ projectId: f.store.project.id, kind: 'delivery', id: job.id }, 'other', job.stage);
        if (fault === 'working') entry.status = 'working';
        expect(approvedRefusalResolution(f.store, entry)).toBeUndefined();
    });
