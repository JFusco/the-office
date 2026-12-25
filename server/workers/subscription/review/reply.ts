import { z } from 'zod';
import type { Provider } from '../../../telemetry/subscription/boundary';

export const reviewChoice = z.enum(['A', 'B', 'OK', 'HELP']);
export type Choice = z.infer<typeof reviewChoice>;

// Only the exact uppercase labels are choices. Ordinary words such as
// "a" and "help" are prose. Never infer a selection from the explanation.
const choiceWord = new RegExp('\\b(' + reviewChoice.options.join('|') + ')\\b');
const explanation = z.string().max(160).regex(/^[A-Za-z][A-Za-z0-9 .,;:!?()'-]*$/)
    .refine(line => !line.endsWith(' ') && !choiceWord.test(line) && !/[a-f0-9]{24}/i.test(line));

// Choose the contract from the admitted client. Never try a second decoder.
const format = {
    claude: {
        instruction: [
            'Copy exactly one line below as your final line. Prefer that line alone.',
            'Optional explanation before it: one plain ASCII line up to 160 characters, then a newline and at most one blank line.',
            "Start with a letter. Use letters, digits, spaces and . , ; : ! ? ( ) ' - only. No codes, Markdown or trailing whitespace.",
            `Do not use the standalone uppercase words ${reviewChoice.options.join(', ')} in the explanation, even to start a sentence.`,
        ].join(' '),
        render: (answer: string) => answer,
        pattern: /^(?:(?<reason>[^\n]+)\n\n?)?(?<code>[a-f0-9]+)-(?<key>[A-Za-z0-9]+)$/,
    },
    codex: {
        instruction: 'Copy exactly one of these four lines as your entire reply. Keep the code unchanged. No Markdown.',
        render: (answer: string) => JSON.stringify({ answer }),
        pattern: /^[ \t\r\n]*\{[ \t\r\n]*"answer"[ \t\r\n]*:[ \t\r\n]*"(?<code>[a-f0-9]+)-(?<key>[A-Za-z0-9]+)"[ \t\r\n]*\}[ \t\r\n]*$/,
    },
};

export function offeredReplies(provider: Provider, tag: string) {
    return reviewChoice.options.map(key => format[provider].render(tag + '-' + key));
}

export function replyLines(provider: Provider, tag: string) {
    return [format[provider].instruction, ...offeredReplies(provider, tag)];
}

// Verify only the response contract. A wrong but valid finding is an
// observation, not an excuse to repeat a request. Accuracy is scored offline.
export type ReviewCheck = 'review reply format' | 'review request code' | 'review choice';

export function choice(provider: Provider, tag: string, result: string,
    rejected?: (step: ReviewCheck) => void): Choice {
    function reject(step: ReviewCheck): never {
        rejected?.(step);
        throw Error('Invalid ' + step);
    }
    const fields = format[provider].pattern.exec(result)?.groups;
    if (!fields || (fields.reason !== undefined && !explanation.safeParse(fields.reason).success))
        return reject('review reply format');
    if (fields.code.length !== 24 || fields.code !== tag) return reject('review request code');
    const key = reviewChoice.safeParse(fields.key);
    if (!key.success) return reject('review choice');
    return key.data;
}
