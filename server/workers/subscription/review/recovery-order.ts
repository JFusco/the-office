import { z } from 'zod';
import { caseIds, type Approach, type CaseSet } from './cases';
import { reviewChoice } from './reply';

export const recoveryAttempt = z.enum(['first', 'retry']);
export const recoveryOutcome = reviewChoice.or(z.enum(['format-invalid', 'format-retryable', 'limit']));
const entry = z.strictObject({
    id: z.string(), approach: z.enum(['native', 'checklist']),
    attempt: recoveryAttempt, outcome: recoveryOutcome.nullable(),
});
export type RecoveryEntry = z.infer<typeof entry>;

interface Position { id: string; approach: Approach }
type Stop = 'held' | 'limit' | 'retry-failed';

function firstAt(index: number, ids: readonly string[]): Position | undefined {
    const pair = Math.floor(index / 2);
    if (pair >= ids.length) return;
    return { id: ids[pair], approach: (pair + index) % 2 === 0 ? 'native' : 'checklist' };
}

// Replay in dispatch order. Starting the next case or approach permanently
// declines the previous offer. Reading the history never consults the key.
export function recoveryOrder(input: unknown, set: CaseSet = 'original') {
    const ids = caseIds(set);
    const entries = z.array(entry).max(40).parse(input);
    let firsts = 0;
    let retry: Position | undefined;
    let stop: Stop | undefined;
    for (const { id, approach, attempt, outcome } of entries) {
        const wanted = attempt === 'first' ? firstAt(firsts, ids) : retry;
        if (stop || !wanted || wanted.id !== id || wanted.approach !== approach)
            throw Error('Unexpected recovery position');
        if (attempt === 'first') firsts++;
        retry = undefined;
        if (outcome === null) stop = 'held';
        else if (outcome === 'limit') stop = 'limit';
        else if (outcome === 'format-invalid' || outcome === 'format-retryable') {
            if (attempt === 'retry') stop = 'retry-failed';
            else if (outcome === 'format-retryable') retry = { id, approach };
        }
    }
    const first = stop ? undefined : firstAt(firsts, ids);
    return { entries, first, retry, stop };
}
