import { z } from 'zod';

export const sha256Schema = z.string().regex(/^[a-f0-9]{64}$/);
const commitSchema = z.string().regex(/^[a-f0-9]{40}$/);
const artifactSchema = z.strictObject({ path: z.string().min(1), bytes: z.number().int().nonnegative(), sha256: sha256Schema });

export const reviewInputSchema = z.strictObject({
    id: z.string().min(1),
    locator: z.string(),
    suppliedBy: z.string(),
    producer: z.string().nullable(),
    required: z.boolean(),
    expectedSha256: sha256Schema.nullable(),
    artifact: artifactSchema.nullable(),
    gap: z.enum(['missing', 'partial', 'oversized', 'unowned', 'altered']).nullable(),
    directoryCapture: z.strictObject({ observedAt: z.iso.datetime(),
        files: z.array(z.strictObject({ name: z.string().min(1), artifact: artifactSchema })).min(1).max(64),
    }).optional(),
});

export const declaredReviewInputSchema = z.strictObject({
    id: z.string().min(1).max(120),
    locator: z.string().min(1).max(1000),
    path: z.string().nullable(),
    expectedSha256: sha256Schema.nullable(),
    producer: z.string().min(1).max(200).nullable(),
    coverage: z.enum(['complete', 'missing', 'partial']),
});
export type DeclaredReviewInput = z.infer<typeof declaredReviewInputSchema>;

export const reviewCandidateSchema = z.strictObject({
    head: commitSchema,
    branch: z.string().min(1),
    worktree: z.string().min(1),
    checkoutSha256: sha256Schema,
});

export const writerHandoffSchema = z.strictObject({
    markerRecovery: z.string().min(1).optional(),
    step: z.number().int().nonnegative(),
    resultSha256: sha256Schema,
    attempt: z.string(),
    claim: z.string(),
    candidate: reviewCandidateSchema,
    savedResult: artifactSchema,
    inputs: z.array(reviewInputSchema),
});

export const technicalReviewAssignmentSchema = z.strictObject({
    version: z.literal(1),
    stage: z.literal('github-review'),
    project: z.string(),
    repository: z.string(),
    ticket: z.string(),
    job: z.string(),
    claim: z.string(),
    attempt: z.string(),
    issuedAt: z.string(),
    writer: writerHandoffSchema,
    humanSha256: sha256Schema,
    githubSha256: sha256Schema,
    githubObservedAt: z.string(),
    prompt: artifactSchema,
    schema: artifactSchema,
    instructions: artifactSchema,
    lessons: artifactSchema.nullable(),
});

export type ReviewArtifact = z.infer<typeof artifactSchema>;
export type ReviewInput = z.infer<typeof reviewInputSchema>;
export type ReviewCandidate = z.infer<typeof reviewCandidateSchema>;
export type WriterHandoff = z.infer<typeof writerHandoffSchema>;
export type TechnicalReviewAssignment = z.infer<typeof technicalReviewAssignmentSchema>;

export const reviewRecoverySchema = z.strictObject({
    version: z.literal(1),
    at: z.iso.datetime(),
    requestId: z.string().min(1),
    claimId: z.string().min(1),
    attemptId: z.string().min(1),
    resultSha256: sha256Schema,
    stoppedCardId: z.string().min(1).optional(),
});
export type ReviewRecovery = z.infer<typeof reviewRecoverySchema>;

export const historicalRepairRefusal = 'review-verdict-declined';

export interface ReviewCompletion {
    provider: 'codex' | 'claude';
    session: string;
    resultSha256: string;
}

export interface ReviewDecision {
    version: 1;
    at: string;
    disposition: 'accepted' | 'declined' | 'superseded';
    reason: string;
    verdict: import('../../../../src/shared').StageResult['outcome'] | null;
    citedInputIds: string[];
    lookupSha256: string | null;
    unresolvedWrite: boolean;
    transition: { from: string; to: string; status: string } | null;
    observed?: { humanSha256: string; githubSha256: string; githubObservedAt: string };
}
