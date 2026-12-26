import { studySet, type Review } from './review/selection';
import { randomBytes } from 'node:crypto';
import { createInterface } from 'node:readline/promises';
import type { Provider } from '../../telemetry/subscription/boundary';

// Neither login command reports all spending switches. Require an operator at the
// terminal to check the provider screen for this specific attempt. Never cache it.
export function challenge(provider: Provider, nonce: string) {
    const conditions = provider === 'codex'
        ? ['ChatGPT Pro 500', 'included usage left', 'zero credits', 'automatic reload off']
        : ['Claude Ultra', 'included usage left', 'usage credits off'];
    return conditions.concat(nonce).join(', ');
}

export async function confirmSettings(provider: Provider, signal: AbortSignal, review?: Review) {
    const { stdin: input, stdout: output } = process;
    if (!input.isTTY || !output.isTTY) return false;
    const set = review?.recovery && studySet(review.recovery.study);
    const screen = provider === 'codex' ? 'https://chatgpt.com/settings/usage' : 'https://claude.ai/settings/usage';
    const answer = challenge(provider, randomBytes(4).toString('hex'));
    const terminal = createInterface({ input, output });
    try {
        const response = await terminal.question([
            'One manual, tool-free ' + provider + ' request. Check the account signed into this CLI at ' + screen + '.',
            ...(review ? ['Fixed synthetic review ' + review.id + ' (' + review.approach + '). One selection only.'] : []),
            ...(review?.run ? ['One attempt in Claude comparison ' + review.run + '. A verified format failure consumes this position.'] : []),
            ...(set === 'multi-file'
                ? ['Multi-file case set. Use this study only for cases M01 through M10.'] : []),
            ...(set === 'harder'
                ? ['Harder case set. Use this study only for cases H01 through H10.'] : []),
            ...(review?.recovery?.isolatedCodex
                ? ['Isolated Codex login. Check the personal account signed into this pilot home.'] : []),
            ...(review?.recovery ? [
                'Recovery study ' + review.recovery.study + '. ' + (review.recovery.attempt === 'retry'
                    ? 'One additional request. The original failure stays in the first score. No further retry.'
                    : 'One first attempt. Starting it expires any prior retry offer.'),
            ] : []),
            ...(review && provider === 'claude'
                ? ['Office saves a rejected final answer and expected lines locally in the pilot directory.'] : []),
            'Continue only if you verified the same personal account, all conditions below and no custom routing.',
            'Keep those settings unchanged. If unsure or at a limit, press Return to stop.',
            'Type the entire line to approve this request within 60 seconds.', answer, '> ',
        ].join('\n'), { signal });
        return response === answer;
    } finally { terminal.close(); }
}
