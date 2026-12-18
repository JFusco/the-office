import type { ITInvestigation } from '../../../src/contracts/it-investigations';
import { learningDigest } from '../../knowledge/digest';
import type { Store } from '../../store/store';
import { investigationId } from './candidates';

/** Resolve the batch id from retained store events. An unbound facts file cannot identify the source. */
export function droppedRetrospectiveSource(store: Store, entry: ITInvestigation) {
    const { source } = entry, request = source.requestId;
    if (source.kind !== 'worker' || source.failureKind !== 'other' || !request?.startsWith('learning:') ||
        entry.report?.officeFix?.status === 'proposed' || entry.id !== investigationId(store.project.id, source)) return;
    const knowledge = store.state.knowledge;
    if (!knowledge?.learningConsumed?.length || knowledge.pending.some(p => p.id === request) ||
        knowledge.consumed.includes(request) || knowledge.retrospectives.some(r => r.id === request)) return;
    const attempts = (store.state.workLog ?? []).filter(w => w.requestId === request);
    if (attempts.filter(w => w.id === source.id).length !== 1 ||
        attempts.some(w => w.stage !== 'retrospective' || w.role !== 'knowledge' || w.ticket !== source.ticket ||
            w.status !== 'failed' || !w.failure?.dispatched || w.failure.category !== 'other' || w.failure.code ||
            w.failure.contractId || !(Date.parse(w.startedAt) <= Date.parse(w.endedAt)))) return;
    const matches = (store.state.it?.investigations ?? []).filter(parent => {
        if (parent.status !== 'resolved' || parent.resolution?.kind !== 'superseded' ||
            parent.source.kind !== 'worker' || !parent.source.requestId?.startsWith('harper-followup:') ||
            parent.id !== investigationId(store.project.id, parent.source) || parent.retirement) return false;
        const at = Date.parse(parent.resolution.at);
        if (!(at <= store.clock.now().getTime()) || attempts.some(w => !(Date.parse(w.endedAt) <= at))) return false;
        const subject = { kind: 'investigation', id: parent.id };
        const prefix = 'investigation:' + parent.id + ':recovery:';
        return knowledge.learningConsumed!.some(id => id.startsWith(prefix) && 'learning:' + learningDigest([subject, id]) === request);
    });
    if (matches.length !== 1 || store.activeClaims().some(c => c.work.kind === 'retrospective' && c.work.id === request)) return;
    return matches[0];
}
