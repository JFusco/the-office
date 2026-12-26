import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { expect, it } from 'vitest';
import { fixture } from '../fixture';
import { harderCases, prompt } from '../../../../../server/workers/subscription/review/cases';
import { harderExcerpts } from '../../../../../server/workers/subscription/review/harder-excerpts';
import { multiFileCases, reviews } from '../../../../../server/workers/subscription/review/multi-file/reviews';
import { readRecovery } from '../../../../../server/workers/subscription/review/read-recovery';
import { selection } from '../../../../../server/workers/subscription/review/selection';

const suffix = 'af'.repeat(16);
const study = 'r6h-' + suffix, original = 'r6-' + suffix;
const multi = 'r6m-' + suffix;
const ids = ['H01', 'H02', 'H03', 'H04', 'H05', 'H06', 'H07', 'H08', 'H09', 'H10'];

it('binds harder cases only to the harder recovery namespace', () => {
    expect(harderCases).toEqual(ids);
    const hard = ['--enable-review', 'claude', 'H01', 'native'];
    for (const args of [hard, [...hard, '--run', suffix], [...hard, '--recovery', original, 'first'],
        [...hard, '--isolated-recovery', study, 'first'], [...hard, '--recovery', study + '\n', 'first']])
        expect(selection(args)).toBeUndefined();
    for (const id of ['01', 'H1', 'h01', 'H11', 'H00'])
        expect(selection(['--enable-review', 'codex', id, 'native', '--recovery', study, 'first'])).toBeUndefined();
});

it('requires distinct multi-file recovery positions even for matching study suffixes', () => {
    expect(multiFileCases).toEqual(ids.map(id => id.replace('H', 'M')));
    const args = ['--enable-review', 'claude', 'M01', 'native'];
    for (const invalid of [args, [...args, '--run', suffix], [...args, '--isolated-recovery', multi, 'first'],
        ...[study, original, multi + '\n', 'r6hm-' + suffix].map(s => [...args, '--recovery', s, 'first'])])
        expect(selection(invalid)).toBeUndefined();
    for (const id of ['01', 'H01', 'M1', 'm01', 'M11', 'M00'])
        expect(selection(['--enable-review', 'codex', id, 'native', '--isolated-recovery', multi, 'first'])).toBeUndefined();
});

it.each([
    ['codex', study, 'harder'], ['claude', study, 'harder'],
    ['codex', multi, 'multi-file'], ['claude', multi, 'multi-file'],
] as const)('runs both approaches and scores a separate retry for %s %s', async (provider, studyId, caseSet) => {
    const positions = caseSet === 'harder' ? ids : multiFileCases;
    const { state, run } = fixture(provider);
    const dir = join(state.dir, 'slot');
    const flag = provider === 'codex' ? '--isolated-recovery' : '--recovery';
    if (provider === 'codex') {
        state.receiptDirectory = join(state.ctx.home, '.office-codex-pilot', '.codex');
        mkdirSync(state.receiptDirectory, { recursive: true, mode: 0o700 });
        writeFileSync(join(state.receiptDirectory, 'auth.json'), 'synthetic', { mode: 0o600, flag: 'wx' });
    }
    let sent = '', serial = 0;
    state.before = (_, options) => { sent = options.input!; };
    async function send(id: string, approach: string, attempt = 'first', malformed = false) {
        const review = selection(['--enable-review', provider, id, approach, flag, studyId, attempt]);
        if (!review) throw Error('Missing selection');
        const tag = (++serial).toString(16).padStart(24, '0');
        Object.assign(state.ctx, { tag, review });
        const code = tag + '-B';
        if (provider === 'claude') {
            state.rows[1].message.content[0].text = state.rows[2].result = code + (malformed ? '\n' : '');
        } else {
            const line = JSON.stringify({ answer: code });
            state.rows[2].item.text = state.log.at(-1).payload.last_agent_message =
                malformed ? '```json\n' + line + '\n```' : line;
        }
        expect(await run()).toBe(malformed ? 'format-retryable' : 'B');
        expect(sent).toBe(prompt(provider, id, review.approach, tag));
        if (caseSet === 'multi-file') {
            const { change, contract, files, findings } = reviews[id as keyof typeof reviews];
            const modules = Object.entries(files).map(([file, text]) => '// File ' + file + '\n' + text);
            expect(sent).toContain([change, contract, modules.join('\n\n'), 'A. ' + findings[0], 'B. ' + findings[1]].join('\n'));
            return;
        }
        const [contract, codeText, a, b] = harderExcerpts[id as keyof typeof harderExcerpts];
        expect(sent).toContain([contract, codeText, 'A. ' + a, 'B. ' + b].join('\n'));
    }

    for (const [i,id] of positions.entries()) {
        for (const approach of i % 2 ? ['checklist', 'native'] : ['native', 'checklist']) {
            // Both designated retries have the same correct B selection.
            const retry = (id === 'H01' || id === 'M02') && approach === 'native';
            await send(id, approach, 'first', retry);
            if (retry) {
                expect(readRecovery(dir, studyId)).toMatchObject({ caseSet, retryAvailable: true });
                await send(id, approach, 'retry');
            }
            if (state.launches.length < 21) {
                const progress = readRecovery(dir, studyId);
                expect(progress).not.toHaveProperty('native');
                expect(progress).not.toHaveProperty('checklist');
            }
        }
    }
    expect(state.launches).toHaveLength(21);
    expect(state.usageChecks).toEqual([true, ...Array(20).fill(false)]);
    expect(readRecovery(dir, studyId)).toMatchObject({
        provider, status: 'complete', caseSet, requests: 21, firstAttemptsComplete: true, retryAvailable: false,
        native: { first: { requests: 10, correct: 2, interventions: 8, formatFailures: 1, missed: 3, falseAlarms: 4 },
            retries: { requests: 1, recovered: 1, correct: 1 } },
        checklist: { first: { requests: 10, correct: 3, interventions: 7, formatFailures: 0 }, retries: { requests: 0 } },
    });
    expect(() => readRecovery(dir, original)).toThrow('Unknown recovery study');
    expect(() => readRecovery(dir, caseSet === 'harder' ? multi : study)).toThrow('Unknown recovery study');
    expect(() => readRecovery(dir, studyId.slice(0, 4) + '0'.repeat(32))).toThrow('Unknown recovery study');
});

it('rejects mixed cases before launching or disclosing a report and preserves the original shape', async () => {
    const { state, run } = fixture('claude');
    const dir = join(state.dir, 'slot');
    const review = selection(['--enable-review', 'claude', '01', 'native', '--recovery', original, 'first'])!;
    state.rows[1].message.content[0].text = state.rows[2].result = state.ctx.tag + '-OK';
    for (const [id, group] of [['H01', original], ['M01', original], ['01', study], ['01', multi],
        ['M01', study], ['H01', multi]]) {
        const bad = { ...review, id, recovery: { study: group, attempt: 'first' } };
        Object.assign(state.ctx, { review: bad });
        expect(await run()).toBe('declined');
    }
    expect(state.launches).toHaveLength(0);
    Object.assign(state.ctx, { review });
    expect(await run()).toBe('OK');
    expect(readRecovery(dir, original)).not.toHaveProperty('caseSet');
    const db = new DatabaseSync(join(dir, 'manual.sqlite'));
    try {
        for (const [id, group] of [['01', study], ['H01', multi], ['M01', study], ['M01', original]]) {
            db.prepare('UPDATE review_recovery SET id = ?, study = ?').run(id, group);
            expect(() => readRecovery(dir, group)).toThrow('Unexpected recovery position');
        }
    } finally { db.close(); }
});
