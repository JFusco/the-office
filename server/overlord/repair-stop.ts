import type { ReviewStep } from './review-record';

const explanations = {
    refused: 'The reviewer declined the change.',
    scope: 'The reviewer did not confirm a display-only change.',
    fingerprint: 'The review fingerprint did not match the proposed change.',
    session: 'A fresh independent review session could not be verified.',
    evidence: 'The original display comparison could not be verified.',
    response: 'No qualified review response could be confirmed.',
    ownership: 'Office ownership, source or publication eligibility could not be reverified.',
    source: 'The Office source release changed.',
    instance: 'The Office instance changed.',
    expired: 'The repair changed or expired.',
    workspace: 'The isolated candidate checkout could not be prepared.',
    validation: 'The isolated candidate build or validation did not complete.',
    proposal: 'Unexpected display correction or regression.',
} as const;

/** Only closed, locally defined descriptions may reach the operator. */
export class RepairStop extends Error {
    constructor(readonly code: keyof typeof explanations, readonly step?: ReviewStep) {
        super(explanations[code]);
    }
}

export function holdReason(error: unknown) {
    if (!(error instanceof RepairStop)) return 'Inspect the model decision, scope, access and independent checks before proceeding.';
    const stage = error.step === 'preflight' ? 'Proposal review. ' : error.step === 'approve' ? 'Candidate review. ' : '';
    return stage + explanations[error.code];
}
