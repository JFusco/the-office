import { describe, expect, it } from 'vitest';
import { prompt, cases } from '../../../../../server/workers/subscription/review/cases';
import { choice } from '../../../../../server/workers/subscription/review/reply';

const tag = 'abcde0123456789abcdef012';

describe.each(['claude', 'codex'] as const)('%s fixed replies', provider => {
    it.each(cases)('offers all choices and varies only the checklist for %s', id => {
        const first = prompt(provider, id, 'native', tag);
        const second = prompt(provider, id, 'checklist', tag);
        expect(second.split('\n').filter(line => !line.startsWith('Privately test')).join('\n')).toBe(first);
        expect(second).not.toBe(first);
        expect(first).toContain('Use no tools.');
        expect(first).not.toContain('CHOICE');
        expect(first).not.toContain('Privately test');

        const answers = [tag + '-A', tag + '-B', tag + '-OK', tag + '-HELP'];
        const replies = first.split('\n').slice(-4);
        expect(replies).toEqual(provider === 'claude' ? answers : answers.map(answer => JSON.stringify({ answer })));
        expect(replies.map(reply => choice(provider, tag, reply))).toEqual(['A', 'B', 'OK', 'HELP']);
    });
});

it('accepts only a complete Claude line for the current request', () => {
    const line = tag + '-OK';
    for (const raw of [
        ' ' + line, line + '\t', line + '\n', line + '\r\n', line + '\u2028', line + '\u200b',
        '~~~\n' + line + '\n~~~', line + '\n' + line, line + '\0', line.replace('-', '–'),
        line.toUpperCase(), JSON.stringify({ answer: line }), 'OK', tag + '-C', '0'.repeat(24) + '-OK',
    ]) expect(() => choice('claude', tag, raw)).toThrow();
});
