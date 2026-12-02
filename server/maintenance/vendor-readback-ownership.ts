import { repairFreeze } from '../incidents/repair/repair-freeze';
import { freezeReads } from '../incidents/repair/freeze-reads';
import { isDeepStrictEqual } from 'node:util';
import type { MaintenanceRun, TeamMessage } from '../../src/shared';
import { vendorCheckpointMirror } from '../../src/contracts/vendor-review-readback';
import { currentAssignment } from '../workers/assignment-context';
import type { Store } from '../store/store';
import { currentOutbox } from '../conversations/current-outbox';
import { vendorReadbackAction } from './vendor-readback-action';
import { hasUnsettledReadbackReceipt, isHarperReadbackProofHold } from './harper-readback-hold';

export function vendorConversationClaim(store: Store, message: TeamMessage) {
    const assignment = currentAssignment();
    if (!assignment || assignment.lane !== 'delivery' || assignment.claim.lane !== 'delivery' ||
        assignment.claim.status !== 'running' || assignment.claim.stage !== 'conversation:pm' ||
        !isDeepStrictEqual(assignment.claim.work, { projectId: store.project.id, kind: 'conversation', id: message.id })) return undefined;
    const claim = store.activeClaims().find(row => row.id === assignment.claim.id);
    return isDeepStrictEqual(claim, assignment.claim) ? claim : undefined;
}

export function bindVendorReadbackOwner(store: Store, run: MaintenanceRun, message: TeamMessage) {
    const assignment = currentAssignment();
    const snapshot = structuredClone(run);
    const checkpoint = store.state.coordination?.checkpoints.find(row => row.id === run.checkpointId);
    const mirror = checkpoint && structuredClone(checkpoint);
    const work = (store.state.workLog ?? []).filter(worker => worker.requestId === run.id);
    const ids = new Set([run.id, run.checkpointId, message.id, ...work.map(worker => worker.id)]);
    const related = (row: TeamMessage) => vendorReadbackAction(store.state, row.actionId, row.id)?.id === run.id;

    function check() {
        const claim = currentAssignment() === assignment && vendorConversationClaim(store, message);
        if (!claim || store.state.paused || store.state.draining ||
            message.from !== 'human' || message.to !== 'pm' || !message.recheck || message.slackReplacement || message.ticket ||
            message.id !== message.requestId || message.status !== 'working' || message.actionId !== `maintenance:${run.id}` ||
            store.state.messages.filter(row => row.id === message.id || row.requestId === message.id).length !== 1 ||
            store.state.messages.find(row => row.id === message.id) !== message ||
            !currentOutbox(store).some(action => action.id === message.actionId && action.status === 'open' && !action.ticket) ||
            !isDeepStrictEqual(store.state.maintenance?.runs.filter(row => row.id === run.id), [snapshot]) ||
            !mirror || !vendorCheckpointMirror(snapshot, mirror) ||
            !isDeepStrictEqual(store.state.coordination?.checkpoints.filter(row => row.id === mirror.id || row.runId === run.id), [mirror])) {
            throw new Error('The maintenance read-back assignment changed');
        }
        const relatedRequests = new Set(store.state.messages.filter(related).flatMap(row => [row.id, row.requestId]));
        const family = store.state.messages.filter(row => relatedRequests.has(row.id) || relatedRequests.has(row.requestId));
        const aliases = new Set([...relatedRequests, ...family.map(row => row.id)]);
        const requestIds = new Set([run.id, mirror.id, ...aliases]);
        const blocked = family.filter(hasUnsettledReadbackReceipt);
        const harperProofHold = isHarperReadbackProofHold(store.state, run, family, blocked);
        if ((blocked.length && !harperProofHold) ||
            store.state.workLog?.some(worker => requestIds.has(worker.requestId) && ['running', 'stopping'].includes(worker.status))) {
            throw new Error('Related work has an unsettled receipt or active worker');
        }
        const currentIds = new Set([...ids, ...aliases]);
        for (const worker of store.state.workLog ?? []) if (currentIds.has(worker.requestId)) currentIds.add(worker.id);
        const ownerIds = harperProofHold ? currentIds : ids;
        const now = store.clock.now(), reads = freezeReads(store, now);
        if (repairFreeze(store.state, { kind: 'maintenance', id: run.id }, now, reads) ||
            repairFreeze(store.state, { kind: 'checkpoint', id: mirror.id }, now, reads) ||
            store.state.messages.some(row => row.id !== message.id && row.status === 'working' &&
                (harperProofHold && aliases.has(row.id) || related(row))) ||
            store.activeClaims().some(row => row.id !== claim.id && (ownerIds.has(row.work.id) || row.work.kind === 'conversation' &&
                store.state.messages.some(item => item.id === row.work.id && related(item)))) ||
            store.state.coordination?.requests?.some(row => ['working', 'queued'].includes(row.status) && ownerIds.has(row.key)) ||
            store.state.it?.investigations?.some(row => ['queued', 'working'].includes(row.status) && (
                harperProofHold && ownerIds.has(row.source.requestId) ||
                row.source.kind === 'worker' && (row.source.requestId === run.id || row.source.workerIds.some(id => ownerIds.has(id))))) ||
            store.state.slackDeliveries?.some(delivery => (['queued', 'sending', 'uncertain'].includes(delivery.status) ||
                harperProofHold && delivery.status === 'verifying') &&
                (ownerIds.has(delivery.requestId) || store.state.messages.some(row => row.id === delivery.requestId && related(row))))) {
            throw new Error('A competing owner or effect is still active');
        }
        const ledger = store.db.prepare("SELECT work_key, body FROM effects WHERE status NOT IN ('verified','rejected')").all() as { work_key: string; body: string }[];
        for (const row of ledger) {
            const entry = JSON.parse(row.body);
            const conversation = store.state.messages.find(item => item.id === entry.work?.id);
            if (currentIds.has(entry.work?.id) || currentIds.has(entry.attemptId) || [...currentIds].some(id => row.work_key.endsWith(`:${id}`)) ||
                conversation && related(conversation)) throw new Error('A related effect is unsettled');
        }
        if (harperProofHold) return 'harper-proof' as const;
    }
    return { check };
}
