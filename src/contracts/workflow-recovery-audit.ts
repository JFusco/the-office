export type AuditEvidence<T> = { value: T } | { reason: string };

interface NativeWitness {
    callId: string;
    inputSha256: string;
    outputSha256: string;
}
export interface AttemptEvidence {
    number: number;
    eventSha: string;
    status: string;
    conclusion: string | null;
    checkout: AuditEvidence<{ commit: string; job: number; workflowSha256: string; logSha256: string; checkoutStep: number; freshnessStep: number }>;
}
interface Archive {
    sha256: string;
    size: number;
}
interface CacheInventory extends Archive {
    count: number;
    names: { sha256: string; display: string }[];
}

export interface WorkflowRecoveryAudit {
    version: 1;
    id: string;
    observedAt: string;
    subject: { project: string; repository: string; key: string; job: string; stopAt: string; pr: number; merge: string };
    request: { runId: number; originalAttempt: number; comparisonAttempt: number };
    originalWorker: { reason: string } | {
        id: string;
        session: string;
        startedAt: string;
        endedAt: string;
        artifacts: { name: string; sha256: string }[];
        nativeSha256?: string;
    };
    historicalPr: AuditEvidence<{ kind: 'linked-pr' | 'draft-link-effect'; id: string; sha256: string }>;
    mergedPr: AuditEvidence<{ number: number; url: string; merge: string; mergedAt: string }>;
    run: AuditEvidence<{ id: number; workflow: number; checkSuite: number; latestAttempt: number }>;
    original: AuditEvidence<AttemptEvidence & { witnesses: NativeWitness[]; jobWitnesses: { job: number; attempt: number }[] }>;
    comparison: AuditEvidence<AttemptEvidence>;
    providerArchive: AuditEvidence<CacheInventory> & { archive?: Archive };
    cache: { disposition: string; local?: Archive & { name: string; createdAt: string; modifiedAt: string; cliVersion: string; witnesses: NativeWitness[] } };
    originalEffect: 'uncertain';
}
