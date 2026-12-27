import { isKnownCheckStatus } from './check-job-agreement';
import { sameProviderInstant } from './provider-instant';

interface RunRead {
    id: number;
    run_attempt: number;
    run_number: number;
    check_suite_id: number;
    created_at: string;
    run_started_at?: string;
    status: unknown;
    conclusion: unknown;
}

const conclusions = new Set(['success', 'failure', 'neutral', 'cancelled', 'skipped', 'timed_out', 'action_required', 'stale', 'startup_failure']);

function hasKnownRunState({ status, conclusion }: RunRead): boolean {
    if (!isKnownCheckStatus(status)) return false;
    if (status === 'completed') return typeof conclusion === 'string' && conclusions.has(conclusion);
    return conclusion === null;
}

// On reruns the inventory keeps the workflow creation time. The attempt
// endpoint can instead date its record at the start of the retry.
function clocksAgree(attempt: RunRead, listed: RunRead, first?: RunRead): boolean {
    if (attempt.run_attempt === 1) return sameProviderInstant(attempt.created_at, listed.created_at);
    return !!first && first.run_attempt === 1 && first.id === listed.id &&
        first.run_number === listed.run_number && first.check_suite_id === listed.check_suite_id &&
        sameProviderInstant(first.created_at, listed.created_at) &&
        sameProviderInstant(attempt.run_started_at, listed.run_started_at) &&
        sameProviderInstant(attempt.created_at, attempt.run_started_at) &&
        sameProviderInstant(attempt.created_at, listed.run_started_at) &&
        Date.parse(attempt.created_at) >= Date.parse(first.created_at) &&
        Date.parse(listed.run_started_at!) >= Date.parse(listed.created_at);
}

/** The attempt was read first. An older listing or a changed final result cannot prove forward progress. */
export function runInventoryAgreement(attempt: RunRead, listed: RunRead, first?: RunRead): 'same' | 'moving' | 'conflict' {
    if (attempt.id !== listed.id || attempt.run_attempt !== listed.run_attempt || attempt.run_number !== listed.run_number ||
        attempt.check_suite_id !== listed.check_suite_id || !clocksAgree(attempt, listed, first))
        return 'conflict';
    if (!hasKnownRunState(attempt) || !hasKnownRunState(listed)) return 'conflict';
    if (attempt.status === listed.status && attempt.conclusion === listed.conclusion) return 'same';
    if (attempt.status === 'completed') return 'conflict';
    if (listed.status === 'completed') return 'moving';
    if (attempt.status === 'queued' && listed.status === 'in_progress') return 'moving';
    return 'conflict';
}
