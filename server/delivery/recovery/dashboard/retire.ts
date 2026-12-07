import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { recordAdmission } from '../../../store/admission-journal';
import { dashboardSubject, retirementAction } from './local-subject';
import { settleOriginalBoard } from '../../board/original-status-readback';
import { inspectDashboard } from './observation';
import type { HarnessRequest } from '../../../../src/shared';
import type { DashboardRetirement } from '../../../../src/contracts/dashboard-retirement';
import type { Coordinator } from '../../../scheduling/coordination';
import type { GitHubDelivery } from '../../pipeline/github-delivery';

const Intent = z.strictObject({ project: z.string().min(1), key: z.string().min(1), job: z.uuid(), stop: z.string().min(1),
    repositoryNode: z.string().min(1), issueNode: z.string().min(1), hold: z.string().min(1), fingerprint: z.string().regex(/^[a-f0-9]{64}$/) });

function original(delivery: GitHubDelivery, intent: DashboardRetirement) {
    const rows = delivery.store.state.coordination?.requests || [];
    const prior = rows.find(row => row.action === retirementAction && isDeepStrictEqual(row.dashboardRetirement, intent));
    if (prior) return prior;
    if (rows.some(row => row.action === retirementAction && row.dashboardRetirement?.job === intent.job &&
        ['queued', 'working', 'completed'].includes(row.status))) throw new Error('Another retirement is already bound to this original job');
}

export async function enqueueDashboardRetirement(delivery: GitHubDelivery, coordinator: Coordinator, key: string, input: unknown) {
    const { store } = delivery, intent = Intent.parse(input);
    if (intent.project !== store.project.id || intent.key !== key) throw new Error('Retirement input does not bind this project and ticket');
    const prior = original(delivery, intent);
    if (prior && !['interrupted', 'blocked'].includes(prior.status)) return prior;
    const observed = await inspectDashboard(delivery, coordinator, key, intent.job);
    return store.transaction(() => {
        const duplicate = original(delivery, intent);
        if (duplicate && !['interrupted', 'blocked'].includes(duplicate.status)) return duplicate;
        const current = dashboardSubject(store, key, intent.job, () => coordinator.deploymentFenced());
        if (current.local !== observed.local || current.hold !== intent.hold || !isDeepStrictEqual(observed.intent, intent))
            throw new Error('The reviewed dashboard observation changed; inspect the original job again');
        if (duplicate) {
            duplicate.status = 'queued';
            delete duplicate.stop;
            duplicate.detail = 'Revalidated the original local dashboard retirement after interruption.';
            store.emit('dashboard-retirement-requeued', duplicate.detail, 'pm', key);
            return duplicate;
        }
        const request: HarnessRequest = { id: crypto.randomUUID(), action: retirementAction, key, head: intent.fingerprint,
            dashboardRetirement: intent, requestedAt: store.clock.now().toISOString(), status: 'queued', lane: 'delivery',
            detail: 'Morgan requested local retirement of the original informational dashboard pickup.' };
        (store.state.coordination!.requests ??= []).push(request);
        recordAdmission(store.db, 'request', request.id, request.requestedAt);
        store.emit('dashboard-retirement-queued', request.detail, 'pm', key);
        return request;
    });
}

export async function retireDashboard(delivery: GitHubDelivery, coordinator: Coordinator, request: HarnessRequest) {
    const { store } = delivery, intent = Intent.parse(request.dashboardRetirement);
    if (request.action !== retirementAction || request.key !== intent.key || request.head !== intent.fingerprint || intent.project !== store.project.id)
        throw new Error('The original dashboard reconciliation intent is required');
    const previous = delivery.jobs.find(job => job.id === intent.job);
    if (previous?.status === 'cancelled' && previous.dashboardRetirement?.request === request.id &&
        isDeepStrictEqual(previous.dashboardRetirement.intent, intent)) return;
    const observe = () => inspectDashboard(delivery, coordinator, request.key, intent.job, request);
    let observed = await observe();
    const guard = () => {
        const subject = dashboardSubject(store, request.key, intent.job, () => coordinator.deploymentFenced(), request);
        if (subject.local !== observed.local || subject.hold !== intent.hold || !isDeepStrictEqual(intent, observed.intent) ||
            !isDeepStrictEqual(intent, request.dashboardRetirement)) throw new Error('The reviewed dashboard observation changed before settlement');
        return subject;
    };
    const { job, pending } = guard();
    if (pending.length) {
        for (const effect of pending) await settleOriginalBoard(delivery, job, effect, guard);
        observed = await observe();
    }
    store.transaction(() => {
        const current = dashboardSubject(store, request.key, intent.job, () => coordinator.deploymentFenced(), request);
        if (current.pending.length || observed.local !== current.local || observed.intent.hold !== current.hold || !isDeepStrictEqual(observed.intent, intent) ||
            !isDeepStrictEqual(request.dashboardRetirement, intent)) throw new Error('The reviewed dashboard observation changed before retirement');
        const at = store.clock.now().toISOString();
        current.job.dashboardRetirement = { intent, request: request.id, at, board: observed.board };
        current.job.status = 'cancelled';
        current.job.updatedAt = at;
        current.job.detail = 'Morgan retired the informational Pin Courier dashboard pickup locally. GitHub board and issue preserved.';
        request.status = 'completed';
        request.detail = current.job.detail;
        store.emit('github-delivery-retired', current.job.detail, 'pm', request.key);
    });
}
