import type { CaseSet } from './cases';
import { grade } from './grade';
import { recoveryOrder } from './recovery-order';

function counts() {
    return {
        first: { requests: 0, correct: 0, missed: 0, falseAlarms: 0, deferred: 0, formatFailures: 0, interventions: 0 },
        retries: { requests: 0, recovered: 0, correct: 0, incorrect: 0, deferred: 0, formatFailures: 0 },
    };
}

// Only the offline reader calls this. Never grade a pending dispatch,
// quota refusal or malformed reply, or replace an initial failure.
export function recoveryReport(input: unknown, set: CaseSet = 'original') {
    const { entries, first, retry, stop } = recoveryOrder(input, set);
    const totals = { native: counts(), checklist: counts() };
    for (const { id, approach, attempt, outcome } of entries) {
        const { first, retries } = totals[approach];
        const tally = attempt === 'first' ? first : retries;
        tally.requests++;
        if (outcome === null || outcome === 'limit') continue;
        if (outcome === 'format-invalid' || outcome === 'format-retryable') {
            tally.formatFailures++;
            if (attempt === 'first') first.interventions++;
            continue;
        }

        const result = grade(id, outcome);
        if (attempt === 'retry') {
            retries.recovered++;
            if (result === 'correct') retries.correct++;
            else if (result === 'deferred') retries.deferred++;
            else retries.incorrect++;
        } else if (result === 'correct') first.correct++;
        else {
            first.interventions++;
            if (result === 'deferred') first.deferred++;
            else if (result === 'false alarm') first.falseAlarms++;
            else first.missed++;
        }
    }
    return {
        status: stop ?? (first ? 'in-progress' : 'complete'),
        firstAttemptsComplete: entries.filter(row => row.attempt === 'first' && row.outcome !== null && row.outcome !== 'limit').length === 20,
        retryAvailable: !!retry,
        requests: entries.length, ...totals,
    };
}
