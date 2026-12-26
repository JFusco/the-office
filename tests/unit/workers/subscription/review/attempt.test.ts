import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { expect, it } from 'vitest';
import { fixture, nativeLimit } from '../fixture';
import { selection, type Review } from '../../../../../server/workers/subscription/review/selection';

const runId = 'bc'.repeat(16);

function comparison() {
    const pilot = fixture('claude');
    const { state } = pilot;
    const review: Review = { id: '01', approach: 'native', run: runId };
    Object.assign(state.ctx, { review });
    const dir = join(state.dir, 'slot');
    const diagnostic = () => join(dir, 'rejected-review-' + runId + '-' + review.id + '-' + review.approach + '.json');
    const answer = (text: string) => { state.rows[1].message.content[0].text = state.rows[2].result = text; };
    function recorded() {
        const db = new DatabaseSync(join(dir, 'manual.sqlite'), { readOnly: true });
        try { return db.prepare('SELECT case_id, approach, outcome FROM claude_reviews ORDER BY rowid').all(); }
        finally { db.close(); }
    }
    return { ...pilot, review, answer, recorded, diagnostic, line: state.ctx.tag + '-A' };
}

it('only opts a fixed Claude case into a run with an exact identifier', () => {
    const args = ['--enable-review', 'claude', '01', 'native', '--run'];
    expect(selection([...args, runId])).toEqual({ id: '01', approach: 'native', run: runId });
    for (const bad of ['', runId.slice(1), runId + 'a', runId.toUpperCase(), '../' + runId, runId + '\n'])
        expect(selection([...args, bad])).toBeUndefined();
    expect(selection([...args, runId, '--retry'])).toBeUndefined();
    expect(selection([...args.slice(0, 4), '--other', runId])).toBeUndefined();
    expect(selection([...args.slice(0, 1), 'codex', ...args.slice(2), runId])).toBeUndefined();
});

it('records each failure once without extracting a choice or overwriting another diagnostic', async () => {
    const { run, claim, state, answer, review, line, diagnostic, recorded } = comparison();
    const first = diagnostic();
    const malformed = '2 labels A and B.\n\nConsider xs.sort((a, b) => a-b).\n\n' + line;
    answer(malformed);
    expect(await run()).toBe('format-invalid');
    expect(state.probes).toHaveLength(3);
    expect(state.launches).toHaveLength(1);
    expect(state.holds).toEqual([]);
    claim().close();
    expect(await run()).toBe('declined');
    expect(state.launches).toHaveLength(1);
    review.approach = 'checklist';
    answer(line + '\n');
    expect(await run()).toBe('format-invalid');
    expect(state.launches).toHaveLength(2);
    expect(JSON.parse(readFileSync(first, 'utf8')).answer).toBe(malformed);
    expect(JSON.parse(readFileSync(diagnostic(), 'utf8')).answer).toBe(line + '\n');
    expect(recorded()).toEqual([
        { case_id: '01', approach: 'native', outcome: 'format-invalid' },
        { case_id: '01', approach: 'checklist', outcome: 'format-invalid' },
    ]);
});

it.each(['Consider xs.sort((a, b) => a-b).', 'Here is the answer:'])('accepts ordinary prose %s', async reason => {
    const { run, claim, answer, line, recorded, diagnostic } = comparison();
    answer(reason + '\n' + line);
    expect(await run()).toBe('A');
    expect(recorded()[0].outcome).toBe('A');
    expect(existsSync(diagnostic())).toBe(false);
    claim().close();
});

it('binds the run to one account and each of the twenty ordered positions across slot reopenings', async () => {
    const { run, state, answer, review, recorded, diagnostic } = comparison();
    for (let i = 1; i <= 10; i++) {
        review.id = String(i).padStart(2, '0');
        const order: Review['approach'][] = i % 2 ? ['native','checklist'] : ['checklist','native'];
        review.approach = order[1];
        expect(await run()).toBe('declined');
        for (const approach of order) {
            review.approach = approach;
            const key = approach === 'native' ? 'B' : 'HELP';
            answer(state.ctx.tag + '-' + key);
            if (i === 1 && approach === 'checklist') {
                const email = state.login.email;
                state.login.email = 'different@example.invalid';
                expect(await run()).toBe('declined');
                state.login.email = email;
            }
            expect(await run()).toBe(key);
            expect(existsSync(diagnostic())).toBe(false);
        }
    }
    expect(await run()).toBe('declined');
    expect(state.launches).toHaveLength(20);
    expect(state.usageChecks).toEqual([true, ...Array(19).fill(false)]);
    expect(recorded().map(r => r.outcome)).toEqual(['B','HELP','HELP','B','B','HELP','HELP','B','B','HELP',
        'HELP','B','B','HELP','HELP','B','B','HELP','HELP','B']);
});

