import { describe, expect, it } from 'vitest';
import { fixture, nativeLimit } from './fixture';

function split() {
    const test = fixture('claude');
    const { rows } = test.state;
    rows[1].message.id = 'msg_1';
    const first = structuredClone(rows[1]);
    first.message.content = [{ type: 'thinking', thinking: 'synthetic' }];
    rows.splice(1, 0, first);
    return test;
}

function renderRow(session: string) {
    return { type: 'system', subtype: 'ui_invalidate', event: 'ui.render', session_id: session,
        uuid: 'c6bb5e48-6d50-4fa0-af30-4b5cd77d5912', written_at: '2026-12-19T10:00:00.000Z' };
}

it('accepts a thinking block and the answer from the same Claude response', async () => {
    const { state, run, claim } = split();
    expect(await run()).toBe('completed');
    expect(state.launches).toHaveLength(1);
    expect(state.probes).toHaveLength(3);
    claim().close();
});

describe.each([{ block: 'thinking', index: 1 }, { block: 'text', index: 2 }])('Claude $block block', ({ index }) => {
    it.each([
        ['status', { apiErrorStatus: 429 }],
        ['type', { apiErrorType: 'rate_limit_error' }],
        ['status and type', { apiErrorStatus: 429, apiErrorType: 'rate_limit_error' }],
    ])('holds a split response with API error %s', async (_label, fields) => {
        const { state, run, claim } = split();
        Object.assign(state.rows[index], fields);
        expect(await run()).toBe('held');
        expect(state.holds).toEqual(['Claude response']);
        expect(state.launches).toHaveLength(1);
        expect(claim).toThrow('Outstanding launch');
    });
});

it.each(['different id', 'missing id', 'other model', 'other session', 'error', 'tool', 'text twice',
    'late thinking', 'empty block', 'two thinking blocks', 'array text', 'array on single row'])(
    'keeps the reservation when Claude returns %s', async fault => {
        const { state, run, claim } = split();
        const rows = state.rows, first = rows[1], last = rows[2];
        if (fault === 'different id') first.message.id = 'msg_2';
        if (fault === 'missing id') delete first.message.id;
        if (fault === 'other model') first.message.model = 'other';
        if (fault === 'other session') first.session_id = 'elsewhere';
        if (fault === 'error') first.isApiErrorMessage = true;
        if (fault === 'tool') first.message.content = [{type:'tool_use'}];
        if (fault === 'text twice') first.message.content = [{type:'text', text:''}];
        if (fault === 'late thinking') rows.splice(1, 2, last, first);
        if (fault === 'empty block') first.message.content = [];
        if (fault === 'two thinking blocks') rows.splice(1, 0, first);
        if (fault.startsWith('array')) last.message.content[0].text = [rows.at(-1).result];
        if (fault === 'array on single row') rows.splice(1, 1);
        expect(await run()).toBe('held');
        expect(state.launches).toHaveLength(1);
        expect(claim).toThrow('Outstanding launch');
    },
);

it.each(['clean', 'wrong session', 'tool inside', 'overage inside', 'unknown event', 'wrong type', 'no init',
    'aborted', 'subagent', 'terminal error', 'api key', 'other backend', 'other canonical model'])(
    'checks the pinned Claude render envelope with %s', async fault => {
        const { state, run, claim } = split();
        const { rows } = state;
        const render = renderRow(state.ctx.session);
        const usage = rows.at(-1).modelUsage['claude-opus-5-5'];
        if (fault === 'wrong session') render.session_id = 'accdd8fd-fb4b-47ad-ae88-321f86aed985';
        if (fault === 'tool inside') Object.assign(render, {tools:['shell']});
        if (fault === 'overage inside') Object.assign(render, {isUsingOverage:true});
        if (fault === 'unknown event') render.event = 'tool.running';
        if (fault === 'wrong type') render.type = 'assistant';
        if (fault === 'aborted') rows[2].aborted = true;
        if (fault === 'subagent') rows[1].agent_id = 'other';
        if (fault === 'terminal error') rows.at(-1).terminal_reason = 'hook_stopped';
        if (fault === 'api key') rows[0].apiKeySource = 'ANTHROPIC_API_KEY';
        if (fault === 'other backend') usage.provider = 'gateway';
        if (fault === 'other canonical model') usage.canonicalModel = 'other';
        if (fault === 'no init') rows.shift();
        rows.splice(2, 0, { ...render });
        rows.unshift(render);
        const ok = fault === 'clean';
        expect(await run()).toBe(ok ? 'completed' : 'held');
        expect(state.launches).toHaveLength(1);
        if (ok) claim().close();
        else expect(claim).toThrow('Outstanding launch');
    },
);

