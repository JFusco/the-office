import { readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { describe, expect, it } from 'vitest';
import { fixture, nativeLimit } from '../fixture';
import { readRecovery } from '../../../../../server/workers/subscription/review/read-recovery';
import { selection } from '../../../../../server/workers/subscription/review/selection';

const study = 'r6-' + '0123'.repeat(8);

it.each([
    ['conflicting turn start', { message: 'Unrelated native failure' }, 'held', null],
    ['clean turn start', undefined, 'limit', 'limit'],
] as const)('checks a Codex recovery refusal with a %s', async (_label, error, decision, outcome) => {
    const { state, run, claim } = fixture('codex');
    Object.assign(state.ctx, { review: selection(['--enable-review', 'codex', '01', 'native', '--recovery', study, 'first']) });
    state.rows[1].error = error;
    const message = "You've hit your usage limit.";
    state.rows.splice(2, state.rows.length - 2, { type: 'error', message }, { type: 'turn.failed', error: { message } });
    state.log.splice(3);
    state.onRun = nativeLimit;

    expect(await run()).toBe(decision);
    const db = new DatabaseSync(join(state.dir, 'slot', 'manual.sqlite'), { readOnly: true });
    try {
        expect(db.prepare('SELECT outcome FROM review_recovery').all()).toEqual([{ outcome }]);
    } finally { db.close(); }
    if (decision === 'held') expect(claim).toThrow('Outstanding launch');
    else claim().close();
});

describe.each(['codex', 'claude'] as const)('%s manual recovery', provider => {
    const args = ['--enable-review', provider, '01', 'native', '--recovery', study];
    function pilot() {
        const { state, run, claim } = fixture(provider);
        const directory = join(state.dir, 'slot');
        function reply(attempt: 'first' | 'retry', tag: string, key = 'A', wrap = false) {
            Object.assign(state.ctx, { tag, review: selection([...args, attempt]) });
            const code = tag + '-' + key;
            if (provider === 'claude') {
                state.rows[1].message.content[0].text = state.rows[2].result = code + (wrap ? '\n' : '');
            } else {
                const text = JSON.stringify({ answer: code });
                state.rows[2].item.text = state.log.at(-1).payload.last_agent_message = wrap ? '```json\n' + text + '\n```' : text;
            }
        }
        reply('first', state.ctx.tag, 'A', true);
        return { state, run, claim, reply, directory, report: () => readRecovery(directory, study) };
    }
    it('requires the exact study namespace, arity and attempt', () => {
        expect(selection([...args, 'retry'])).toEqual({ id: '01', approach: 'native', recovery: { study, attempt: 'retry' } });
        for (const bad of [args, [...args, 'second'], [...args, 'first', 'retry'],
            [...args.slice(0, 5), study.slice(3), 'first'], [...args.slice(0, 5), study + '\n', 'first'],
            [...args.slice(0, 4), '--run', study, 'first']]) expect(selection(bad)).toBeUndefined();
    });
    it('requires a fresh approval, code and original settings for its only retry', async () => {
        const { state, run, reply, report } = pilot();
        state.approved = false;
        expect(await run()).toBe('declined');
        state.approved = true;
        expect(await run()).toBe('format-retryable');
        expect(report()).toMatchObject({ status: 'in-progress', requests: 1, retryAvailable: true });
        expect(report()).not.toHaveProperty('native');
        reply('retry', state.ctx.tag);
        expect(await run()).toBe('declined');
        reply('retry', 'b'.repeat(24));
        state.approved = false;
        expect(await run()).toBe('declined');
        state.approved = true;
        state.revision = 'a'.repeat(40);
        expect(await run()).toBe('declined');
        state.revision = 'd'.repeat(40);
        expect(state.launches).toHaveLength(1);
        expect(await run()).toBe('A');
        expect(report()).toMatchObject({ requests: 2, retryAvailable: false });
        reply('retry', 'c'.repeat(24));
        expect(await run()).toBe('declined');
        expect(state.launches).toHaveLength(2);
        expect(state.usageChecks).toEqual([true, true, false, false]);
    });
    it('checks usage again for a new study in the same reservation directory', async () => {
        const { state, run, reply } = pilot();
        reply('first', state.ctx.tag);
        expect(await run()).toBe('A');
        const other = 'r6-' + 'a'.repeat(32);
        Object.assign(state.ctx, { review: selection([...args.slice(0, 5), other, 'first']) });
        state.approved = false;
        expect(await run()).toBe('declined');
        expect(state.usageChecks).toEqual([true, true]);
    });
    it.each(['HELP', 'B'])('never repeats a valid %s', async key => {
        const { state, run, reply } = pilot();
        reply('first', state.ctx.tag, key);
        expect(await run()).toBe(key);
        reply('retry', 'c'.repeat(24));
        expect(await run()).toBe('declined');
        expect(state.launches).toHaveLength(1);
    });
    it('ends the study on a second format failure and keeps separate diagnostics only for Claude', async () => {
        const { state, run, reply, report, directory } = pilot();
        expect(await run()).toBe('format-retryable');
        reply('retry', 'c'.repeat(24), 'OK', true);
        expect(await run()).toBe('format-invalid');
        expect(report()).toMatchObject({ status: 'retry-failed', retryAvailable: false,
            native: { first: { formatFailures: 1 }, retries: { requests: 1, formatFailures: 1, recovered: 0 } } });
        const records = readdirSync(directory).filter(file => file.endsWith('.json')).sort();
        expect(records).toEqual(provider === 'claude' ?
            ['first', 'retry'].map(k => 'rejected-review-' + study + '-01-native-' + k + '.json') : []);
        const review = selection(['--enable-review', provider, '01', 'checklist', '--recovery', study, 'first']);
        Object.assign(state.ctx, { tag: 'd'.repeat(24), review });
        expect(await run()).toBe('declined');
        expect(state.launches).toHaveLength(2);
    });
    it('never uses the new classification for a one-off review', async () => {
        const { state, run, claim } = pilot();
        Object.assign(state.ctx, { review: selection(args.slice(0, 4)) });
        expect(await run()).toBe('held');
        expect(claim).toThrow('Outstanding launch');
        expect(state.usageChecks).toEqual([true]);
    });
    it('declines a revision change before dispatch', async () => {
        const { state, run } = pilot();
        state.before = () => { state.revision = 'a'.repeat(40); };
        expect(await run()).toBe('declined');
        expect(state.launches).toHaveLength(0);
    });
    it.each(['revision', 'account', 'stale code', 'conflict', 'release', 'cancel'])('holds on %s', async fault => {
        const { state, run, claim, report } = pilot();
        if (fault === 'stale code') state.ctx.tag = 'b'.repeat(24);
        if (fault === 'release') state.failRelease = true;
        if (fault === 'conflict') Object.assign(state.rows.at(-1), provider === 'claude'
            ? { quotaLimits: { status: 'rejected' } } : { error: { message: 'failed' } });
        state.onRun = () => {
            if (fault === 'revision') state.revision = 'a'.repeat(40);
            if (fault === 'cancel') state.controller.abort();
            if (fault === 'account') {
                if (provider === 'codex') writeFileSync(state.auth, 'changed');
                else state.login.email = 'different@example.invalid';
            }
        };
        expect(await run()).toBe('held');
        expect(report()).toMatchObject({ status: 'held', requests: 1, retryAvailable: false });
        expect(claim).toThrow('Outstanding launch');
        expect(state.launches).toHaveLength(1);
    });
    it('counts a subscription refusal on the retry without grading it or sending another request', async () => {
        const { state, run, reply, report } = pilot();
        expect(await run()).toBe('format-retryable');
        reply('retry', 'c'.repeat(24));
        state.rows.length = 0;
        state.rows.push(provider === 'codex' ? { type:'turn.failed', error:{ message:"You've hit your usage limit." } }
            : { type:'result', session_id:state.ctx.session, is_error:true, terminal_reason:'api_error', api_error_status:429,
                api_error_origin:'first_party', api_error_type:'rate_limit_error', api_error:'usage_limit_reached' });
        state.onRun = nativeLimit;
        expect(await run()).toBe('limit');
        expect(report()).toMatchObject({ status: 'limit', requests: 2, retryAvailable: false,
            native: { first: { formatFailures: 1 }, retries: { requests: 1, recovered: 0, formatFailures: 0 } } });
        const next = ['--enable-review', provider, '01', 'checklist', '--recovery', study, 'first'];
        Object.assign(state.ctx, { tag: 'd'.repeat(24), review: selection(next) });
        expect(await run()).toBe('declined');
        expect(state.launches).toHaveLength(2);
        expect(state.usageChecks).toEqual([true, false]);
    });
});
