import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { workKey, type MaintenanceRun } from '../../src/shared';
import type { FailedNativeProof } from '../../src/contracts/history-retirement';
import { harperRequests, openHandoff } from '../knowledge/handoff-admission';
import { coveredMaintenanceStop } from '../knowledge/maintenance-triggers';
import { retrospectiveClaims, sameSubject } from '../knowledge/review-queue';
import { nativeRecoveryAuthority } from '../maintenance/recover-native';
import { dailyCheckpointRoute } from '../office/daily-checkpoint-route';
import { holdReason } from '../office/project-holds';
import { projectById } from '../office/projects';
import { unsettledEffects } from './unsettled-effects';
import { digest as recordDigest } from '../store/readback-evidence';
import type { Store } from '../store/store';
import { processGroupAlive, type command } from '../workers/process';
import type { SessionBridge } from '../workers/session-bridge';
import { failedNativeFiles } from './failed-native-files';
import { verifyFailedCatalog, type FailedCatalog } from './failed-native-provider';

const historicalHold = z.looseObject({
    owner: z.literal('Overlord'), route: z.literal('native'), state: z.literal('held'), nextAt: z.null(),
    key: z.string(), id: z.string(), projectId: z.string(), claim: z.string(), rows: z.array(z.unknown()),
    evidence: z.string().regex(/^[0-9a-f]{64}$/),
});

/** Read only pre-retirement holds. Keep the complete row in the approval digest. */
function priorCase(store: Store, key: string) {
    if (!store.db.prepare("SELECT 1 FROM sqlite_schema WHERE type='table' AND name='overlord_recoveries'").get()) return;
    const row = store.db.prepare('SELECT body FROM overlord_recoveries WHERE case_key=? ORDER BY sequence DESC LIMIT 1').get(key);
    if (!row) return;
    const saved = JSON.parse(String(row.body));
    if (historicalHold.safeParse(saved).success) return saved as z.infer<typeof historicalHold>;
}

function requireArchive(value: unknown): asserts value {
    if (!value) throw Error('The failed native attempt has changed or lacks independent evidence');
}

type SessionOwnership = Pick<ReturnType<SessionBridge['forProject']>, 'fresh' | 'complete' | 'ownership'>;
export type FailedNativeOwnership = (ticket: string) => SessionOwnership | undefined;

/** Recognize the complete saved catalog receipt inventory, including the failed local install.
 * Uncertain command outputs and the detached graph task stay in history. */
function inventory(run: MaintenanceRun, catalog: FailedCatalog, repository: string) {
    const { issue, card, branch, comments } = catalog;
    const expected = new Map([
        ['native-claim', run.nativeRunId], ['native-failed', run.nativeRunId],
        ['issue-' + issue, 'https://github.com/' + repository + '/issues/' + issue], ['checkout-' + issue, branch],
        ['project-add-' + issue, card], ['project-status-' + issue, card],
        ['comment-start', comments[0]?.url], ['comment-blocker', comments[1]?.url],
        ['frozen-install', 'pnpm install --frozen-lockfile'],
    ]);
    const [original, ...reads] = run.steps;
    requireArchive(original?.stage === run.stage && original.result.receipts.length === expected.size &&
        reads.length === run.readbackRetry?.attempts && reads.every(s => s.stage === 'maintenance-readback' && !s.result.receipts.length) &&
        run.steps.every(s => s.result.outcome === 'blocked' && !s.result.candidates.length));
    for (const r of original.result.receipts) {
        requireArchive(expected.get(r.id) === r.target && expected.delete(r.id) && r.uncertain === false &&
            r.verified === (r.id !== 'frozen-install'));
    }
}

function completedClaim(store: Store, id: string, key: string, stage: string) {
    const row = store.db.prepare("SELECT body FROM work_claims WHERE id=? AND work_key=? AND status='completed'").get(id, key);
    const claim = row && JSON.parse(String(row.body));
    requireArchive(claim?.id === id && claim.stage === stage && claim.status === 'completed' && claim.endedAt);
    return claim;
}

