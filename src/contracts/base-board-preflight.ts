/** The exact provider observations carried from a read-only board recovery to its delivery claim. */
export interface BaseBoardPreflight {
    repository: string;
    key: string;
    pr: number;
    branch: string;
    worktree: string;
    head: string;
    targetRef: string;
    target: string;
    stepCount: number;
    dispatchAt: string;
    stopAt: string;
    project: string;
    field: string;
    option: string;
    movedItem: string;
    event: string;
    cards: { item: string; option: string; revision: string }[];
    requestId: string;
    acceptedHead?: string;
    /** Original unresolved observation preserved after the dispatch was proved not landed. */
    missed?: { claim: string; update: import('../shared').BoardUpdate; episode: string; settledAt: string; sourceError: string };
    /** One later ownership stop on the same pre-writer candidate. */
    blockedContinuation?: BlockedBoardContinuation;
}

export interface BlockedBoardContinuation {
    id: string;
    request: string;
    claim: string;
    episode: string;
    stop: import('./work').StopReason;
    detail: string;
    history: string;
    blockEffect: string;
    siblingEffect: string;
    blockEvent: string;
    writerClaim?: string;
    refusal?: string;
}
