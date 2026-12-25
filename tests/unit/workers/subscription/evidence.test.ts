import { expect, it, describe } from 'vitest';
import { writeFileSync } from 'node:fs';
import { CommandFailure } from '../../../../server/workers/process';
import { fixture } from './fixture';

function nativeLimit(): never {
    throw Object.assign(new CommandFailure('limit', 'other', true), { nativeExitCode: 1 });
}

function claudeLimit(session: string) {
    return { type: 'result', session_id: session, is_error: true, terminal_reason: 'api_error', api_error_status: 429,
        api_error_origin: 'first_party', api_error_type: 'rate_limit_error', api_error: 'usage_limit_reached' };
}

describe.each(['codex','claude'] as const)('%s', provider => {
    it('pins the same authentication controls for probes and the real request', async () => {
        const {state,run}=fixture(provider);
        expect(await run()).toBe('completed');
        expect(state.probes).toHaveLength(3);
        for (const args of [...state.probes,...state.launches]) {
            if (provider==='claude') {
                expect(args).toEqual(expect.arrayContaining(['--restricted','--safe-mode','--strict-mcp-config']));
                expect(JSON.parse(args[args.indexOf('--settings')+1])).toMatchObject({forceLoginMethod:'claudeai',fastMode:false});
            } else expect(args).toEqual(expect.arrayContaining(['forced_login_method="chatgpt"',
                'model_provider="openai"','cli_auth_credentials_store="file"']));
        }
        if (provider==='codex') expect(state.launches[0]).toContain('--ignore-user-config');
    });
    it.each(['','operator/'])('refuses managed preferences at scope %s', async scope => {
        const {state,run}=fixture(provider);
        const domain=provider==='codex'?'com.openai.codex':'com.anthropic.claudecode';
        state.external.set('/Library/Managed Preferences/'+scope+domain+'.plist',true);
        expect(await run()).toBe('declined');
        expect(state.launches).toHaveLength(0);
    });
    it.each(['account','activity','duplicate'])('holds a limit with contradictory %s',async fault=>{
        const {state:s,run,claim}=fixture(provider);
        s.rows.length=0;
        if(fault==='account') s.onRun=()=>{
            if (provider==='codex') writeFileSync(s.auth,'changed login');
            else s.login.email='different@example.invalid';
        };
        if(fault==='activity') {
            if (provider==='claude') s.rows.push({type:'system',subtype:'init',model:'other',tools:['Bash'],mcp_servers:[],session_id:s.ctx.session});
            else s.rows.push({type:'turn.started'},{type:'turn.started'});
        }
        if(fault==='duplicate') {
            if(provider==='claude') s.rows.push({type:'rate_limit_event',session_id:s.ctx.session,
                rate_limit_info:{status:'rejected',isUsingOverage:true}});
            else s.rows.push({type:'thread.started',thread_id:s.ctx.session},{type:'thread.started',thread_id:s.ctx.session});
        }
        s.rows.push(provider==='codex'?{type:'turn.failed',error:{message:"You've hit your usage limit."}}:
            {type:'result',session_id:s.ctx.session,is_error:true,terminal_reason:'api_error',api_error_status:429,
                api_error_origin:'first_party',api_error_type:'rate_limit_error',api_error:'usage_limit_reached'});
        expect(await run()).toBe('held');
        expect(s.launches).toHaveLength(1);
        expect(claim).toThrow('Outstanding launch');
    });
});

it('declines Claude before dispatch when the managed configuration directory exists', async () => {
    const { state, run, claim } = fixture('claude');
    state.external.set('/Library/Application Support/ClaudeCode', true);
    expect(await run()).toBe('declined');
    expect(state.launches).toHaveLength(0);
    claim().close();
});

it('refuses truncated Codex login evidence',async()=>{
    const {state,run}=fixture('codex');
    state.status='API key configured'+ ' '.repeat(4096)+state.status;
    expect(await run()).toBe('declined');
    expect(state.launches).toHaveLength(0);
});

it.each(['function_call','custom_tool_call','changed completion'])('holds Codex %s in the native thread',async fault=>{
    const {state,run,claim}=fixture('codex');
    if(fault==='changed completion') state.log.at(-1).payload.last_agent_message='{"answer":7}';
    else state.log.splice(3,0,{type:'response_item',payload:{type:fault}});
    expect(await run()).toBe('held');
    expect(claim).toThrow('Outstanding launch');
});

it.each([
    { email: ['a'] },
    { orgId: 7, storedLoginOrganizationUuid: 7 },
    { orgId: 'org', storedLoginOrganizationUuid: 'org' },
    { email: ' ' },
    { email: 'not-an-email' },
    { loginExpiresAt: ['2030-01-01T00:00:00Z'] },
    { loginExpiresAt: '2030' },
    { loginExpiresAt: '2030-01-01T00:00:00' },
    { loginExpiresAt: '2030-02-30T00:00:00.000Z' },
])(
    'refuses malformed Claude account evidence %j', async fields=>{
        const {state,run,claim}=fixture('claude');
        Object.assign(state.login,fields);
        expect(await run()).toBe('declined');
        expect(state.launches).toHaveLength(0);
        claim().close();
    });

it('accepts a current Claude expiry with an explicit offset', async () => {
    const { state, run, claim } = fixture('claude');
    state.login.loginExpiresAt = '2026-12-20T10:00:00-05:00';
    expect(await run()).toBe('completed');
    expect(state.launches).toHaveLength(1);
    claim().close();
});

