import type { Provider } from '../../../telemetry/subscription/boundary';

const choices = ['A', 'B', 'OK', 'HELP'] as const;
export type Choice = typeof choices[number];

// Choose the contract from the admitted client. Never try a second decoder.
const format = {
    claude: {
        instruction: 'Reply with exactly one line below. Copy the entire line without spaces, Markdown or explanation.',
        render: (answer: string) => answer,
        pattern: /^([a-f0-9]+)-([A-Za-z0-9]+)$/,
    },
    codex: {
        instruction: 'Copy exactly one of these four lines as your entire reply. Keep the code unchanged. No Markdown.',
        render: (answer: string) => JSON.stringify({ answer }),
        pattern: /^[ \t\r\n]*\{[ \t\r\n]*"answer"[ \t\r\n]*:[ \t\r\n]*"([a-f0-9]+)-([A-Za-z0-9]+)"[ \t\r\n]*\}[ \t\r\n]*$/,
    },
};

export function offeredReplies(provider: Provider, tag: string) {
    return choices.map(key => format[provider].render(tag + '-' + key));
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
    const match = format[provider].pattern.exec(result);
    if (!match) return reject('review reply format');
    if (match[1].length !== 24 || match[1] !== tag) return reject('review request code');
    const key = choices.find(value => value === match[2]);
    if (!key) return reject('review choice');
    return key;
}
