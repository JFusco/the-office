import type { OfficeSnapshot, MaintenanceRun } from '../../../src/shared';
import { maintenanceSuperseded } from '../../maintenance/superseded';
import { maintenanceNeedsHumanFollowup } from '../../maintenance/follow-up-alerts';

/** Supersession settles the request for another observation, never the old run. */
export function successor(state: OfficeSnapshot, run: MaintenanceRun, now: Date) {
    if (run.retirement || !['blocked','interrupted'].includes(run.status) || !maintenanceSuperseded(state, run) ||
        maintenanceNeedsHumanFollowup(state, run, now)) return;
    const checkpoints = state.coordination?.checkpoints ?? [];
    const original = checkpoints.find(c => c.id === run.checkpointId && c.runId === run.id);
    if (!original) return;
    return state.maintenance?.runs.find(r => r.requestedAt > run.requestedAt &&
        r.status === 'completed' && r.stage === (run.nativeRunId ? 'brain-completed' : 'complete') &&
        checkpoints.some(c => c.id === r.checkpointId && c.runId === r.id &&
            c.status === 'completed' && c.date > original.date));
}

/** A hidden row is insufficient. Require the original provider's fresh,
 * independent observation after the stop. No generic acknowledgement. */
export function observed(state: OfficeSnapshot, id: string, since?: string) {
    if (!since) return false;
    if (id === 'assignment-listener') {
        const listener = state.coordination?.listener;
        return !!listener && !listener.error && !listener.deferredUntil && Date.parse(listener.lastCheckedAt) > Date.parse(since);
    }
    if (id === 'intake') return state.intake.status === 'idle' && !state.intake.error && Date.parse(state.intake.lastChecked) > Date.parse(since);
    const provider = id === 'azure' ? state.azure : id === 'github' ? state.github : undefined;
    if (!provider || provider.status !== 'idle' || provider.error ||
        !(Date.parse(provider.observedAt) > Date.parse(since))) return false;
    if (id === 'azure') return !!state.azure.deployed?.some(d => d.healthy && Date.parse(d.observedAt ?? '') > Date.parse(since));
    return !state.github?.observationFailure;
}

export function requiresObservation(work: { kind: string; id: string }) {
    return work.kind === 'provider' || work.kind === 'outbox' && ['github','azure','assignment-listener','intake'].includes(work.id);
}
