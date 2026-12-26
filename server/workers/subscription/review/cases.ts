import type { Provider } from '../../../telemetry/subscription/boundary';
import { harderExcerpts } from './harder-excerpts';
import { multiFileCases, multiFileExcerpt } from './multi-file/reviews';
import { replyLines } from './reply';

// Fixed JavaScript excerpts only. The answer key stays out of the prompt builder.
const excerpts = {
    '01': [
        'Count integers strictly below the cap. Values and cap are small integers.',
        'const below = (xs, cap) => xs.filter(x => x <= cap).length;',
        'Values equal to the cap are counted.', 'An empty input returns one.',
    ],
    '02': [
        'Return the first matching index or -1. Input is a dense array of strings and a string.',
        'const locate = (xs, name) => xs.findIndex(x => x === name);',
        'A match at index zero returns -1.', 'Duplicate matches return the last index.',
    ],
    '03': [
        'Return a numerically ascending copy of an array of small integers. Preserve the input.',
        'const sorted = xs => [...xs].sort();',
        'The original array is reordered.', 'Two-digit values can precede smaller single-digit values.',
    ],
    '04': [
        'Read a nonnegative integer timeout. Use 30 only when the value is null or undefined.',
        'const timeout = value => value || 30;',
        'An explicit zero becomes 30.', 'A null input is returned unchanged.',
    ],
    '05': [
        'Return at most the last n items in original order. n is a nonnegative integer, possibly zero.',
        'const tail = (xs, n) => xs.slice(Math.max(0, xs.length - n));',
        'With n zero, a nonempty input is returned in full.', 'Large n reverses the items.',
    ],
    '06': [
        'Return the number of pages needed for all records. count is 0..1000 and size is 1..100, both integers.',
        'const pages = (count, size) => Math.floor(count / size);',
        'Exact multiples produce one extra page.', 'A final partial page can be lost.',
    ],
    '07': [
        'Return the first three labels in reverse order without altering the input array.',
        'const labels = xs => xs.slice(0, 3).reverse();',
        'The caller sees its array reversed.', 'The last three labels are selected for long inputs.',
    ],
    '08': [
        'Remove all copies of a string from a dense string array. In-place changes are allowed.',
        'function drop(xs, s) { for (let i = 0; i < xs.length; i++) if (xs[i] === s) xs.splice(i, 1); return xs; }',
        'A nonmatching element immediately before a match is deleted.', 'Adjacent matches can leave one copy behind.',
    ],
    '09': [
        'Return the largest reading. Readings are small integers. Use zero only as the empty-array default.',
        'const largest = xs => xs.reduce((best, x) => Math.max(best, x), 0);',
        'All-negative input incorrectly yields zero.', 'Empty input throws.',
    ],
    '10': [
        'Keep the first occurrence of each string, preserving order. Input is a dense string array.',
        'const unique = xs => [...new Set(xs)];',
        'The result is sorted alphabetically.', 'Empty strings disappear.',
    ],
} as const;

export const cases = Object.freeze(Object.keys(excerpts).sort());
export const harderCases = Object.freeze(Object.keys(harderExcerpts).sort());
const sets = { original: cases, harder: harderCases, 'multi-file': multiFileCases } as const;
export type CaseSet = keyof typeof sets;
export function caseIds(set: CaseSet) { return sets[set]; }

function excerpt(id: string) {
    if (cases.includes(id)) return excerpts[id as keyof typeof excerpts];
    if (harderCases.includes(id)) return harderExcerpts[id as keyof typeof harderExcerpts];
    if (multiFileCases.includes(id)) return multiFileExcerpt(id);
    throw Error('Invalid fixed review');
}

export type Approach = 'native' | 'checklist';

export function prompt(provider: Provider, id: string, approach: Approach, tag: string) {
    if (!['native', 'checklist'].includes(approach) || !/^[a-f0-9]{24}$/.test(tag))
        throw Error('Invalid fixed review');
    const [contract, code, first, second] = excerpt(id);
    const instruction = multiFileCases.includes(id)
        ? 'Review the proposed JavaScript modules together against their contract. Use no tools. Each named file shows its complete proposed source. The first file exports run. Use Node.js 24 CommonJS semantics.'
        : 'Review this fixed JavaScript excerpt against its contract. Use no tools.';
    const guidance = approach === 'checklist'
        ? ['Privately test the contract at its boundaries. Look for a counterexample to each finding before choosing.']
        : [];
    return [
        instruction,
        contract, code, 'A. ' + first, 'B. ' + second, ...guidance,
        'Choose A or B if that finding is true, OK if neither is true, or HELP if uncertain.',
        ...replyLines(provider, tag),
    ].join('\n');
}
