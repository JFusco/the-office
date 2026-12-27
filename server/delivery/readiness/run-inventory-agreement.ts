import { isKnownCheckStatus } from './check-job-agreement';
import { sameProviderInstant } from './provider-instant';

interface RunRead {
    id: number;
    run_attempt: number;
    run_number: number;
    check_suite_id: number;
    created_at: string;
    status: unknown;
    conclusion: unknown;
}

const conclusions = new Set(['success', 'failure', 'neutral', 'cancelled', 'skipped', 'timed_out', 'action_required', 'stale', 'startup_failure']);

function hasKnownRunState({ status, conclusion }: RunRead): boolean {
    if (!isKnownCheckStatus(status)) return false;
    if (status === 'completed') return typeof conclusion === 'string' && conclusions.has(conclusion);
    return conclusion === null;
}

/** The attempt was read first. An older listing or a changed final result cannot prove forward progress. */
export function runInventoryAgreement(attempt: RunRead, listed: RunRead): 'same' | 'moving' | 'conflict' {
    if (attempt.id !== listed.id || attempt.run_attempt !== listed.run_attempt || attempt.run_number !== listed.run_number ||
        attempt.check_suite_id !== listed.check_suite_id || !sameProviderInstant(attempt.created_at, listed.created_at))
        return 'conflict';
    if (!hasKnownRunState(attempt) || !hasKnownRunState(listed)) return 'conflict';
    if (attempt.status === listed.status && attempt.conclusion === listed.conclusion) return 'same';
    if (attempt.status === 'completed') return 'conflict';
    if (listed.status === 'completed') return 'moving';
    if (attempt.status === 'queued' && listed.status === 'in_progress') return 'moving';
    return 'conflict';
}
