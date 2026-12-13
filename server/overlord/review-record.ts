import { z } from 'zod';
import { digest as receiptDigest, sha } from '../store/readback-evidence';
import { digest } from './repair-case';

export const verdict = z.strictObject({ approved: z.boolean(), displayOnly: z.boolean(), fingerprint: z.string(), reason: z.string().max(500) });
export type ReviewStep = 'preflight' | 'approve';

export interface ReviewRecord {
    decisionId: string; head: string; fingerprint: string; sessionHash: string;
    result: string; comparison?: string;
    outcome: 'approved' | 'refused' | 'scope' | 'fingerprint' | 'session';
}

/** A private observation of a reply, never the authority to execute or publish. */
export function reviewRecord(input: { id: string; head: string; fingerprint: string; comparison?: object; sessions: ReadonlySet<string> },
    answer: { session: string; result: unknown }): ReviewRecord {
    const { id, head, fingerprint, comparison, sessions } = input;
    const decision = verdict.parse(answer.result);
    const outcome = !answer.session.trim() || sessions.has(answer.session) ? 'session'
        : decision.fingerprint !== fingerprint ? 'fingerprint'
        : !decision.approved ? 'refused' : !decision.displayOnly ? 'scope' : 'approved';
    return { decisionId: id, head, fingerprint, sessionHash: sha(answer.session), result: receiptDigest(answer.result),
        ...(comparison ? { comparison: digest(comparison) } : {}), outcome };
}
