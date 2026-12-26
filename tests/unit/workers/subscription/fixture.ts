import { afterEach, vi } from 'vitest';
import { mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { randomUUID } from 'node:crypto';
import { records, writeThread } from '../../telemetry/attribution/records';
import { schema, type Context } from '../../../../server/workers/subscription/request';
import { reserve } from '../../../../server/workers/subscription/slot';
import { admit } from '../../../../server/workers/subscription/admit';
import { CommandFailure } from '../../../../server/workers/process';
import type { CommandOptions } from '../../../../server/workers/spawn-command';

// Never consult real machine policy or workspace ancestors in these tests.
const external = vi.hoisted(() => new Map<string,boolean>());
vi.mock('node:fs', async importOriginal => {
    const fs = await importOriginal<typeof import('node:fs')>();
    return { ...fs, lstatSync(path: string, options: any) {
        if (external.has(path)) return external.get(path) ? {} : undefined;
        return fs.lstatSync(path, options);
    } };
});

const cleanups: (() => void)[] = [];
afterEach(() => { while (cleanups.length) cleanups.pop()!(); });

export function nativeLimit(): never {
    throw Object.assign(new CommandFailure('limit', 'other', true), { nativeExitCode: 1 });
}

export function fixture(provider: Context['provider']) {
    const dir = realpathSync(mkdtempSync(join(tmpdir(), 'pilot-')));
    cleanups.push(() => rmSync(dir, { recursive: true, force: true }));
    const home = join(dir, 'home'), root = join(dir, 'scratch'), session = randomUUID();
    const ctx = { home, root, user: 'operator', provider, session, tag: '0a14123456789abcdef01234' };
    const markers = ['/etc/codex', '/Library/Application Support/ClaudeCode'];
    for (const domain of ['com.openai.codex.plist','com.anthropic.claudecode.plist']) {
        markers.push(join('/Library/Managed Preferences',domain),join('/Library/Managed Preferences',ctx.user,domain));
    }
    for(let ancestor = join(dir,'..'); ; ancestor = join(ancestor,'..')) {
        for (const marker of ['.git','.codex','.claude','.mcp.json','AGENTS.md','CLAUDE.md'])
            markers.push(join(ancestor,marker));
        if (ancestor==='/') break;
    }
    for(const marker of markers) external.set(marker,false);
    cleanups.push(()=>external.clear());
    const auth = join(home, '.codex', 'auth.json');
    for (const name of [join(home,'.codex'), join(root,'empty'), join(root,'temp')]) mkdirSync(name,{recursive:true});
    writeFileSync(auth, 'synthetic');
    writeFileSync(join(root, 'output.json'), JSON.stringify(schema));
    const now = Date.parse('2026-12-20T14:00:00Z');
    const controller = new AbortController();
    const organization = '00000000-0000-4000-8000-000000000001';
    const login = { loggedIn: true, authMethod: 'claude.ai', apiProvider: 'firstParty', storedClaudeAiLogin: true,
        subscriptionType: 'max', planTier: 'max_20x', configDirectory: join(home,'.claude'), orgId: organization,
        storedLoginOrganizationUuid: organization, email: 'test@example.invalid', loginExpiresAt: new Date(now+3600000).toISOString() };
    const answer = '{"answer":"0a14123456789abcdef01234-50"}', model = 'claude-opus-5-5';
    const rows: any[] = provider === 'claude' ? [
        { type:'system', subtype:'init', tools:[], mcp_servers:[], session_id:session, model },
        { type:'assistant', session_id:session, message:{ id:'msg_1', model, content:[{type:'text',text:answer}] } },
        { type:'result', subtype:'success', is_error:false, result:answer, session_id:session, num_turns:1, permission_denials:[], modelUsage:{[model]:{}} },
    ] : [
        { type:'thread.started',thread_id:session }, {type:'turn.started'},
        { type:'item.completed',item:{type:'agent_message',text:answer} }, { type:'turn.completed' },
    ];
    const log: any[] = records(session, null);
    log.at(-1).payload.last_agent_message = answer;
    Object.assign(log[0].payload, {cwd: join(root,'empty'), model_provider:'openai', cli_version:'0.180.0'});
    const state = {
        revision: 'd'.repeat(40), ctx, external, controller, auth, login, rows, log, now, dir, checked:0, usageChecks: [] as boolean[], approved:true, failRelease:false, holds: [] as string[], records: [] as string[], launches: [] as string[][],
        receiptDirectory: join(home, '.codex'), nativeHomes: [] as [unknown, unknown][],
        client: { path:join(home,provider), verify: () => {} },
        before: (_args: string[], _options: CommandOptions) => {},
        onRun: () => {},
        onStatus: () => {},
        status: 'Logged in using ChatGPT', probes: [] as string[][],
    };
    const claim = () => reserve(join(dir, 'slot'), () => state.now);
    async function run() {
        const slot = claim();
        if (state.failRelease) slot.release = () => { throw Error('synthetic release failure'); };
        try {
            return await admit(ctx, slot, state.client, async (path, args, options={}) => {
                const probe = args.includes('status');
                if (!probe) state.before(args, options);
                options.checkLaunch!(path, args, options.cwd, { NODE_V8_COVERAGE:undefined, ...options.replaceEnv }, undefined, undefined);
                state.nativeHomes.push([options.replaceEnv?.HOME, options.replaceEnv?.CODEX_HOME]);
                if (probe) {
                    state.checked++;
                    state.probes.push(args);
                    state.onStatus();
                    if (provider === 'claude') return JSON.stringify(login);
                    options.onOutput!('stderr', state.status);
                    return '';
                }
                state.launches.push(args);
                if (provider === 'codex') writeThread(state.receiptDirectory,new Date(now).toISOString(),session,null,log);
                const output = rows.map(e => JSON.stringify(e)).join('\n');
                options.onOutput!('stdout',output);
                state.onRun();
                return output;
            }, async (_, _signal, checkUsage) => {
                state.usageChecks.push(checkUsage);
                return state.approved;
            }, () => state.now, controller.signal, (step, record) => {
                state.holds.push(step);
                if (record) state.records.push(record);
            }, () => state.revision);
        } finally { slot.close(); }
    }
    return { state, run, claim };
}
