import { randomUUID } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { workKey } from '../../src/shared';
import { accessibilitySources } from '../office/daily-checkpoint-route';
import { digest, ownedPath } from '../store/readback-evidence';
import type { Store } from '../store/store';
import { command } from '../workers/process';
import { SourceComparisonLimit } from './source-comparison-packet';
import { canonical } from './source-observation';
import { recheckProof, sourceStop } from './source-recheck';
import { buildSourcePacket } from './source-review-evidence';
import { openSourceIssues, verifiedCoverage } from './source-recheck-coverage';
import { SourceScanArchive } from './source-scan-archive';

type Result = { state: 'verified' | 'held' | 'waiting'; reason: string; proof?: string };
const changed: Result = { state: 'held', reason: 'The exact pre-worker source scan and checkpoint are no longer eligible for a comparison.' };
const waiting: Result = { state: 'waiting', reason: 'The source read, ownership or maintenance slot changed. Recheck the current evidence before retrying.' };
const timeout: Result = { state: 'waiting', reason: 'The source comparison timed out. The original scans and checkpoints remain open.' };

/** Independently filter ineligible pairs before grouping, without reading the provider or packet files. */
export function eligibleSourceStop(store: Store, id: string): boolean {
    const stop = sourceStop(store.state, id);
    if (!accessibilitySources(store.project) || !stop || stop.run.sourceRecheck) return false;
    const checkpoint = stop.point.id;
    if (store.activeClaims().some(claim => [id, checkpoint].includes(claim.work.id) &&
        !(claim.work.kind === 'reconciliation' && claim.stage === 'overlord-recovery'))) return false;
    const key = (kind: 'maintenance' | 'delivery' | 'checkpoint', target: string) =>
        workKey({ projectId: store.project.id, kind, id: target });
    return !store.db.prepare("SELECT 1 FROM effects WHERE work_key IN (?,?,?) OR json_extract(body, '$.attemptId') IN (?,?) LIMIT 1")
        .get(key('maintenance', id), key('delivery', id), key('checkpoint', checkpoint), id, checkpoint);
}

export const sourceScanBusy = (store: Store) => store.state.paused || store.state.draining || !store.state.coordination?.enabled ||
    store.state.maintenance?.runs.some(run => ['queued', 'working'].includes(run.status));

/** One fresh comparison for a guarded batch. No maintenance admission, worker, handoff or daily completion. */
export async function recoverSourceScan(store: Store, runIds: string[], current: () => boolean,
    execute: typeof command = command, commit?: (result: Result) => void): Promise<Result> {
    const ids = [...runIds];
    let expired = false, unavailable = false, committing = false;
    const read: typeof command = async (program, args, options) => {
        if (!options?.readOnly || expired) throw Error('Source comparison read unavailable');
        try { return await execute(program, args, options); }
        catch (error) {
            // A per-issue read may otherwise be represented as a gap by the regular PM packet.
            if (/timed? ?out|ETIMEDOUT/i.test(String(error))) expired = true;
            unavailable = true;
            throw error;
        }
    };
    try {
        if (!ids.length || new Set(ids).size !== ids.length || !ids.every(id => eligibleSourceStop(store, id))) return changed;
        if (sourceScanBusy(store)) return waiting;
        const stops = ids.map(id => sourceStop(store.state, id)!);
        const before = Math.min(...stops.map(stop => Date.parse(stop.run.startedAt)));
        const packetId = randomUUID(), directory = join(store.dataRoot, 'runs');
        mkdirSync(directory, { recursive: true, mode: 0o700 });
        ownedPath(store, directory);
        const root = join(directory, packetId);
        mkdirSync(root, { mode: 0o700 });
        const built = await buildSourcePacket(store, { id: packetId }, root, read, store.clock.now().getTime());
        if (expired) return timeout;
        if (unavailable) return waiting;
        const open = await openSourceIssues(store, read);
        const archive = new SourceScanArchive(store.project, root, read);
        const latest = archive.toOrigin(await archive.latest(store.clock.now().getTime()));
        if (canonical(latest) !== canonical(built.input.latest))
            return { state: 'waiting', reason: 'The latest source scan changed during the comparison. A new comparison is needed.' };
        const gaps = verifiedCoverage(store, packetId, built, open, before);
        if (!gaps)
            return { state: 'held', reason: 'The saved source comparison has incomplete issue or locator coverage. The original failures remain open.',
                proof: built.sourceComparison.sha256 };
        if (!current()) return waiting;
        const record = { packetId, sha256: built.sourceComparison.sha256, latest, gaps,
            issueCount: built.input.observations.length, checkedAt: store.clock.now().toISOString() };
        committing = true;
        return store.transaction<Result>(() => {
            if (sourceScanBusy(store) || !ids.every(id => eligibleSourceStop(store, id))) return waiting;
            const remaining = ids.map(id => sourceStop(store.state, id)!);
            if (remaining.some((stop, i) => stop.key !== stops[i].key)) return waiting;
            for (const { run, key } of remaining)
                run.sourceRecheck = { ...record, proof: recheckProof(key, record) };
            const reason = gaps.length
                ? 'Verified comparison transport. Known baseline gaps remain recorded and source review remains outstanding. Original failures retained.'
                : 'Verified comparison transport. Source review remains outstanding. Original scans and checkpoints remain incomplete history.';
            const result: Result = { state: 'verified', reason,
                proof: digest(remaining.map(stop => stop.run.sourceRecheck!.proof)) };
            store.emit('source-scan-rechecked', reason, 'pm');
            commit?.(result);
            return result;
        });
    } catch (error) {
        if (expired) return timeout;
        if (unavailable || committing) return waiting;
        if (error instanceof SourceComparisonLimit)
            return { state: 'held', reason: 'The complete source comparison exceeds 128 MiB. No scan or checkpoint was reconciled.' };
        return { state: 'held', reason: 'The current source scan or its saved comparison could not be verified. The original failures remain open.' };
    }
}