/** Both admission and execution require one reciprocal stopped pair and the original completed claims. */
export function failedNativeScope(store: Store, key: string, alive = processGroupAlive) {
    const { project, state } = store;
    const held = priorCase(store, key);
    requireArchive(dailyCheckpointRoute(project) === 'brain' && project.repository === projectById(project.id).repository &&
        held && held.key === key && held.projectId === project.id && !held.withdrawn && !held.proof);
    const run = state.maintenance?.runs.find(r => r.id === held.id);
    const point = state.coordination?.checkpoints.find(p => p.id === run?.checkpointId);
    requireArchive(run?.nativeRunId && run.stage === 'brain-maintenance' && run.status === 'blocked' &&
        run.readbackRetry?.exhausted && run.readbackRetry.attempts === 3 && !run.nativeCompletion && !run.reconciliation &&
        !run.issueHandoff && !run.weekly && point?.id && point.runId === run.id && !!point.endedAt &&
        ['blocked', 'interrupted'].includes(point.status) && key === recordDigest([project.id, 'maintenance', run.id, run.endedAt]) &&
        isDeepStrictEqual(held.rows, [{ projectId: project.id, kind: 'checkpoint', id: point.id },
            { projectId: project.id, kind: 'maintenance', id: run.id }]) &&
        !state.maintenance!.runs.some(r => r.status === 'queued' || r.status === 'working' || r !== run && r.nativeRunId === run.nativeRunId));
    const followup = state.knowledge?.followups?.find(item => item.id === 'maintenance:' + run.id);
    if (followup) {
        const { messages, workLog = [] } = state;
        requireArchive(!openHandoff(followup, { projectId: project.id, messages, workLog, claims: store.activeClaims() }) &&
            !harperRequests(followup, messages).some(message => message.status === 'queued'));
    }
    requireArchive(!state.knowledge?.pending.some(batch => sameSubject(batch, { kind: 'maintenance', id: run.id })) &&
        !coveredMaintenanceStop([...retrospectiveClaims(store)], run.id, run.steps.length));
    const prefix = project.id + ':';
    const recovery = completedClaim(store, held.claim, prefix + 'reconciliation:overlord-recovery', 'overlord-recovery');
    requireArchive(recovery.owner === 'Overlord');
    const work = (state.workLog || []).filter(w => w.requestId === run.id);
    const authors = work.filter(w => w.stage === run.stage);
    const [worker] = authors;
    requireArchive(authors.length === 1 && worker.sessionId && work.length === run.steps.length &&
        new Set(work.map(w => w.claimId)).size === work.length);
    const claims = work.map(w => {
        requireArchive(w.endedAt && w.claimId && w.processId && Number.isSafeInteger(w.processId) && w.processId > 0 &&
            !alive(w.processId) && ['completed', 'blocked', 'interrupted', 'failed'].includes(w.status) &&
            (w === worker || w.stage === 'maintenance-readback'));
        return completedClaim(store, w.claimId, prefix + (w === worker ? 'maintenance:' : 'reconciliation:recovery:') + run.id, w.stage);
    });
    const authority = nativeRecoveryAuthority(store, run, point, worker);
    requireArchive(authority);
    const { catalog, proof } = failedNativeFiles(project.repo, run, point, worker);
    const ticket = 'GH-' + catalog.issue;
    requireArchive(!holdReason(project, ticket) &&
        !state.coordination?.jobs?.some(job => !['completed', 'cancelled'].includes(job.status) &&
            (job.key === ticket || job.branch === catalog.branch || job.worktree === catalog.worktree)) &&
        !state.coordination?.requests?.some(request => request.key === ticket && ['queued', 'working'].includes(request.status)));
    const effects = unsettledEffects(store);
    requireArchive(!effects.workKeys.has(workKey({ projectId: project.id, kind: 'issue', id: String(catalog.issue) })) &&
        !effects.attempts.has(run.nativeRunId));
    inventory(run, catalog, project.repository);
    return { id: run.id, sha256: recordDigest(run), caseKey: key, evidence: held.evidence, catalog, ticket,
        local: recordDigest([held, recovery, authority, claims, proof, catalog]) };
}

/** No provider facts are accepted from a client. Compare both sides of the asynchronous read. */
export async function checkFailedNative(store: Store, key: string, ownership: FailedNativeOwnership | undefined,
    execute?: typeof command, alive = processGroupAlive) {
    const before = failedNativeScope(store, key, alive);
    const requireClearOwnership = () => {
        const status = ownership?.(before.ticket);
        requireArchive(status?.fresh && status.complete && status.ownership.status === 'clear');
    };
    requireClearOwnership();
    const provider = await verifyFailedCatalog(store, before.catalog, execute);
    requireArchive(isDeepStrictEqual(before, failedNativeScope(store, key, alive)));
    requireClearOwnership();
    const failedNative: FailedNativeProof = { caseKey: key, evidence: before.evidence, proof: recordDigest([before.local, provider]) };
    return { kind: 'maintenance' as const, id: before.id, sha256: before.sha256, failedNative };
}
