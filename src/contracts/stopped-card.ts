/** One stop and the exact issue-card move the Office may later undo. Older jobs have no record. */
export interface StoppedCard {
    id: string;
    stop: string;
    stage: string;
    reason: string;
    repository: string;
    phase: 'pending' | 'moved' | 'commented' | 'released';
    humanMoved?: true;
    /** GitHub restored the original Status. This observation is never an Office write receipt. */
    automationReturn?: { event: string; block: string; revision: string };
    /** The issue acquired a competing owner after Block. Never publish this episode's stale comment. */
    commentWithheld?: true;
    selectionCheck?: { stop: string; reason: string; nextAt: string };
    validation?: { head: string; merge: string; adoption: string; nextAt?: string };
    route?: { project: string; field: string; item: string; source: string; block: string };
}
