import type { PendingRetrospective } from '../../src/shared';
import { vendorReadbackDetail, vendorRejectionWorker } from '../../src/contracts/vendor-review-readback';
import { requiresVendorReadback } from '../maintenance/vendor-readback-action';
import type { Store } from '../store/store';
import type { RetrospectivePacket } from './retrospective-facts';
import type { RetrospectiveSubject } from './retrospective-subject';

export function vendorRetrospective(store: Store, subject: RetrospectiveSubject, pending: PendingRetrospective) {
    const run = subject.kind === 'maintenance' && store.state.maintenance?.runs.find(row => row.id === subject.id);
    if (!run || !requiresVendorReadback(store.state, run)) return undefined;
    const detail = vendorReadbackDetail(run);
    const originals = [run.error, ...(store.state.workLog ?? [])
        .filter(worker => vendorRejectionWorker(store.state, store.project, worker)?.id === run.id)
        .map(worker => worker.failure?.detail ?? '')].filter(Boolean);
    const diagnostics = new Set(originals.map(text => text.replace(/^Error:\s*/, '')).filter(Boolean));
    const project = <T>(value: T): T => JSON.parse(JSON.stringify(value, (_key, field) => {
        if (typeof field !== 'string') return field;
        for (const text of diagnostics) if (field.includes(text)) return detail;
        return field;
    })) as T;
    // Frozen packets used separate clipping limits for the job detail and maintenance error.
    const projectClipped = (field: string, limit: number) => [...originals, ...diagnostics]
        .some(text => text.length > limit && field === `${text.slice(0, limit)}…`) ? detail : field;
    const projectPacket = (packet: RetrospectivePacket) => project({
        ...packet,
        trigger: { ...packet.trigger, event: { ...packet.trigger.event, reason: detail } },
        job: { ...packet.job, detail: projectClipped(packet.job.detail, 1500) },
        ...(packet.maintenance && { maintenance: { ...packet.maintenance, error: projectClipped(packet.maintenance.error, 1000) } }),
    });
    return { pending: project({ ...pending, event: { ...pending.event, reason: detail } }), project, projectPacket };
}