it.each([
    { label: 'no usage', usage: undefined },
    { label: 'thinking progress', usage: undefined, counts: true },
    { label: 'a conflicting provider', usage: { provider: 'gateway' } },
    { label: 'a conflicting canonical model', usage: { canonicalModel: 'other' } },
])('checks a Claude quota refusal after render with $label', async ({ usage, counts = false }) => {
    const { state, run, claim } = fixture('claude');
    const session = state.ctx.session;
    state.rows.splice(1, state.rows.length - 1, {
        type: 'result', session_id: session, is_error: true, terminal_reason: 'api_error', api_error_status: 429,
        api_error_origin: 'first_party', api_error_type: 'rate_limit_error', api_error: 'usage_limit_reached',
        ...(usage && { modelUsage: { 'claude-opus-5-5': usage } }),
    });
    if (counts) state.rows.splice(1, 0, { type: 'system', subtype: 'thinking_tokens', estimated_tokens: 50,
        estimated_tokens_delta: 50, session_id: session, uuid: 'c6bb5e48-6d50-4fa0-af30-4b5cd77d5912' });
    state.rows.unshift(renderRow(session));
    state.onRun = nativeLimit;
    expect(await run()).toBe(usage || counts ? 'held' : 'limit');
    expect(state.launches).toHaveLength(1);
    if (usage || counts) expect(claim).toThrow('Outstanding launch');
    else claim().close();
});

it.each(['clean', 'wrong session', 'extra tool', 'extra overage', 'negative', 'fractional',
    'missing delta', 'before init', 'after answer', 'no answer', 'unknown subtype'])(
    'checks Claude thinking progress with %s', async fault => {
        const { state, run, claim } = split();
        const { rows } = state;
        const progress: Record<string, unknown> = { type: 'system', subtype: 'thinking_tokens',
            estimated_tokens: 50, estimated_tokens_delta: 50, session_id: state.ctx.session,
            uuid: 'c6bb5e48-6d50-4fa0-af30-4b5cd77d5912' };
        if (fault === 'wrong session') progress.session_id = 'other';
        if (fault === 'extra tool') progress.tools = ['shell'];
        if (fault === 'extra overage') progress.isUsingOverage = true;
        if (fault === 'negative') progress.estimated_tokens = -1;
        if (fault === 'fractional') progress.estimated_tokens_delta = 0.5;
        if (fault === 'missing delta') delete progress.estimated_tokens_delta;
        if (fault === 'unknown subtype') progress.subtype = 'other';
        if (fault === 'no answer') rows.splice(1, 2);
        rows.splice(fault === 'before init' ? 0 : fault === 'after answer' ? 3 : 1, 0, progress);
        if (fault === 'clean') {
            rows.splice(2, 0, { ...progress, estimated_tokens: 100, uuid: '4b2c0f66-90dc-4134-af4a-774bb82bd660' });
            rows.push(renderRow(state.ctx.session));
        }
        const ok = fault === 'clean';
        expect(await run()).toBe(ok ? 'completed' : 'held');
        expect(state.launches).toHaveLength(1);
        if (ok) claim().close();
        else expect(claim).toThrow('Outstanding launch');
    },
);
