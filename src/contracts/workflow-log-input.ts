/** An Office diagnostic read and the first PM assignment that consumed it. Both are prospective. */
export interface WorkflowLogOwner {
    project: string;
    repository: string;
    job: string;
    merge: string;
    run: number;
    attempt: number;
    invocation: string;
}
export type WorkflowLogGap = 'incomplete-inventory' | 'ambiguous-failure' | 'missing-run-identity' | 'changed-attempt';
export type WorkflowLogInput =
    | { version: 1; state: 'selection-gap'; project: string; repository: string; job: string; merge: string; reason: WorkflowLogGap }
    | { version: 1; state: 'reserved'; owner: WorkflowLogOwner }
    | { version: 1; state: 'refused'; owner: WorkflowLogOwner; reason: 'unsafe-destination' }
    | { version: 1; state: 'complete'; owner: WorkflowLogOwner; receiptSha256: string; disposition: 'office-write' | 'unknown' };
export interface WorkflowLogAssignment {
    version: 1;
    at: string;
    claim: string;
    inputSha256: string;
    disposition: 'excerpts' | 'gap';
    reason: string;
}
