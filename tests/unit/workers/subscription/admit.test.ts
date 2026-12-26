import { it, expect, describe } from 'vitest';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fixture, nativeLimit } from './fixture';
import { manual } from '../../../../server/workers/subscription/manual';

it('requires explicit local opt-in and exactly one known provider', async () => {
    for (const args of [[], ['claude'], ['--enable','api'], ['--enable','claude','--model','other']])
        expect(await manual(args, new AbortController().signal)).toBe('disabled');
});

describe.each(['codex','claude'] as const)('%s', provider => {
    it('checks usage for a standalone request and verifies the login at launch and completion', async () => {
        const { state, run, claim } = fixture(provider);
        expect(await run()).toBe('completed');
        expect(state.usageChecks).toEqual([true]);
        expect(state.holds).toEqual([]);
        expect(state.checked).toBe(3);
        expect(state.launches).toHaveLength(1);
        const args = state.launches[0];
        expect(args).toContain('--model');
        expect(args[args.indexOf('--model')+1]).toBe(provider==='codex'?'gpt-6-astra':'claude-opus-5-5');
        if (provider === 'codex') expect(args).toEqual(expect.arrayContaining(['--ignore-user-config',
            'forced_login_method="chatgpt"','--no-subagents','features.shell_tool=false','notify=[]']));
        else {
            expect(args[args.indexOf('--tools')+1]).toBe('');
            expect(args).toEqual(expect.arrayContaining(['--safe-mode','--restricted','--strict-mcp-config']));
        }
        expect(args).not.toContain('--fallback-model');
        claim().close();
    });
    it.each(['api','cancel','decline','claim','approval','binary','settings','argv','env','repo','schema','login'])(
        'prevents dispatch on %s', async fault => {
            const { state:s, run, claim } = fixture(provider);
            if (fault === 'api') { s.status='Logged in with API key'; s.login.apiProvider='gateway'; }
            if (fault === 'decline') s.approved=false;
            s.before=(args,options)=>{
                if(fault==='cancel') s.controller.abort();
                if(fault==='claim') s.now+=120000;
                if(fault==='approval') s.now+=60000;
                if(fault==='binary') s.client.verify=()=>{ throw Error('replacement'); };
                if(fault==='settings') writeFileSync(join(s.ctx.root,'.mcp.json'),'{}');
                if(fault==='argv') args.push('--model','other');
                if(fault==='env') options.replaceEnv={...options.replaceEnv,OPENAI_API_KEY:'fixture'};
                if(fault==='repo') writeFileSync(join(s.ctx.root,'empty','AGENTS.md'),'data');
                if(fault==='schema') writeFileSync(join(s.ctx.root,'output.json'),'{}');
            };
            if(fault==='login') s.client.verify=()=>{
                if(s.checked===1) {
                    if(provider==='codex') writeFileSync(s.auth,'replaced');
                    else s.login.email='another@example.invalid';
                }
            };
            expect(await run()).toBe('declined');
            expect(s.holds).toEqual([]);
            expect(s.launches).toHaveLength(0);
            claim().close();
        });
    it('stops on a native limit and only frees capacity for a new manual request', async () => {
        const { state:s, run, claim } = fixture(provider);
        s.rows.length=0;
        s.rows.push(provider==='codex' ? {type:'turn.failed',error:{message:"You've hit your usage limit."}} :
            {type:'result',is_error:true,terminal_reason:'api_error',api_error_status:429,api_error_origin:'first_party',
                api_error_type:'rate_limit_error',api_error:'usage_limit_reached',session_id:s.ctx.session});
        s.onRun = nativeLimit;
        expect(await run()).toBe('limit');
        expect(s.launches).toHaveLength(1);
        claim().close();
    });
    it.each(['lost','cancel','changed login','model','tool','wrong answer','duplicate','unverified refusal'])(
        'holds after %s without retry', async fault => {
            const {state:s,run,claim}=fixture(provider);
            if(fault==='lost') s.onRun=()=>{throw Error('lost response');};
            if(fault==='cancel') s.onRun=()=>s.controller.abort();
            if(fault==='changed login') s.onRun=()=>{
                if(provider==='claude') s.login.email='changed@example.invalid';
                else writeFileSync(s.auth,'new login');
            };
            if(fault==='model') {
                if(provider==='claude') s.rows[1].message.model='other';
                else Object.assign(s.log[2].payload,{model:'other'});
            }
            if(fault==='tool') s.rows.splice(2,0,{type:'item.completed',item:{type:'command_execution'}});
            if(fault==='wrong answer') {s.rows[2].result='{}';if(provider==='codex') s.rows[2].item.text='{}';}
            if(fault==='duplicate') s.rows.push(s.rows.at(-1));
            if(fault==='unverified refusal') s.rows.push({type:'result',is_error:true,api_error:'usage_limit_reached'});
            expect(await run()).toBe('held');
            expect(s.launches).toHaveLength(1);
            expect(claim).toThrow('Outstanding launch');
        });
});
