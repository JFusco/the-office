import type { Receipt } from '../shared';

/** The private inventory is pinned to the original tool log. It contains no command text or comment bodies. */
export interface FollowUpEvidence {
    projectId: string;
    repository: string;
    runId: string;
    workerId: string;
    sessionId: string;
    claimId: string;
    nativeSha256: string;
    assignmentSha256: string;
    calls: {
        callId: string;
        inputSha256: string;
        outputSha256: string;
        action: 'issue-comment' | 'board-status' | 'unknown';
        issue?: number;
        payloadSha256?: string;
        objectId?: string;
        receiptSha256?: string;
    }[];
}

/** A completed check still leaves the original run stopped. */
export interface FollowUpReadback {
    checkedAt: string;
    summary: string;
    receipts: Receipt[];
    otherCalls: number;
    evidenceUnavailable?: true;
    historical?: boolean;
}
