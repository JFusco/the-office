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
}
