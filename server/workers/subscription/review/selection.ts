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
export function choice(tag: string, result: string): Choice {
    const match = /^[ \t\r\n]*\{[ \t\r\n]*"answer"[ \t\r\n]*:[ \t\r\n]*"([a-f0-9]{24})-(A|B|OK|HELP)"[ \t\r\n]*\}[ \t\r\n]*$/.exec(result);
    if (!match || match[1] !== tag) throw Error('Invalid review selection');
    return match[2] as Choice;
}
