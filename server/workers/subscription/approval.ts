import { studySet, type Review } from './review/selection';
import { randomBytes } from 'node:crypto';
import { createInterface } from 'node:readline/promises';
import type { Provider } from '../../telemetry/subscription/boundary';

// Native login status cannot verify spending controls. Check them at startup.
export function challenge(provider: Provider, nonce: string, checkUsage: boolean) {
    if (checkUsage === false) return {
        instruction: 'Continue only with the same account and settings.',
        answer: 'Run once, ' + nonce,
    };
    const [screen, conditions] = provider === 'codex'
        ? ['https://chatgpt.com/settings/usage', 'ChatGPT Pro 500, included usage left, zero credits, automatic reload off']
        : ['https://claude.ai/settings/usage', 'Claude Ultra, included usage left, usage credits off'];
    return {
        instruction: 'Check the CLI account at ' + screen + '. Verify personal use, the settings below and no custom routing.',
        answer: conditions + ', ' + nonce,
    };
}

export async function confirmRequest(provider: Provider, signal: AbortSignal, checkUsage: boolean, review?: Review) {
    const { stdin: input, stdout: output } = process;
    if (!input.isTTY || !output.isTTY) return false;
    const set = review?.recovery && studySet(review.recovery.study);
    const { instruction, answer } = challenge(provider, randomBytes(4).toString('hex'), checkUsage);
    const terminal = createInterface({ input, output });
    try {
        const response = await terminal.question([
            'One manual, tool-free ' + provider + ' request.',
            ...(review ? ['Fixed synthetic review ' + review.id + ' (' + review.approach + '). One selection only.'] : []),
            ...(review?.run ? ['One attempt in Claude comparison ' + review.run + '. A verified format failure consumes this position.'] : []),
            ...(set === 'multi-file'
                ? ['Multi-file case set. Use this study only for cases M01 through M10.'] : []),
            ...(set === 'harder'
                ? ['Harder case set. Use this study only for cases H01 through H10.'] : []),
            ...(review?.recovery?.isolatedCodex ? ['Using the isolated Codex login.'] : []),
            ...(review?.recovery ? [
                'Recovery study ' + review.recovery.study + '. ' + (review.recovery.attempt === 'retry'
                    ? 'One additional request. The original failure stays in the first score. No further retry.'
                    : 'One first attempt. Starting it expires any prior retry offer.'),
            ] : []),
            ...(review && provider === 'claude'
                ? ['Office saves a rejected final answer and expected lines locally in the pilot directory.'] : []),
            instruction, 'If unsure or at a limit, press Return to stop.',
            'Type the entire line to approve this request within 60 seconds.', answer, '> ',
        ].join('\n'), { signal });
        return response === answer;
    } finally { terminal.close(); }
}
