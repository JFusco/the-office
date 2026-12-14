import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { vi } from 'vitest';
import { sha } from '../../../../server/store/readback-evidence';
import { currentAssignment } from '../../../../server/workers/assignment-context';
import type { StageResult, WorkTime } from '../../../../src/shared';
import { claimedDelivery } from '../../../fixtures/delivery-claim';
import { BASE, fakeGitHub } from './fake-github';

export function planningFixture(initialWorker?: (worker: WorkTime) => void) {
    const f = fakeGitHub(5, { onDisk: true });
    const job = f.candidate({ stage: 'implement', head: '', approach: undefined, admittedAssignees: ['JFusco'] });
    mkdirSync(resolve(job.worktree, '.git'));
    f.state.local.head = BASE;
    const proposal: StageResult = { outcome: 'reroute', summary: 'Restore the scanner. Validate the package. Exercise the resulting report.',
        commit: BASE, worktree: job.worktree, branch: job.branch, prId: 0, receipts: [], paidRuns: 0, previewUrl: '', qaRunDir: '', blocker: '',
        findings: [{ id: 'note', status: 'open', advisory: true, summary: 'Check report format', actual: 'Variable', expected: 'Stable', attempts: 0 }],
        evidence: [], approach: { plan: 'reviewed', review: 'full', validation: 'browser', checks: ['pnpm test'], reason: 'Broad compatibility risk' } };
    const verdict: StageResult = { ...proposal, outcome: 'passed', summary: 'Report compatibility and package checks covered.', findings: [], approach: null,
        evidence: [{ id: 'review', kind: 'review', path: job.worktree, commit: BASE, summary: 'Compared each step to source', environment: 'fixture', url: '', observedAt: '' }] };
    const ownership = { fresh: true, complete: true, project: f.store.project.id, key: job.key, ownership: { status: 'clear', matches: [] as { id: string }[] } };
    let current = job, delivery = f.delivery;
    const run = vi.fn(async (role: 'developer' | 'lead', _task: string, _schema: unknown, options: { stage: string; readOnly: boolean }) => {
        const store = delivery.store, at = store.clock.now().toISOString(), claim = currentAssignment()!.claim;
        const id = 'worker-' + (store.state.workLog?.length ?? 0);
        const worker: WorkTime = { id, claimId: claim.id, role, task: 'test', ticket: current.key, lane: 'delivery', stage: options.stage,
            requestId: current.id, provider: 'claude', model: 'fixture', effort: 'high', sessionId: id, status: 'completed',
            executionStatus: 'completed', startedAt: at, lastHeartbeatAt: at, endedAt: at, elapsedMs: 1, queuedMs: 0,
            inputTokens: 0, outputTokens: 0, reportedAt: at, durationUncertain: false };
        if (role === 'developer' && current.steps.length === 0) initialWorker?.(worker);
        const result = structuredClone(role === 'developer' ? proposal : verdict);
        worker.status = result.outcome === 'failed' ? 'failed' : result.outcome === 'blocked' ? 'blocked' : 'completed';
        const dir = resolve(store.dataRoot, 'sessions', id);
        mkdirSync(dir, { recursive: true });
        const saved = JSON.stringify({ session: id, provider: worker.provider, result });
        writeFileSync(resolve(dir, 'result.json'), saved);
        writeFileSync(resolve(dir, 'assignment.json'), JSON.stringify({ id, role, lane: worker.lane, stage: worker.stage,
            claimId: claim.id, work: claim.work, scope: { worktree: current.worktree } }));
        writeFileSync(resolve(dir, 'execution-completion.json'), JSON.stringify({ workerId: id, session: id, provider: worker.provider, resultSha256: sha(saved) }));
        (store.state.workLog ??= []).push(worker);
        return result;
    });
    const refresh = vi.fn(async () => {});
    async function step() {
        delivery.sessionBridge = { refresh, forProject: () => ownership } as unknown as typeof delivery.sessionBridge;
        delivery.engine.agents.run = run as unknown as typeof delivery.engine.agents.run;
        await claimedDelivery(delivery.store, current, () => delivery.step(current));
    }
    function reopen() {
        delivery = f.reopen().delivery;
        current = delivery.jobs.find(j => j.id === job.id)!;
    }
    return { state: f.state, proposal, verdict, ownership, refresh, run, step, reopen, get delivery() { return delivery; }, get jobs() { return delivery.jobs; }, get job() { return current; } };
}
