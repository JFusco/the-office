import type { OfficeSnapshot } from '../../../src/shared';

/**
 * Harper's hand-off ids for a follow-up about an investigation: `harper-followup:<follow-up id>:…`, where the
 * follow-up id is `investigation:<investigation id>` (`server/knowledge/handoff-admission.ts`). Earlier hand-offs
 * ended in a learning digest instead of `send-<n>`; both share this prefix, which the harness alone mints.
 */
const INVESTIGATION_FOLLOW_UP = 'harper-followup:investigation:';

/**
 * Whether the request is Harper's follow-up about an IT investigation: by its harness-minted id, or positively bound
 * to a follow-up whose source is an investigation. Its failure is the follow-up's own record; the stop it is about
 * already has its investigation, so a failed follow-up never opens another.
 */
export function investigationFollowUpRequest(state: Pick<OfficeSnapshot, 'knowledge'>, requestId: string | undefined): boolean {
    if (!requestId) return false;
    if (requestId.startsWith(INVESTIGATION_FOLLOW_UP)) return true;
    return !!state.knowledge?.followups?.some(item => item.source.kind === 'investigation' && (item.handoffId === requestId || !!item.handoffIds?.includes(requestId)));
}

/**
 * Whether the request is this investigation's own run or Harper's follow-up about it, so the run that handles
 * an investigation finds its row first in the diagnostics it is given.
 */
export function concernsInvestigation(state: Pick<OfficeSnapshot, 'knowledge'>, requestId: string | undefined, investigationId: string): boolean {
    if (!requestId) return false;
    return requestId === investigationId || requestId.startsWith(`${INVESTIGATION_FOLLOW_UP}${investigationId}:`) ||
        !!state.knowledge?.followups?.some(item => item.source.kind === 'investigation' && item.source.id === investigationId &&
            (item.handoffId === requestId || !!item.handoffIds?.includes(requestId)));
}
