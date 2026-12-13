import type { IncidentSubjectRecord } from '../../src/contracts/incidents';
import type { MaintenanceRun, OfficeSnapshot } from '../../src/shared';
import { coveredMaintenanceStop } from '../knowledge/maintenance-triggers';
import { nativeReadbackOwner } from '../maintenance/brain/checkpoint-completion';
import type { ActionFact } from './action-fact';

function harperReviewed(state: OfficeSnapshot, run: MaintenanceRun) {
    // Later read-backs may append steps to the original failed run.
    const covers = (id: string) => coveredMaintenanceStop([id], run.id, run.steps.length);
    return !!state.knowledge?.retrospectives.some(record =>
        record.subject === 'maintenance' && record.jobId === run.id && record.trigger === 'blocked' &&
        record.eventAt === run.endedAt && covers(record.id) &&
        (!record.source || record.source.kind === 'maintenance' && record.source.id === run.id));
}

/** Link both directions. A checkpoint for one run cannot inherit another run's recovery or retro. */
export function maintenanceAction(state: OfficeSnapshot, subject: IncidentSubjectRecord): Pick<ActionFact, 'basis' | 'harper'> {
    const absent = { basis: 'unknown', harper: false } as const;
    const checkpoint = subject.kind === 'checkpoint';
    const points = state.coordination?.checkpoints ?? [];
    const matches = points.filter(row => row.id === subject.id);
    if (checkpoint && (matches.length !== 1 || subject.stage !== 'checkpoint')) return absent;
    const runId = checkpoint ? matches[0].runId : subject.id;
    const runs = state.maintenance?.runs.filter(row => row.id === runId) ?? [];
    const run = runs[0];
    if (runs.length !== 1 || run.retirement) return absent;
    if (checkpoint && (!runId || run.checkpointId !== subject.id)) return absent;
    if (!['blocked', 'interrupted'].includes(run.status))
        return checkpoint && nativeReadbackOwner(state, run, matches[0]) ? { basis: 'recovery', harper: harperReviewed(state, run) } : absent;
    const harper = harperReviewed(state, run);
    if (run.steps.some(step => step.result.receipts?.some(receipt => receipt.uncertain))) return { basis: 'readback', harper };
    const recovery = run.readbackRetry || run.reconciliation?.status === 'queued' || run.reconciliation?.status === 'working';
    return { basis: recovery ? 'recovery' : 'investigate', harper };
}
