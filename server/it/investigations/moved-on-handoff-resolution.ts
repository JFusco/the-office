import { droppedRetrospectiveSource } from './dropped-retrospective';
import type { ITInvestigation } from '../../../src/contracts/it-investigations';
import type { Store } from '../../store/store';
import { bindings } from '../../knowledge/handoff-admission';

/** How the receipt of this rule begins: the ledger keeps such a closure as history and records no lesson from it. */
export const MOVED_ON_HANDOFF = 'hand-off:';

/**
 * A failed run of a hand-off Harper sent for a follow-up that needed input when the run ended and has since moved
 * on. Harper never runs a hand-off again under its id, so no later run can settle the failure, and the question it
 * asked is no longer open. The follow-up's first change away from needing input after the run ended is the receipt:
 * its history only grows. Undefined while the follow-up still needs input, when it did not need input at the run's
 * end, and for a run bound to no follow-up.
 */
function handoffReceipt(store: Store, entry: ITInvestigation) {
    if (entry.source.kind !== 'worker' || !entry.source.requestId) return;
    // A proposed Office fix is Morgan's to review whatever became of the follow-up.
    if (entry.report?.officeFix?.status === 'proposed') return;
    // A leftover-helper failure is a harness defect worth one look first: not before Ellis has diagnosed it.
    if (entry.source.failureKind === 'surviving-subprocesses' && ['queued', 'working'].includes(entry.status)) return;
    const run = store.state.workLog?.find(run => run.id === entry.source.id && run.requestId === entry.source.requestId);
    const followUp = store.state.knowledge?.followups?.find(item => bindings(item).includes(entry.source.requestId));
    if (!run?.endedAt || !followUp) return;
    const endedAt = Date.parse(run.endedAt);
    if (followUp.history.filter(row => Date.parse(row.at) <= endedAt).at(-1)?.disposition !== 'needs-input') return;
    const change = followUp.history.find(row => Date.parse(row.at) > endedAt && row.disposition !== 'needs-input');
    return change ? { kind: 'superseded' as const, sourceId: followUp.id, receipt: `${MOVED_ON_HANDOFF}${entry.source.requestId}:${change.at}` } : undefined;
}

/** A failed read of an obsolete hand-off also stays in history. Neither run is credited with completing. */
export function movedOnHandoffResolution(store: Store, entry: ITInvestigation) {
    const direct = handoffReceipt(store, entry);
    if (direct) return direct;
    const parent = droppedRetrospectiveSource(store, entry);
    if (!parent) return;
    const checked = handoffReceipt(store, parent);
    if (!checked || checked.receipt !== parent.resolution?.receipt || checked.sourceId !== parent.resolution.sourceId) return;
    return { kind: 'superseded' as const, sourceId: parent.id, receipt: MOVED_ON_HANDOFF + entry.source.requestId + ':' + checked.receipt };
}
