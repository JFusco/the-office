/** Read-back of a duplicate alert job. The covering delivery keeps its PR and card. */
export interface CoveredAlert {
    project: string;
    repository: string;
    issue: number;
    alert: number;
    job: string;
    stop: string;
    worker: string;
    claim: string;
    admissions?: { ids: string[]; digest: string };
    queuedClaims?: { ids: string[]; digest: string };
    session: string;
    resultDigest: string;
    pr: number;
    owner: string;
    ownerIssue: string;
    issueNode: string;
    ownerNode: string;
    board: string;
    field: string;
    card: string;
    ownerCard: string;
    retired?: {
        at: string;
        merge: string;
        previous: string;
        target: string;
        manifest: string;
        advisory: string;
        range: string;
        fixedAt: string;
        versions: { before: string[]; landed: string[]; current: string[] };
        evidence: string;
        assessment?: { assessment: string; assessor: string; key: string; inventory: string };
        queuedClaims?: CoveredAlert['queuedClaims'];
        effects: string[];
        issueNode: string;
        comment: number;
        closeEvent: number;
        pm: string;
        outbox: string;
    };
}
