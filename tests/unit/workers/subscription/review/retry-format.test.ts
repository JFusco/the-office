import { expect, it } from 'vitest';
import { choice, offeredReplies } from '../../../../../server/workers/subscription/review/reply';
import { retryableFormat } from '../../../../../server/workers/subscription/review/retry-format';

const tag = '0123456789abcdef01234567';
const other = 'f'.repeat(24);
const fence = (line: string) => '```json\n' + line + '\n```';

it.each(['claude', 'codex'] as const)('classifies only a whole rejected %s presentation', provider => {
    for (const line of offeredReplies(provider, tag)) {
        const eligible = provider === 'claude' ? line + '\n' : fence(line);
        expect(() => choice(provider, tag, eligible)).toThrow('review reply format');
        expect(retryableFormat(provider, tag, eligible)).toBe(true);
        expect(retryableFormat(provider, tag, line)).toBe(false);
        for (const text of [
            ' ' + eligible, eligible + '\n', eligible + ' ', eligible + eligible,
            eligible.replace(tag, other), eligible.replace(tag, tag.slice(1)),
            eligible.replace(/-(A|B|OK|HELP)/, '-UNKNOWN'), 'Reason\n' + eligible,
            other + '-A\n' + eligible, eligible.replace('\n', '\r\n'), eligible + '\0',
        ]) expect(retryableFormat(provider, tag, text)).toBe(false);
        expect(retryableFormat(provider, tag.slice(1), eligible.replace(tag, tag.slice(1)))).toBe(false);
    }
});

it('does not unwrap, trim, repair or change clients to match a reply', () => {
    const plain = tag + '-A';
    const json = JSON.stringify({ answer: plain });
    expect(choice('codex', tag, json + '\n')).toBe('A');
    expect(choice('claude', tag, 'Reason\n' + plain)).toBe('A');
    for (const text of [
        json + '\n', fence(plain), fence(' ' + json), 'Reason\n' + plain,
        fence('{"answer":"' + plain + '","answer":"' + plain + '"}'),
        fence('{"answer":"' + plain + '","extra":true}'),
        fence(json.replace('answer', 'ans\\u0077er')), fence(json).replace('json', 'JSON'),
    ]) {
        expect(retryableFormat('codex', tag, text)).toBe(false);
        expect(retryableFormat('claude', tag, text)).toBe(false);
    }
});
