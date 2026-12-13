import { z } from 'zod';
import type { OfficeSnapshot } from '../../src/shared';
import type { SourceRecheck } from '../../src/contracts/source-recheck';
import { accessibilitySources } from '../office/daily-checkpoint-route';
import { digest } from '../store/readback-evidence';
import { origin, sha256 } from './source-observation';

const receipt = z.strictObject({
    packetId: z.uuid(), sha256, latest: origin, issueCount: z.number().int().positive(),
    checkedAt: z.iso.datetime(), proof: sha256,
    gaps: z.array(z.strictObject({ issue: z.number().int().positive(), key: sha256, priorRun: z.string().min(1), priorSha256: sha256 })),
});

/** Both sides of exactly one failed, pre-worker scan. No narrated error selects the route. */
export function sourceStop(state: OfficeSnapshot, id: string) {
    if (!state.project || !accessibilitySources(state.project) || !id) return;
    const runs = state.maintenance?.runs ?? [], points = state.coordination?.checkpoints ?? [];
    const matches = runs.filter(run => run.id === id);
    const [run] = matches;
    if (matches.length !== 1 || run.status !== 'blocked' || run.stage !== 'source-scan-failed' ||
        !run.checkpointId || !run.error || !Number.isFinite(Date.parse(run.endedAt)) || run.weekly ||
        run.steps?.length !== 0 || run.sourceComparison || run.retirement || run.issueHandoff ||
        run.readbackRetry || run.blockerFollowup || run.reconciliation) return;
    const linked = points.filter(point => point.id === run.checkpointId || point.runId === run.id);
    const [point] = linked;
    if (linked.length !== 1 || point.runId !== run.id || point.id !== run.checkpointId ||
        runs.some(other => other !== run && other.checkpointId === point.id) ||
        point.status !== 'blocked' || point.detail !== run.error || !Number.isFinite(Date.parse(point.endedAt)) ||
        point.repairResume || point.continuationId || point.reconciliation || point.retryAt) return;
    const ids = [run.id, point.id];
    if (state.workLog?.some(work => ids.includes(work.requestId ?? '')) ||
        state.coordination?.requests?.some(row => ids.includes(row.key) && ['queued', 'working'].includes(row.status))) return;
    const { sourceRecheck: _, ...original } = run;
    return { run, point, key: digest([state.project.repository, state.project.target, original, point]) };
}

export const recheckProof = (key: string, record: Omit<SourceRecheck, 'proof'>) => digest([
    key, record.packetId, record.sha256, record.latest.run, record.latest.attempt,
    record.latest.revision, record.issueCount, record.checkedAt, record.gaps,
]);

/** Scheduler and outbox check the committed receipt without reading large source files on every tick. */
export function sourceRechecked(state: OfficeSnapshot, runId: string): string | undefined {
    const saved = state.maintenance?.runs.find(row => row.id === runId)?.sourceRecheck;
    if (!saved || !receipt.safeParse(saved).success) return;
    const stop = sourceStop(state, runId);
    if (stop && recheckProof(stop.key, saved) === saved.proof)
        return 'Source comparison read back. Source review remains outstanding and original failures are preserved.';
}
