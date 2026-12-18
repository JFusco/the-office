import { mkdtempSync, mkdirSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { DatabaseSync } from 'node:sqlite';
import { currentSubscription, accountKey } from '../../../../server/workers/quota/account';
import { confirmedRefusal } from '../../../../server/workers/quota/refusal';
import { QuotaObservations } from '../../../../server/workers/quota/observations';
import { assertQuotaSettings } from '../../../../server/workers/quota/routes';

const roots: string[] = [];
afterEach(() => { for (const root of roots.splice(0)) rmSync(root,{recursive:true,force:true}); });

function fixture() {
    const root = mkdtempSync(resolve(realpathSync(tmpdir()),'office-subscription-')); roots.push(root);
    const member = crypto.randomUUID(), org = crypto.randomUUID(), worker = crypto.randomUUID();
    const cwd = '/example/checkout', projects = resolve(root,'projects');
    mkdirSync(resolve(projects,'-example-checkout'),{recursive:true});
    const native = resolve(projects,'-example-checkout',worker + '.jsonl');
    const owner = {type:'session-owner',sessionId:worker,accountUuid:member,organizationUuid:org};
    const denial = {type:'assistant',sessionId:worker,cwd,isSidechain:false,isApiErrorMessage:true,message:{model:'<synthetic>'},
        error:'rate_limit',apiError:'usage_limit_reached',apiErrorStatus:429,apiErrorType:'rate_limit_error',
        quotaLimits:{status:'rejected',rateLimitType:'seven_day',isUsingOverage:false,resetsAt:1796266800}};
    const terminal = {type:'result',session_id:worker,is_error:true,terminal_reason:'api_error',api_error_status:429,
        api_error_origin:'first_party',api_error_type:'rate_limit_error',api_error:'usage_limit_reached'};
    const login = {key:accountKey(member,org)!,projects};
    const now = new Date('2026-11-30T12:00:00Z');
    const save = (...rows:unknown[]) => writeFileSync(native,rows.map(r => JSON.stringify(r)).join('\n'));
    save(owner,owner,denial);
    const observe = () => confirmedRefusal(login,'project',worker,cwd,terminal,now);
    return {root,member,org,worker,owner,denial,terminal,login,now,save,observe};
}
test('binds the authenticated subscription, original native refusal and provider reset',async() => {
    const f = fixture();
    const status = {loggedIn:true,authMethod:'claude.ai',apiProvider:'firstParty',subscriptionType:'max',orgId:f.org,
        email:'fixture@example.invalid',configDirectory:f.root,projectsDirectory:f.login.projects};
    writeFileSync(resolve(f.root,'.claude.json'),JSON.stringify({oauthAccount:{accountUuid:f.member,organizationUuid:f.org,emailAddress:status.email}}));
    expect(await currentSubscription(async() => JSON.stringify(status),f.root)).toMatchObject(f.login);
    expect(await currentSubscription(async() => JSON.stringify({...status,orgId:crypto.randomUUID()}),f.root)).toBeUndefined();
    expect(f.observe()).toMatchObject({worker:f.worker,account:f.login.key,basis:'provider',until:new Date(1796266800 * 1000).toISOString()});
});
test('rejects conflicting members and non-quota, unrelated, stale or nonterminal signals',() => {
    const f=fixture();
    for (const patch of [{rateLimitType:'seven_day_sonnet'},{status:'allowed_warning'},{resetsAt:1},{isUsingOverage:true}]) {
        f.save(f.owner,{...f.denial,quotaLimits:{...f.denial.quotaLimits,...patch}}); expect(f.observe()).toBeUndefined();
    }
    for (const extra of [{...f.owner,accountUuid:crypto.randomUUID()},{...f.denial,isApiErrorMessage:false},{...f.denial,sessionId:crypto.randomUUID()}]) {
        f.save(f.owner,f.denial,extra); expect(f.observe()).toBeUndefined();
    }
    f.save(f.owner,{...f.denial,quotaLimits:{...f.denial.quotaLimits,rateLimitType:'five_hour'}},f.denial);
    expect(f.observe()).toBeUndefined();
    f.save(f.owner,{type:'user',sessionId:crypto.randomUUID()},f.denial);
    expect(f.observe()).toBeUndefined();
    f.save(f.owner,f.denial);
    f.terminal.api_error='rate_limit_error'; expect(f.observe()).toBeUndefined();
});
test('a missing reset has a fixed cooldown and one account observation survives reopening',() => {
    const f=fixture(), path=resolve(f.root,'control.sqlite');
    f.save(f.owner,{...f.denial,quotaLimits:{...f.denial.quotaLimits,resetsAt:undefined}});
    const event=f.observe()!;
    expect(event.basis).toBe('cooldown');
    const db=new DatabaseSync(path);new QuotaObservations(db).record(event);db.close();
    const reopened=new DatabaseSync(path);
    try {
        const holds=new QuotaObservations(reopened);
        holds.record({...event,until:'2026-12-02T00:00:00.000Z'});
        expect(holds.active(f.login.key,f.now)).toEqual(event);
        expect(holds.active(accountKey(crypto.randomUUID(),f.org)!,f.now)).toBeUndefined();
        expect(holds.active(f.login.key,new Date(f.now.getTime()+15*60000))).toBeUndefined();
    } finally { reopened.close(); }
});
test('only a single configured developer Codex route per supported stage qualifies',() => {
    const setting={provider:'codex',role:'developer',stage:'implement',model:'gpt-6-astra',effort:'high'};
    assertQuotaSettings([setting]);
    for (const value of [[setting,setting],[{...setting,role:'lead'}],[{...setting,stage:'review'}],[{...setting,effort:'unsafe'}]])
        expect(() => assertQuotaSettings(value)).toThrow();
});

test('only the same-session Anthropic login route is inert in a single-turn refusal', () => {
    const f = fixture();
    Object.assign(f.terminal, { num_turns: 1, safety_stops: 0, permission_denials: [], subagent_stats: { spawned: 0 } });
    const prompt = { type: 'user', sessionId: f.worker, message: { content: 'Update the base' } };
    const denied = { ...f.denial, failedResponseHadNoToolCall: true, message: { ...f.denial.message, content: [{ type: 'text' }] } };
    const route = { type: 'api-request-route', sessionId: f.worker, provider: 'anthropic', credential: 'login' };
    f.save(f.owner, prompt, route, route, route, route, denied);
    expect(f.observe()?.replaySafe).toBe(true);
    for (const patch of [{ sessionId: undefined }, { sessionId: crypto.randomUUID() }, { provider: 'other' },
        { credential: 'other' }, { type: 'unknown' }, { tool_use: {} }, { isSidechain: true }]) {
        f.save(f.owner, prompt, route, { ...route, ...patch }, denied);
        expect(f.observe()?.replaySafe).not.toBe(true);
    }
    f.save(f.owner, prompt, route, { ...denied, failedResponseHadNoToolCall: false });
    expect(f.observe()?.replaySafe).toBe(false);
});
