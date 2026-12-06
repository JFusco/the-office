import type { ITInvestigation } from '../../../src/contracts/it-investigations';
import type { Store } from '../../store/store';
import { investigationFollowUpRequest } from './follow-up-request';

/** How the receipt of this rule begins: the ledger keeps such a closure as history and records no lesson from it. */
export const FOLLOW_UP_SOURCE = 'follow-up:';

/**
 * Whether the investigation's source is a failed run of Harper's follow-up about an investigation. Such a run is
 * no longer a candidate; these are the ones saved before that. There is nothing about the Office to learn from one:
 * the stop the follow-up was about has its own investigation.
 */
export function investigatesFollowUp(store: Store, entry: ITInvestigation): boolean {
    return entry.source.kind === 'worker' && investigationFollowUpRequest(store.state, entry.source.requestId);
}

/**
 * An investigation whose source is a failed follow-up about an investigation is kept as history instead of
 * waiting on a person or on its ticket to finish. Nothing reruns that follow-up, so no other evidence can settle
 * it. Undefined for any other source, including the investigation at the head of a chain.
 */
export function followUpSourceResolution(store: Store, entry: ITInvestigation) {
    if (!investigatesFollowUp(store, entry)) return;
    // A proposed Office fix is Morgan's to review whatever its source was.
    if (entry.report?.officeFix?.status === 'proposed') return;
    return { kind: 'superseded' as const, sourceId: entry.source.id, receipt: `${FOLLOW_UP_SOURCE}${entry.source.requestId}` };
}
