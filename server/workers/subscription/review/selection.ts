import { cases, type Approach } from './cases';

export interface Review { id: string; approach: Approach }
export type Choice = 'A' | 'B' | 'OK' | 'HELP';

// No free-form task, prompt, directory, settings or file arguments.
export function selection(args: string[]): Review | undefined {
    const [flag, , id, approach] = args;
    if (args.length !== 4 || flag !== '--enable-review' || !cases.includes(id) ||
        (approach !== 'native' && approach !== 'checklist')) return;
    return { id, approach };
}

// Verify only the response contract. A wrong but valid finding is an
// observation, not an excuse to repeat a request. Accuracy is scored offline.
export type ReviewCheck = 'review reply format' | 'review request code' | 'review choice';

export function choice(tag: string, result: string, checking: (step: ReviewCheck) => void = () => {}): Choice {
    checking('review reply format');
    const match = /^[ \t\r\n]*\{[ \t\r\n]*"answer"[ \t\r\n]*:[ \t\r\n]*"([a-f0-9]+)-([A-Za-z0-9]+)"[ \t\r\n]*\}[ \t\r\n]*$/.exec(result);
    if (!match) throw Error('Invalid review reply');

    checking('review request code');
    if (match[1].length !== 24 || match[1] !== tag) throw Error('Incorrect review code');

    checking('review choice');
    const key = match[2];
    if (key !== 'A' && key !== 'B' && key !== 'OK' && key !== 'HELP') throw Error('Invalid review choice');
    return key;
}
