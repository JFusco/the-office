import { describe, expect, it } from 'vitest';
import { prompt, cases, harderCases } from '../../../../../server/workers/subscription/review/cases';
import { multiFileCases } from '../../../../../server/workers/subscription/review/multi-file/reviews';
import { choice } from '../../../../../server/workers/subscription/review/reply';

const tag = 'abcde0123456789abcdef012';

describe.each(['claude', 'codex'] as const)('%s fixed replies', provider => {
    it.each([...cases, ...harderCases, ...multiFileCases])('offers all choices and varies only the checklist for %s', id => {
        const first = prompt(provider, id, 'native', tag);
        const second = prompt(provider, id, 'checklist', tag);
        expect(second.split('\n').filter(line => !line.startsWith('Privately test')).join('\n')).toBe(first);
        expect(second).not.toBe(first);
        expect(first).toContain('Use no tools.');
        const instruction = provider === 'claude'
            ? 'Return exactly one line from the four below. Copy it verbatim. No explanation, formatting or extra text.'
            : 'Copy exactly one of these four lines as your entire reply. Keep the code unchanged. No Markdown.';
        for (const request of [first, second]) {
            expect(request.split('\n').at(-5)).toBe(instruction);
            expect(request).not.toContain('Optional explanation');
        }
        expect(first).not.toContain('CHOICE');
        expect(first).not.toContain('Privately test');

        const answers = [tag + '-A', tag + '-B', tag + '-OK', tag + '-HELP'];
        const replies = first.split('\n').slice(-4);
        expect(replies).toEqual(provider === 'claude' ? answers : answers.map(answer => JSON.stringify({ answer })));
        expect(replies.map(reply => choice(provider, tag, reply))).toEqual(['A', 'B', 'OK', 'HELP']);
    });
});

describe('Claude explanation before the exact last line', () => {
    const line = tag + '-OK';
    it.each(['\n', '\n\n'])('accepts one brief explanation with separator %j', separator => {
        for (const key of ['A', 'B', 'OK', 'HELP']) {
            const answer = tag + '-' + key;
            expect(choice('claude', tag, 'Empty input returns zero.' + separator + answer)).toBe(key);
            expect(choice('claude', tag, 'x'.repeat(160) + separator + answer)).toBe(key);
        }
    });

    it('accepts JavaScript punctuation in an explanation without interpreting it', () => {
        for (const key of ['A', 'B', 'OK', 'HELP']) {
            const answer = tag + '-' + key;
            const reason = 'For [2, 3], xs[0] <= 2 && xs.length !== 0.';
            expect(choice('claude', tag, reason + '\n\n' + answer)).toBe(key);
            expect(() => choice('codex', tag, reason + '\n' + JSON.stringify({ answer }))).toThrow('review reply format');
        }
    });

    it('rejects bracketed labels, embedded codes and invisible bytes even in code examples', () => {
        for (const prefix of [
            'Review [B].', 'Expected "OK".', 'Old [' + tag.toUpperCase() + '].',
            'Value [\x1f].', 'Value [\x7f].', 'Value [\u00a0].',
        ]) expect(() => choice('claude', tag, prefix + '\n' + line)).toThrow('review reply format');
    });

    it('keeps lowercase prose separate from the exact uppercase choice labels', () => {
        const answer = '\n\n' + tag + '-A';
        for (const reason of ['The loop skips a repeated match.', 'Extra checks help.', 'Pick b.', 'Looks ok.'])
            expect(choice('claude', tag, reason + answer)).toBe('A');
        for (const reason of ['A match is skipped.', 'Pick B.', 'I need HELP.', 'Looks OK.'])
            expect(() => choice('claude', tag, reason + answer)).toThrow('review reply format');
        for (const key of ['a', 'b', 'ok', 'help'])
            expect(() => choice('claude', tag, 'Looks ok.\n' + tag + '-' + key)).toThrow('review choice');
    });

    it('rejects ambiguous, hidden, overlong or misplaced text without trimming', () => {
        for (const prefix of [
            '', ' ', ' Leading', 'Trailing ', 'x'.repeat(161), 'One\nTwo', 'One\n\nTwo',
            'One\r', 'One\u2028Two', 'One\u200bTwo', 'One\tTwo', 'One\0Two', 'One\u202eTwo',
            '~~~', '**Reason**', JSON.stringify({ answer: line }), 'Choice B.', 'OK', 'I need HELP.',
            'Prior ' + tag, 'Old ' + 'f'.repeat(24) + '-A', line, tag + '-B',
        ]) expect(() => choice('claude', tag, prefix + '\n' + line), prefix).toThrow('review reply format');
        for (const reply of [
            'Reason.\n\n\n' + line, 'Reason.\n ' + line, 'Reason.\n' + line + '\n', line + '\nReason.',
            'Reason.\n' + line + '\n' + line, 'Reason.\n' + JSON.stringify({ answer: line }),
        ]) expect(() => choice('claude', tag, reply)).toThrow('review reply format');
    });

    it('never uses the Claude format for Codex', () => {
        const reason = 'Both checks pass.\n\n';
        for (const suffix of [line, JSON.stringify({ answer: line })])
            expect(() => choice('codex', tag, reason + suffix)).toThrow('review reply format');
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
