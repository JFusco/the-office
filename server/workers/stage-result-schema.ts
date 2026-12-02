import { declaredReviewInputSchema } from '../delivery/pipeline/technical-review/assignment';
import { z } from 'zod';
import { ApproachSchema } from '../delivery/pipeline/approach';
import { PrerequisitesSchema } from '../delivery/pipeline/dependencies';
import { KnowledgeCitationsSchema } from '../knowledge/outcomes/worker-citations';
import { CurrentOfficeQAReportSchema, OfficeQAReportSchema } from '../qa/report-schema';
import { ReleaseWaitSchema } from './release-wait-schema';

const EvidenceSchema = z.object({
    id: z.string(), kind: z.enum(['screenshot', 'browser', 'checks', 'review', 'provider', 'deployment', 'jira', 'pr', 'pr-read']),
    summary: z.string(), path: z.string(), commit: z.string(), environment: z.string(), url: z.string(), observedAt: z.string(),
}).strict();
const ReceiptSchema = z.object({
    id: z.string(), action: z.string(), target: z.string(), verified: z.boolean(), uncertain: z.boolean(), detail: z.string(),
}).strict();
const HistoricalFinding = z.object({
    id: z.string(), summary: z.string(), expected: z.string(), actual: z.string(),
    status: z.enum(['open', 'fixed', 'verified']), attempts: z.number().int().min(0),
}).strict();
export const LegacyResultSchema = z.object({
    outcome: z.enum(['passed', 'failed', 'blocked', 'reroute']), prerequisites: PrerequisitesSchema, approach: ApproachSchema.nullable(),
    summary: z.string(), commit: z.string(), evidence: z.array(EvidenceSchema), findings: z.array(HistoricalFinding),
    receipts: z.array(ReceiptSchema), previewUrl: z.string(), worktree: z.string(), branch: z.string(), prId: z.number().int(),
    qaRunDir: z.string(), paidRuns: z.number().int().min(0).nullable(), blocker: z.string(),
}).strict();
export const ResolutionSchema = z.object({
    kind: z.enum(['source-repair', 'conflict-repair', 'provider-wait', 'permission', 'scope', 'human-hold', 'uncertain-effect']),
    findingIds: z.array(z.string()).max(32), evidenceIds: z.array(z.string()).min(1).max(16),
}).strict();
export const FreshResultSchema = LegacyResultSchema.extend({ resolution: ResolutionSchema.nullable() });
const ReleaseWaitResult = FreshResultSchema.extend({
    resolution: ResolutionSchema.extend({ release: ReleaseWaitSchema.nullable() }).nullable(),
});

// Each native worker receives one strict object with a required boolean on every finding.
export const CurrentResultSchema = ReleaseWaitResult.extend({
    findings: z.array(HistoricalFinding.extend({ advisory: z.boolean() })),
});
export const OfficeQAResultSchema = CurrentResultSchema.extend({ qa: CurrentOfficeQAReportSchema.nullable() });
const citationFields = { knowledgeCitations: KnowledgeCitationsSchema };
export const KnowledgeResultSchema = CurrentResultSchema.extend(citationFields);
export const TechnicalReviewWriterResultSchema = KnowledgeResultSchema.extend({
    expectedReviewInputs: z.array(declaredReviewInputSchema).max(8),
});

export const TechnicalReviewResultSchema = KnowledgeResultSchema.extend({
    citedInputIds: z.array(z.string().min(1).max(200)).max(32),
});

export const KnowledgeQAResultSchema = OfficeQAResultSchema.extend(citationFields);

// The read-only release-marker correction proposes replacement messages for authorized full SHAs.
const correctionFields = { messages: z.array(z.object({
    sha: z.string().regex(/^[a-f0-9]{40}$/), message: z.string().min(1),
}).strict()).max(100) };
export const ReleaseMarkerCorrectionResultSchema = CurrentResultSchema.extend(correctionFields);
export type ReleaseMarkerCorrectionResult = z.infer<typeof ReleaseMarkerCorrectionResultSchema>;

// A saved artifact belongs to one schema generation. Preserve absent keys for native-result proof.
const SavedResult = ReleaseWaitResult.extend({
    findings: z.union([CurrentResultSchema.shape.findings, HistoricalFinding.array()]),
});
const HistoricalQAResult = ReleaseWaitResult.extend({ qa: OfficeQAReportSchema.nullable() });
export const ResultSchema = z.union([
    TechnicalReviewResultSchema, TechnicalReviewWriterResultSchema,
    KnowledgeQAResultSchema, OfficeQAResultSchema, HistoricalQAResult.extend(citationFields), HistoricalQAResult,
    SavedResult.extend(citationFields), SavedResult,
    FreshResultSchema, LegacyResultSchema, SavedResult.extend(correctionFields),
]);