it('holds when Claude expiry becomes malformed after dispatch', async () => {
    const { state, run, claim } = fixture('claude');
    state.onRun = () => { state.login.loginExpiresAt = '2030-02-30T00:00:00.000Z'; };
    expect(await run()).toBe('held');
    expect(state.launches).toHaveLength(1);
    expect(state.probes).toHaveLength(3);
    expect(claim).toThrow('Outstanding launch');
});

it.each(['overage','helper','refused helper','clean'])('checks Claude activity on %s',async fault=>{
    const {state,run,claim}=fixture('claude');
    state.rows.splice(1,0,{type:'rate_limit_event',session_id:state.ctx.session,
        rate_limit_info:{status:'allowed',isUsingOverage:fault==='overage'}});
    if(fault==='refused helper') state.rows.splice(0,state.rows.length,
        {type:'result',session_id:state.ctx.session,is_error:true,terminal_reason:'api_error',api_error_status:429,
            api_error_origin:'first_party',api_error_type:'rate_limit_error',api_error:'usage_limit_reached'});
    state.rows.at(-1).subagent_stats={spawned:fault.includes('helper')?1:0};
    expect(await run()).toBe(fault==='clean'?'completed':'held');
    expect(state.launches).toHaveLength(1);
    if(fault!=='clean') expect(claim).toThrow('Outstanding launch');
});

describe.each(['completed', 'limit'] as const)('Claude %s', decision => {
    it.each([
        ['mixed overage statuses', { overageStatus: 'rejected', overage_status: 'in_use' }],
        ['malformed overage flag', { isUsingOverage: 'true' }],
        ['clean quota evidence', { overageStatus: 'rejected', isUsingOverage: false }],
    ])('checks %s', async (label, quotaLimits) => {
        const { state, run, claim } = fixture('claude');
        if (decision === 'limit') {
            state.rows.splice(0, state.rows.length, claudeLimit(state.ctx.session));
            state.onRun = nativeLimit;
        }
        state.rows.at(-1).quotaLimits = quotaLimits;
        const clean = label === 'clean quota evidence';
        expect(await run()).toBe(clean ? decision : 'held');
        expect(state.launches).toHaveLength(1);
        if (clean) claim().close();
        else expect(claim).toThrow('Outstanding launch');
    });
});

it('holds a Claude success with explicit terminal usage-limit fields', async () => {
    const { state, run, claim } = fixture('claude');
    Object.assign(state.rows.at(-1), { terminal_reason: 'api_error', api_error_status: 429, api_error: 'usage_limit_reached' });
    expect(await run()).toBe('held');
    expect(state.launches).toHaveLength(1);
    expect(claim).toThrow('Outstanding launch');
});

it.each([
    ['conflicting status code', { apiErrorStatus: 401 }, 'held'],
    ['conflicting quota status', { quotaLimits: { status: 'allowed' } }, 'held'],
    ['matching evidence', { apiError: 'usage_limit_reached', apiErrorStatus: 429, apiErrorType: 'rate_limit_error',
        quotaLimits: { status: 'rejected' } }, 'limit'],
    ['absent optional fields', {}, 'limit'],
])('checks a Claude refusal with %s', async (_label, fields, expected) => {
    const { state, run, claim } = fixture('claude');
    const session = state.ctx.session;
    state.rows.splice(1, state.rows.length - 1, {
        type: 'assistant', session_id: session, isApiErrorMessage: true, error: 'rate_limit',
        message: { model: '<synthetic>', content: [{ type: 'text', text: 'Fixture quota refusal' }] }, ...fields,
    }, claudeLimit(session));
    state.onRun = nativeLimit;
    expect(await run()).toBe(expected);
    expect(state.launches).toHaveLength(1);
    if (expected === 'limit') claim().close();
    else expect(claim).toThrow('Outstanding launch');
});

it.each(['function_call', 'different model', 'completed answer', 'array ID', 'clean'])(
    'checks a named Codex quota refusal with %s', async fault => {
        const { state, run, claim } = fixture('codex');
        state.rows.splice(2, state.rows.length - 2, { type: 'turn.failed', error: { message: "You've hit your usage limit." } });
        state.log.splice(3);
        state.onRun = nativeLimit;
        if (fault === 'function_call') state.log.push({ type: 'response_item', payload: { type: fault } });
        if (fault === 'different model') state.log[2].payload.model = 'other';
        if (fault === 'completed answer') state.log.push({ type: 'event_msg',
            payload: { type: 'task_complete', turn_id: state.log[2].payload.turn_id, last_agent_message: '{"answer":"0a14123456789abcdef01234-50"}' } });
        if (fault === 'array ID') state.rows[0].thread_id = [state.ctx.session];
        expect(await run()).toBe(fault === 'clean' ? 'limit' : 'held');
        expect(state.launches).toHaveLength(1);
        if (fault === 'clean') claim().close();
        else expect(claim).toThrow('Outstanding launch');
    },
);

it.each([
    ['conflicting answer', [{ type: 'output_text', text: '{"answer":7}' }], 'held'],
    ['missing text', [{ type: 'output_text' }], 'held'],
    ['matching answer', [{ type: 'output_text', text: '{"answer":"0a14123456789abcdef01234-50"}' }], 'completed'],
])('checks a Codex assistant response item with %s', async (_label, content, expected) => {
    const { state, run, claim } = fixture('codex');
    state.log.splice(3, 0, { type: 'response_item', payload: { type: 'message', role: 'assistant', content } });
    expect(await run()).toBe(expected);
    expect(state.launches).toHaveLength(1);
    if (expected === 'completed') claim().close();
    else expect(claim).toThrow('Outstanding launch');
});
