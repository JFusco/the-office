import type { HarnessRequest, TicketJob } from '../../../src/shared';
import { savedStaleBaseWriter } from '../../delivery/recovery/stale-base-update';
import { resolveDeliveryWork } from '../../delivery/harness/delivery-subject';
import { repairFreeze, heldFor } from '../../incidents/repair/repair-freeze';
import { freezeReads } from '../../incidents/repair/freeze-reads';
import type { Store } from '../../store/store';

export function completedWriter(store: Store, job: TicketJob) {
    if (job.status !== 'blocked' || job.stage !== 'implement' && !(job.stage === 'update-base' && job.repairReason === 'conflicts')) return;
    const worker = store.state.workLog?.filter(w => w.requestId === job.id && w.stage === 'github-' + job.stage).at(-1);
    if (!worker || worker.ticket !== job.key || worker.status !== 'completed' || worker.executionStatus !== 'completed') return;
    if (worker.quotaWriter && worker.quotaSettingsSha256 === undefined)
        return { worker: worker.id, job: job.id, stage: job.stage, recovery: 'settings' } as const;
    if (job.stage === 'update-base' && savedStaleBaseWriter(store, job)?.worker === worker)
        return { worker: worker.id, job: job.id, stage: job.stage, recovery: 'stale-base' } as const;
}

/** A changed original must not fall through to a legacy key-only handler. */
export function assertSupervisedWriter(store: Store, request: HarnessRequest) {
    const binding = request.supervisedWriter;
    if (!binding) return;
    const subject = resolveDeliveryWork(store, { projectId: store.project.id, kind: 'reconciliation', id: request.id });
    const current = subject.kind === 'job' && subject.request === request && completedWriter(store, subject.job);
    if (!current || binding.job !== current.job || binding.stage !== current.stage || binding.worker !== current.worker ||
        binding.recovery !== current.recovery || request.head !== binding.worker || request.boardPreflightId ||
        request.action !== (binding.stage === 'implement' ? 'reconcile-implementation' : 'reconcile-base-update'))
        throw Error('The original supervised writer changed');
    const now = store.clock.now();
    const freeze = repairFreeze(store.state, { kind: 'delivery', id: binding.job }, now, freezeReads(store, now));
    if (freeze) throw Error(heldFor(freeze));
}
