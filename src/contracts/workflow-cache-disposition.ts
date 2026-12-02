/** Avery's local application of Joe's decision, separate from the stopped job and its Effects. */
export interface WorkflowCacheDisposition {
    version: 1;
    project: string;
    repository: string;
    key: string;
    job: string;
    audit: string;
    stopAt: string;
    jobDigest: string;
    inventoryDigest: string;
    run: number;
    cache: 'historical-cli-or-cache-root-unconfirmed';
    decisionBy: 'Joe';
    decisionDate: '2026-12-02';
    appliedBy: 'Avery';
    appliedAt: string;
    summary: string;
    delivery: { issue: string; pull: string; merge: string; project: string; item: string; field: string; done: string };
}
