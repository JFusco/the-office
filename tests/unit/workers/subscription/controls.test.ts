import { expect, it } from 'vitest';
import { join } from 'node:path';
import { mkdirSync, symlinkSync, writeFileSync, renameSync } from 'node:fs';
import { fixture } from './fixture';
import { challenge, confirmRequest } from '../../../../server/workers/subscription/approval';
import { nativeClient } from '../../../../server/workers/subscription/client';
import { environment } from '../../../../server/workers/subscription/request';

it('asks for spending settings only at startup and keeps a fresh launch code', () => {
    expect(challenge('codex', 'abc', true)).toEqual({
        instruction: expect.stringContaining('https://chatgpt.com/settings/usage'),
        answer: 'ChatGPT Pro 500, included usage left, zero credits, automatic reload off, abc',
    });
    expect(challenge('claude', 'abc', true)).toEqual({
        instruction: expect.stringContaining('https://claude.ai/settings/usage'),
        answer: 'Claude Ultra, included usage left, usage credits off, abc',
    });
    for (const provider of ['codex', 'claude'] as const) {
        const next = challenge(provider, 'def', false);
        expect(next.instruction).not.toContain('/usage');
        expect(next.answer).toBe('Run once, def');
    }
});

it('refuses approvals without a terminal', async () => {
    if (!process.stdin.isTTY || !process.stdout.isTTY)
        expect(await confirmRequest('claude', new AbortController().signal, true)).toBe(false);
});

it('rejects an unreviewed native file or link even with the expected version name', () => {
    const { state: { ctx: {home} } }=fixture('claude');
    const dir=join(home,'.local/share/claude/versions');
    mkdirSync(dir,{recursive:true});
    writeFileSync(join(dir,'2.1.358'),'impostor');
    expect(()=>nativeClient('claude',home)).toThrow('Unapproved client');
    renameSync(join(dir,'2.1.358'),join(dir,'other'));
    symlinkSync(join(dir,'other'),join(dir,'2.1.358'));
    expect(()=>nativeClient('claude',home)).toThrow('Unsafe client');
});

it('never inherits API, gateway, tool or profile overrides', () => {
    for (const provider of ['claude','codex'] as const) {
        const {state:{ctx}}=fixture(provider);
        const env=environment(ctx);
        expect(env).toMatchObject({HOME:ctx.home,USER:ctx.user,PATH:'/usr/bin:/bin:/usr/sbin:/sbin'});
        expect(Object.keys(env).sort()).toEqual(['HOME','USER','TMPDIR','LANG','PATH',...(provider==='claude'?
            ['CLAUDE_CODE_TMPDIR','CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC','CLAUDE_CODE_DISABLE_MODEL_ACCESS_FALLBACK',
                'CLAUDE_CODE_DISABLE_REFUSAL_FALLBACK','DISABLE_AUTOUPDATER']:[])].sort());
    }
});

it('fails closed on an expired login and on inconsistent stored account evidence', async () => {
    for (const fault of ['expired','wrong organization','key','tier']) {
        const {state,run}=fixture('claude');
        if(fault==='expired') state.login.loginExpiresAt=new Date(state.now).toISOString();
        if(fault==='wrong organization') state.login.orgId='00000000-0000-4000-8000-000000000002';
        if(fault==='key') Object.assign(state.login,{apiKeySource:'user'});
        if(fault==='tier') state.login.planTier='unknown';
        expect(await run()).toBe('declined');
        expect(state.checked).toBe(1);
        expect(state.launches).toHaveLength(0);
    }
});
