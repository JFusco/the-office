import { expect, onTestFinished, vi } from 'vitest';
import { reconcileBlockerFollowups } from '../../../server/knowledge/blocker-followups';
import { maintainLearning } from '../../../server/knowledge/learning-maintenance';
import { runRetrospective, type KnowledgeRunner } from '../../../server/knowledge/run-retrospective';
import { withAssignment } from '../../../server/workers/assignment-context';
import { readSaved, savedText } from '../../../server/store/saved-state';
import type { OfficeSnapshot } from '../../../src/shared';
import { job, knowledgeStore, maintenanceResult, maintenanceRun, result } from './knowledge-fixture';

export const kinds = ['job', 'maintenance'] as const;
export const longDetail = 'x'.repeat(500) + 'a';

/** Prepare the owner's transition after an initial observed stop. */
export function recoveryInputs(kind: typeof kinds[number], detail?: string) {
    const { store, advance, close } = knowledgeStore('brain', '2026-11-06T15:00:00Z');
    onTestFinished(() => { vi.unstubAllEnvs(); close(); });
    const now = () => store.clock.now().toISOString();
    const k = store.state.knowledge!;
    k.enabled = true;
    const item = job({ status: 'blocked', stage: 'merge', updatedAt: now() });
    const run = maintenanceRun({ status: 'blocked', stage: 'brain-maintenance', endedAt: now(), error: 'Waiting for readback' });
    if (kind === 'job') store.state.coordination!.jobs!.push(item);
    else store.state.maintenance = { runs: [run], lastDaily: '', lastWeekly: '', ledger: '' };
    reconcileBlockerFollowups(store);
    advance(1000);
    item.status = 'cancelled';
    item.updatedAt = now();
    item.detail = detail ?? 'External completion confirmed';
    const stage = 'external-delivery-readback';
    item.steps.push({ stage, result: result(stage, { receipts: [{
        id: 'external-delivery:' + item.id, action: stage, target: 'https://github.com/' + store.project.repository + '/issues/12',
        verified: true, uncertain: false, detail: 'Verified externally',
    }] }) });
    run.error = detail ?? 'Readback still blocked';
    for (let n = 0; n < 4; n++) run.steps.push({
        stage: n ? 'maintenance-readback' : run.stage, role: 'pm', at: n ? now() : run.endedAt,
        result: maintenanceResult({ outcome: 'blocked', blocker: run.error }),
    });
    const runner = vi.fn(async () => ({ summary: 'Reviewed direct evidence', lessons: [],
        unblock: { known: 'Blocked', decision: 'Wait', next: 'Read again' } }));
    return { store, k, now, advance, runner, fake: runner as KnowledgeRunner, item, run };
}

/** Recreate both historical producer records and reload the saved queue from isolated SQLite. */
export async function recoveryFixture(kind: typeof kinds[number], detail?: string) {
    vi.stubEnv('OFFICE_LEGACY_REVIEWS', 'job,maintenance');
    const { store, k, now, advance, runner, fake, item, run } = recoveryInputs(kind, detail);
    maintainLearning(store);
    const [direct] = k.pending;
    advance(1000);
    reconcileBlockerFollowups(store);
    const recovery = k.pending.find(row => row.trigger === 'learning')!;
    expect(recovery).toMatchObject({ attempts: 0, subject: kind, opportunities: [{ stage: 'recovery' }] });
    expect(recovery.review).toBeUndefined();
    advance(1000);
    const claim = store.claimWork({ kind: 'retrospective', id: direct.id, projectId: store.project.id }, 'fixture', 'retrospective', 'knowledge')!;
    await withAssignment(claim, 'knowledge', () => runRetrospective(store, fake, direct.id));
    store.finishClaim(claim.id, 'completed');
    (store.state.workLog ??= []).push({ id: crypto.randomUUID(), claimId: claim.id, role: 'knowledge', stage: 'retrospective',
        requestId: direct.id, task: 'Review', ticket: direct.key, sessionId: '', provider: 'codex', model: '', effort: '',
        status: 'completed', startedAt: claim.claimedAt, lastHeartbeatAt: now(), endedAt: now(), elapsedMs: 0,
        queuedMs: 0, inputTokens: null, outputTokens: null, durationUncertain: false, reportedAt: '' });
    expect(runner).toHaveBeenCalledTimes(1);
    expect(k.retrospectives).toMatchObject([{ id: direct.id, trigger: kind === 'job' ? 'retired' : 'blocked' }]);
    expect(k.pending).toEqual([recovery]);
    k.learningAttempts = { '2026-11-06': 8 };
    vi.unstubAllEnvs();
    runner.mockClear();
    store.save();
    const restored = JSON.parse(savedText(readSaved(store.db))!) as OfficeSnapshot;
    store.state.knowledge = restored.knowledge!;
    store.state.workLog = restored.workLog;
    store.state.coordination = restored.coordination!;
    store.state.maintenance = restored.maintenance;
    return { store, advance, item: kind === 'job' ? store.state.coordination.jobs!.find(row => row.id === item.id)! : item,
        run: kind === 'maintenance' ? store.state.maintenance!.runs.find(row => row.id === run.id)! : run,
        direct, runner, fake, k: store.state.knowledge,
        recovery: store.state.knowledge.pending[0] };
}
