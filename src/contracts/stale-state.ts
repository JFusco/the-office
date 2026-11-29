import { z } from 'zod';

/**
 * A stale-state settlement the repair runner proposes for one incident (Overseer phase 8). For
 * every open subject it names one of three existing local settlements and the exact records that
 * settlement covers. The Office recomputes every record from its own stores and refuses any
 * difference; a proposal grants nothing by itself, and nothing it settles is sent anywhere.
 */
export const SETTLEMENT_MAPPINGS = ['supersede-slack-delivery', 'reconcile-conversation', 'retire-incomplete-history'] as const;
export type SettlementMapping = typeof SETTLEMENT_MAPPINGS[number];

/** The most subjects one settlement covers: the evidence packet carries at most fifty. */
export const SETTLEMENT_SUBJECTS = 50;
export const SETTLEMENT_REASON = 4000;
/** The settlement's own event IDs. The generic event route refuses every `inc-` ID, so only the settlement route can write one. */
export const SETTLEMENT_EVENT_ID = /^inc-settlement:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

const hash = z.string().regex(/^[0-9a-f]{64}$/, 'a lowercase SHA-256');
const id = z.string().min(1).max(240);
const unique = <T>(values: readonly T[]) => new Set(values.map(value => JSON.stringify(value))).size === values.length;
const sorted = (values: readonly string[]) => values.every((value, index) => index === 0 || values[index - 1] < value);

/**
 * Every uncertain delivery of the subject's request, each with the one newer confirmed delivery
 * whose human request names it (`slackReplacement.originalDeliveryId`). Fingerprints are
 * `slackFingerprint`; `context` is `replacementContext`. Ordered by original ID.
 */
export const SlackRecordsSchema = z.strictObject({
    supersessions: z.array(z.strictObject({
        original: z.strictObject({ id, fingerprint: hash }),
        replacement: z.strictObject({ id, fingerprint: hash }),
        request: z.strictObject({ id }),
        context: hash,
    })).min(1).max(10)
        .refine(rows => sorted(rows.map(row => row.original.id)), 'originals in ID order, each once')
        .refine(rows => unique(rows.map(row => row.replacement.id)), 'each replacement once'),
});
const message = z.strictObject({ project: id, id, digest: hash });
/** The failed human message, its one later answered retry and that retry's one answered reply, each by the digest of its source fields. */
export const ConversationRecordsSchema = z.strictObject({ original: message, retry: message, reply: message });
/** The subject's own historical record, by `historicalRecordDigest`, and the explicit disposition. */
export const HistoryRecordsSchema = z.strictObject({
    disposition: z.literal('incomplete-history'),
    target: z.strictObject({ kind: z.enum(['maintenance', 'investigation']), id, sha256: hash }),
});
export type SlackRecords = z.infer<typeof SlackRecordsSchema>;
export type ConversationRecords = z.infer<typeof ConversationRecordsSchema>;
export type HistoryRecords = z.infer<typeof HistoryRecordsSchema>;

const subject = { subject: z.string().min(1).max(400), digest: hash };
export const SubjectSettlementSchema = z.discriminatedUnion('mapping', [
    z.strictObject({ ...subject, mapping: z.literal('supersede-slack-delivery'), records: SlackRecordsSchema }),
    z.strictObject({ ...subject, mapping: z.literal('reconcile-conversation'), records: ConversationRecordsSchema }),
    z.strictObject({ ...subject, mapping: z.literal('retire-incomplete-history'), records: HistoryRecordsSchema }),
]);
export type SubjectSettlement = z.infer<typeof SubjectSettlementSchema>;

/**
 * What the runner's corroboration rested on: the frozen input's identity, the two launches in
 * order (triage, then the blind opinion) and the verified release the input was frozen from. The
 * Office checks the release against its own packet; the rest is audit evidence and decides nothing.
 */
export const SettlementBasisSchema = z.strictObject({
    inputIdentity: hash,
    reservations: z.tuple([id, id]).refine(([a, b]) => a !== b, 'two distinct launches'),
    release: z.strictObject({ commit: z.string().regex(/^[0-9a-f]{40}$/), manifestDigest: hash }),
});
export type SettlementBasis = z.infer<typeof SettlementBasisSchema>;

export const SettlementProposalSchema = z.strictObject({
    eventId: z.string().regex(SETTLEMENT_EVENT_ID, 'an inc-settlement:<uuid> event ID'),
    expectedRevision: z.number().int().min(1),
    /** The digest of the evidence packet the proposal was formed on. */
    packet: hash,
    reason: z.string().min(1).max(SETTLEMENT_REASON).refine(reason => reason.trim().length > 0, 'not blank'),
    basis: SettlementBasisSchema,
    settlements: z.array(SubjectSettlementSchema).min(1).max(SETTLEMENT_SUBJECTS)
        .refine(entries => sorted(entries.map(entry => entry.subject)), 'subjects in key order, each once'),
});
export type SettlementProposal = z.infer<typeof SettlementProposalSchema>;

/** The receipt a record settled for an incident carries: who settled it, for which incident and event, and the digest of the whole settlement. */
export interface SettlementActor { kind: 'overseer'; incident: string; event: string; settlement: string }

/** What the Office would accept for one open subject now: its exact records, or why it has none. */
export type SettlementCandidate = { subject: string; digest: string } & (
    | { mapping: 'supersede-slack-delivery'; records: SlackRecords }
    | { mapping: 'reconcile-conversation'; records: ConversationRecords }
    | { mapping: 'retire-incomplete-history'; records: HistoryRecords }
    | { unsupported: string });

/** The Office's reading for one incident, every open subject in key order: a reading only, it grants and records nothing. */
export interface SettlementCandidates { incident: string; revision: number; packet: string; subjects: SettlementCandidate[] }

const candidate = z.union([
    SubjectSettlementSchema,
    z.strictObject({ ...subject, unsupported: z.string().min(1).max(2000) }),
]);
/** The candidate response as the runner reads it back from the Office. */
export const SettlementCandidatesSchema = z.strictObject({
    incident: z.string().regex(/^inc-[0-9a-f]{16}$/),
    revision: z.number().int().min(1),
    packet: hash,
    subjects: z.array(candidate).max(1000).refine(rows => sorted(rows.map(row => row.subject)), 'subjects in key order, each once'),
});
