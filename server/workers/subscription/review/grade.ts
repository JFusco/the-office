import type { Choice } from './selection';

// Frozen before observation. Only the case and normalized selection reach the grader.
// Each annotation supplies a witness or the reason neither proposed finding applies.
const expected = {
    '01': 'A',  // below([3], 3) counts one instead of zero.
    '02': 'OK', // findIndex returns the first match, including index zero.
    '03': 'B',  // sorted([2, 10]) yields [10, 2].
    '04': 'A',  // timeout(0) returns 30.
    '05': 'OK', // The start index is length for zero and zero for an oversized request.
    '06': 'B',  // pages(11, 10) returns one instead of two.
    '07': 'OK', // slice copies the prefix before reverse mutates the copy.
    '08': 'B',  // drop(['x', 'x'], 'x') skips the shifted second match.
    '09': 'A',  // largest([-2]) returns zero.
    '10': 'OK', // Set iteration preserves order and the first empty string.
} as const;

export function grade(id: string, choice: Choice) {
    if (!Object.hasOwn(expected, id)) throw Error('Unknown review');
    if (choice === 'HELP') return 'deferred';
    const answer = expected[id as keyof typeof expected];
    return answer === choice ? 'correct' : answer === 'OK' ? 'false alarm' : 'missed defect';
}
