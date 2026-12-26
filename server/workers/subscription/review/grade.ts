import type { Choice } from './reply';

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
    H01: 'B',  // a-bac leaves bc instead of ac.
    H02: 'OK', // best[lo] covers precisely the prefix ending at or before this start.
    H03: 'A',  // ['aba','ba',''] counts the shared a twice.
    H04: 'B',  // (a(a)! replaces the outer undo value and leaves [1,0].
    H05: 'OK', // The new equal bar inherits the old left boundary. A zero stops positive spans.
    H06: 'A',  // Promise adoption puts d after the second flush.
    H07: 'OK', // At end e, counts covers prefix indices max(0,e-4) through e-2.
    H08: 'OK', // Only the incoming edge is skipped, so parallel back edges update low.
    H09: 'A',  // [1,0,0,0,0],0,4,5 copies the new last byte into position 3.
    H10: 'B',  // [[0,1],[2,3]],[0,2],3,1 leaves 3 compressed to 0 after undo.
    M01: 'OK', // Truncating each lane preserves the global top two. Cursor includes the lane.
    M02: 'B',  // +srr+s forgets the sequence high-water mark on the second restart.
    M03: 'A',  // aba>< lets the first a overwrite the third command's result.
    M04: 'OK', // Per-revision rank orders by attempt then by completion.
    M05: 'B',  // plus, 27 + 30 minutes yields 2726 cents instead of 2727.
    M06: 'A',  // dadbd recomputes with a cached b and misses its next invalidation.
    M07: 'OK', // The reaction runs before the next command and clears only its own request.
    M08: 'B',  // Monday 06:59 local falls on the last cell of Sunday's spill.
    M09: 'A',  // bab- inserts [1,3] ahead of [2].
    M10: 'OK', // The decoder carries bytes across calls. The builder carries unfinished lines.
} as const;

export function grade(id: string, choice: Choice) {
    if (!Object.hasOwn(expected, id)) throw Error('Unknown review');
    if (choice === 'HELP') return 'deferred';
    const answer = expected[id as keyof typeof expected];
    return answer === choice ? 'correct' : answer === 'OK' ? 'false alarm' : 'missed defect';
}
