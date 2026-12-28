/** One stop and the exact issue-card move the Office may later undo. Older jobs have no record. */
export interface StoppedCard {
    id: string;
    stop: string;
    stage: string;
    reason: string;
    repository: string;
    phase: 'pending' | 'moved' | 'commented' | 'released';
    humanMoved?: true;
    validation?: { head: string; merge: string; adoption: string; nextAt?: string };
    route?: { project: string; field: string; item: string; source: string; block: string };
}
