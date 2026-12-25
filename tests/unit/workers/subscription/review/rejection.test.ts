import { describe, expect, it } from 'vitest';
import { chmodSync, existsSync, lstatSync, readFileSync, readdirSync, renameSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fixture } from '../fixture';

function review(provider: 'claude' | 'codex' = 'claude') {
    const f = fixture(provider);
    const { state } = f;
    Object.assign(state.ctx, { review: { id: '06', approach: 'checklist' } });
    const slot = join(state.dir, 'slot');
    return { ...f, slot, file: join(slot, 'rejected-review.json'), tag: state.ctx.tag };
}

describe('local evidence for a held Claude review', () => {
    it.each([
        ['review reply format', 'CODE-A\r\n'],
        ['review reply format', 'Select B.\n\nCODE-A'],
        ['review reply format', 'pre\u200bfix\u001b[2J"\\\t😀\u202eCODE-HELP'],
        ['review request code', '0123-B'],
        ['review choice', 'CODE-OTHER'],
    ])('preserves the exact rejected text for %s (%#)', async (reason, template) => {
        const { state, run, claim, slot, file, tag } = review();
        const answer = template.replace('CODE', tag);
        state.rows[1].message.content[0].text = state.rows[2].result = answer;
        state.rows[1].message.content.unshift({ type:'thinking', thinking:'private synthetic reasoning' });
        expect(await run()).toBe('held');
        expect(state.launches).toHaveLength(1);
        expect(state.holds).toEqual([reason]);
        expect(state.records).toEqual(['saved']);
        expect(claim).toThrow('Outstanding launch');
        expect(lstatSync(file).mode & 0o777).toBe(0o600);
        expect(readdirSync(slot).sort()).toEqual(['manual.sqlite', 'rejected-review.json']);
        const stored = readFileSync(file, 'utf8');
        expect(stored).not.toMatch(/[^\n -~]/);
        expect(JSON.parse(stored)).toEqual({
            case: '06', approach: 'checklist', reason, answer,
            expected: [tag + '-A', tag + '-B', tag + '-OK', tag + '-HELP'],
        });
    });

    it.each([
        ['successful', 'A', []],
        ['explained', 'B', []],
        ['unmatched', 'held', ['Claude response']],
        ['tool', 'held', ['Claude response']],
        ['account change', 'held', ['account confirmation']],
        ['addition', 'completed', []],
        ['wrong sum', 'held', ['exercise answer']],
        ['codex', 'held', ['review choice']],
    ] as const)('does not save a reply for %s', async (scenario, expected, holds) => {
        const { state, run, file, tag } = review(scenario === 'codex' ? 'codex' : 'claude');
        if (scenario === 'addition' || scenario === 'wrong sum') Reflect.deleteProperty(state.ctx, 'review');
        if (scenario === 'wrong sum') {
            const reply = JSON.stringify({ answer: tag + '-51' });
            state.rows[1].message.content[0].text = state.rows[2].result = reply;
        }
        if (scenario === 'unmatched') state.rows[2].result = 'different';
        if (scenario === 'tool') state.rows[1].message.content.unshift({type:'tool_use'});
        if (scenario === 'explained') {
            state.rows[1].message.content[0].text = state.rows[2].result = 'The last page is missing.\n\n' + tag + '-B';
        }
        if (scenario === 'account change' || scenario === 'successful') {
            state.rows[1].message.content[0].text = state.rows[2].result = tag + '-A';
            if (scenario === 'account change') state.onRun = () => { state.login.email = 'changed@example.invalid'; };
        }
        expect(await run()).toBe(expected);
        expect(state.holds).toEqual(holds);
        expect(existsSync(file)).toBe(false);
        expect(state.records).toEqual([]);
    });
    it.each(['existing file', 'symlink', 'pending symlink', 'public directory', 'replaced directory'])(
        'keeps the hold and prior evidence on %s', async fault => {
            const { state, run, file, slot, claim } = review();
            const other = join(state.dir, 'untouched');
            writeFileSync(other, 'original');
            const original = join(state.dir, 'original');
            state.onRun = () => {
                if (fault === 'existing file') writeFileSync(file, 'original');
                if (fault === 'symlink') symlinkSync(other, file);
                if (fault === 'pending symlink') symlinkSync(other, join(slot, 'rejected-review.pending'));
                if (fault === 'public directory') chmodSync(slot, 0o755);
                if (fault === 'replaced directory') {
                    renameSync(slot, original);
                    symlinkSync(original, slot);
                }
            };
            expect(await run()).toBe('held');
            expect(state.holds).toEqual(['review reply format']);
            expect(state.records).toEqual(['unavailable']);
            expect(state.launches).toHaveLength(1);
            expect(readFileSync(other, 'utf8')).toBe('original');
            if (fault === 'existing file' || fault === 'symlink') expect(readFileSync(file, 'utf8')).toBe('original');
            else expect(existsSync(file)).toBe(false);
            if (fault === 'public directory') chmodSync(slot, 0o700);
            if (fault === 'replaced directory') {
                unlinkSync(slot);
                renameSync(original, slot);
            }
            expect(claim).toThrow('Outstanding launch');
        });
});
