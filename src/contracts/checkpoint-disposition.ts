export interface CheckpointDispositionIntent {
    project: string;
    checkpointId: string;
    checkpointSha256: string;
    actionId: string;
    caseId: string;
}

export interface CheckpointDispositionBinding {
    intent: CheckpointDispositionIntent;
    repository: string;
    alertSha256: string;
    alertUpdatedAt: string;
    approvalVersion: string;
    custodyVersion: string;
    evidenceSha256: string;
}

export interface CheckpointDispositionReceipt extends CheckpointDispositionBinding {
    kind: 'pre-admission-checkpoint';
    requestId: string;
    intentSha256: string;
    at: string;
}
