import { z } from 'zod';
import type { Provider } from '../../../telemetry/subscription/boundary';

export const reviewChoice = z.enum(['A', 'B', 'OK', 'HELP']);
export type Choice = z.infer<typeof reviewChoice>;

// Only the exact uppercase labels are choices. Ordinary words such as
// "a" and "help" are prose. Never infer a selection from the explanation.
const choiceWord = new RegExp('\\b(' + reviewChoice.options.join('|') + ')\\b');
// Markdown underscores can surround a competing code. Only adjoining letters
// and digits prevent a short code from standing on its own.
const codedChoice = /(?<![A-Za-z0-9])[a-fA-F0-9]+-[A-Z][A-Z0-9]*(?![A-Za-z0-9])/g;
const explanation = z.string().max(160).regex(/^[A-Za-z][\x20-\x7e]*$/)
    .refine(line => !line.endsWith(' ') && !choiceWord.test(line) && !/[a-f0-9]{24}/i.test(line));

// Choose the contract from the admitted client. Never try a second decoder.
const format = {
    claude: {
        instruction: 'Return exactly one line from the four below. Copy it verbatim. No explanation, formatting or extra text.',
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

export class InvalidReply extends Error {
    constructor(readonly step: ReviewCheck) { super('Invalid ' + step); }
}

// Short codes count as answers on their own line or in an explicit answer
// field, regardless of the label. Within prose, require an uppercase label.
const codedLine = /^[^A-Za-z0-9\r\n\u2028\u2029]*[a-f0-9]+-[A-Za-z0-9]+[^A-Za-z0-9\r\n\u2028\u2029]*$/gim;
// Keep the field and its value on one line. A lead-in ending in
// "answer:" before the actual offered line is ordinary prose.
const answerField = /(?<![A-Za-z0-9])answer[^A-Za-z0-9\r\n]*[:=][^A-Za-z0-9\r\n]*[a-f0-9]+-[A-Za-z0-9]+/i;

export function hasSingleCodedAnswer(answer: string) {
    return answer.match(codedLine)?.length === 1 && answer.match(codedChoice)?.length === 1 &&
        !answerField.test(answer);
}

// Failure classification only. Do not take a selection from malformed
// text. Require one current offered line at the end, with no competing
// request token anywhere, including in a malformed explanation.
export function boundFormatFailure(tag: string, answer: string, expected: readonly string[]) {
    const tokens = answer.match(/[a-f0-9]{24,}/gi);
    if (tokens?.length !== 1 || tokens[0] !== tag) return false;
    if (!hasSingleCodedAnswer(answer)) return false;
    const end = /(?:^|\n)[ \t]*([a-f0-9]{24}-[A-Za-z0-9]+)[ \t]*(?:\r?\n)*$/.exec(answer);
    return !!end && expected.includes(end[1]);
}

export function choice(provider: Provider, tag: string, result: string): Choice {
    const fields = format[provider].pattern.exec(result)?.groups;
    if (!fields || (fields.reason !== undefined && !explanation.safeParse(fields.reason).success))
        throw new InvalidReply('review reply format');
    if (fields.code.length !== 24 || fields.code !== tag) throw new InvalidReply('review request code');
    const key = reviewChoice.safeParse(fields.key);
    if (!key.success) throw new InvalidReply('review choice');
    return key.data;
}