it.each(['stale','other token','short code','short padded','truncated','backticks','bold','underscores','JSON','answer prefix',
    'bold unknown choice','backticked unknown choice','competing explanation','JSON unknown choice','answer prefix unknown choice',
    'final answer','final answer and prose','quota','rate rejection','two lines','unknown choice','missing token','login','client','lost release',
    'diagnostic','tool','cancelled','mismatch'])('keeps a durable hold on %s', async fault => {
    const { run, state, answer, line, claim, recorded, diagnostic } = comparison();
    const stale = '1'.repeat(24) + '-OK';
    const truncated = state.ctx.tag.slice(0, 23);
    answer('Not valid.\nMore text.\n' + line);
    if (fault === 'stale') answer(stale);
    if (fault === 'short code') answer('0123-B\n' + line);
    if (fault === 'short padded') answer(' 0a-OK \r\n' + line);
    if (fault === 'truncated') answer(truncated + '-B\n' + line);
    if (fault === 'backticks') answer('`' + truncated + '-B`\n' + line);
    if (fault === 'bold') answer('**0123-OK**\n' + line);
    if (fault === 'underscores') answer('__0123-B__\n' + line);
    if (fault === 'JSON') answer('{"answer":"0123-HELP"}\n' + line);
    if (fault === 'answer prefix') answer('Answer: 0123-A\nMore text.\n' + line);
    if (fault === 'bold unknown choice') answer('**0123-C**\n' + line);
    if (fault === 'backticked unknown choice') answer('`' + truncated + '-C`\n' + line);
    if (fault === 'competing explanation') answer('Answer: __' + truncated + '-B__\n' + line);
    if (fault === 'JSON unknown choice') answer('{"answer":"0123-C"}\n' + line);
    if (fault === 'answer prefix unknown choice') answer('Answer: 0123-C\nMore text.\n' + line);
    if (fault === 'final answer') answer('Final answer: 0123-C\n' + line);
    if (fault === 'final answer and prose') answer('Final answer: 0123-C\nMore text.\n' + line);
    if (fault === 'quota') state.rows[1].quotaLimits = { status: 'rejected' };
    if (fault === 'rate rejection') state.rows[2].rate_limit_info = { status: 'rejected' };
    if (fault === 'other token') answer(stale + '\n' + line);
    if (fault === 'two lines') answer(line + '\n' + line);
    if (fault === 'unknown choice') answer(line + 'X');
    if (fault === 'missing token') answer('OK');
    if (fault === 'login') state.onRun = () => { state.login.email = 'changed@example.invalid'; };
    if (fault === 'client') state.onRun = () => { state.client.verify = () => { throw Error('changed'); }; };
    if (fault === 'lost release') state.failRelease = true;
    if (fault === 'diagnostic') state.onRun = () => writeFileSync(diagnostic(), 'prior');
    if (fault === 'tool') state.rows[1].message.content.unshift({type: 'tool_use'});
    if (fault === 'cancelled') state.onRun = () => state.controller.abort();
    if (fault === 'mismatch') state.rows[2].result = line;
    expect(await run()).toBe('held');
    expect(state.launches).toHaveLength(1);
    expect(claim).toThrow('Outstanding launch');
    expect(recorded()[0].outcome).toBeNull();
    if (fault === 'competing explanation') {
        expect(state.records).toEqual(['saved']);
        expect(JSON.parse(readFileSync(diagnostic(), 'utf8'))).toMatchObject({
            reason: 'review reply format', answer: 'Answer: __' + truncated + '-B__\n' + line,
        });
    }
    if (fault === 'diagnostic') expect(readFileSync(diagnostic(), 'utf8')).toBe('prior');
    if (fault === 'login') expect(state.holds).toEqual(['account confirmation']);
});

it.each([
    ['absent quota statuses', {}, 'limit'],
    ['matching rejected statuses', { quotaLimits: { status: 'rejected' }, rate_limit_info: { status: 'rejected' } }, 'limit'],
    ['allowed quota status', { quotaLimits: { status: 'allowed' } }, 'held'],
    ['allowed rate status', { rate_limit_info: { status: 'allowed' } }, 'held'],
] as const)('checks a tracked limit refusal with %s', async (_label, fields, expected) => {
    const { run, state, claim, review, recorded } = comparison();
    state.rows.splice(1, 2, { type:'result', session_id:state.ctx.session, is_error:true,
        terminal_reason:'api_error', api_error_status:429, api_error_type:'rate_limit_error',
        api_error_origin:'first_party', api_error:'usage_limit_reached', ...fields });
    state.onRun = nativeLimit;
    expect(await run()).toBe(expected);
    if (expected === 'limit') {
        expect(recorded()[0].outcome).toBe('limit');
        claim().close();
        review.approach = 'checklist';
        expect(await run()).toBe('declined');
    } else {
        expect(recorded()[0].outcome).toBeNull();
        expect(claim).toThrow('Outstanding launch');
    }
    expect(state.launches).toHaveLength(1);
});

it('atomically rolls back the recorded outcome when the reservation cannot be cleared', async () => {
    const { run, state, claim, answer, line, recorded } = comparison();
    answer(line);
    state.onRun = () => {
        const db = new DatabaseSync(join(state.dir, 'slot', 'manual.sqlite'));
        try {
            db.exec("CREATE TRIGGER keep_hold BEFORE DELETE ON pending BEGIN SELECT RAISE(ABORT, 'no release'); END");
        } finally { db.close(); }
    };
    expect(await run()).toBe('held');
    expect(state.holds).toEqual(['reservation release']);
    expect(recorded()[0].outcome).toBeNull();
    expect(claim).toThrow('Outstanding launch');
});

it('keeps the position spent on a crash between dispatch and verification', () => {
    const { review, claim, recorded } = comparison();
    const owner = claim();
    try {
        owner.prepare({ review, identity: 'synthetic' });
        owner.dispatch();
        expect(claim).toThrow('Outstanding launch');
    } finally { owner.close(); }
    expect(claim).toThrow('Outstanding launch');
    expect(recorded()).toEqual([{ case_id: '01', approach: 'native', outcome: null }]);
});
