import { randomUUID } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, vi } from 'vitest';
import { sha } from '../../../server/store/readback-evidence';
import type { RepairSessionInput } from '../../../server/overlord/repair-session';
import { repairRoutes, type RepairTask } from '../../../server/telemetry/repair-routes';
import { repairCli } from '../../../server/workers/repair-cli';
import { dayDirs } from '../../../server/telemetry/codex-rollout-file';
import type { command } from '../../../server/workers/process';
import { rollout } from '../telemetry/support/rollout';

const roots: string[] = [];
afterEach(() => {
    vi.unstubAllEnvs();
    for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});
export const head = 'b'.repeat(40);
export const review: RepairTask = { stage: 'review', writer: { provider: 'claude', session: randomUUID(), head }, allowSameProvider: false };
const lines = (events: object[]) => events.map(event => JSON.stringify(event)).join('\n');
export function fixture(task: RepairTask = { stage: 'investigate' }) {
    const home = realpathSync(mkdtempSync(join(tmpdir(), 'repair-fixture-')));
    roots.push(home);
    vi.stubEnv('HOME', home);
    if (homedir() !== home) throw Error('Unisolated test home');
    const dir = join(home, 'case'), checks = join(home, 'checks.json'), id = sha(randomUUID());
    const configDirectory = join(home, '.claude'), projectsDirectory = join(configDirectory, 'projects');
    mkdirSync(projectsDirectory, { recursive: true });
    const orgId = randomUUID(), email = 'fixture@example.invalid';
    writeFileSync(join(home, '.claude.json'), JSON.stringify({ oauthAccount: { emailAddress: email, organizationUuid: orgId, accountUuid: randomUUID() } }));
    mkdirSync(dir, { mode: 0o700 });
    const executables = { codex: join(home, 'codex'), claude: join(home, 'claude') };
    for (const file of Object.values(executables)) writeFileSync(file, 'inert', { mode: 0o700 });
    const input: RepairSessionInput = { dir, head, id, task, policy: { allowed: ['codex', 'claude'], proof: 'either' },
        qualification: { checks, sha256: '', executables, held: () => false }, prompt: 'Respond with OK.',
        schema: { type: 'object', properties: { value: { type: 'string' } }, required: ['value'], additionalProperties: false },
        current: () => true };
    const selection = repairRoutes(task, input.policy);
    if (selection.state !== 'eligible') throw Error('Expected a fixture route');
    const at = new Date().toISOString();
    const cases = selection.routes.map(({ provider, readOnly, model, effort }) => ({
        provider, readOnly, requested: { model, effort }, stage: task.stage, startedAt: at, finish: at, version: 'fixture',
        passed: true, identity: repairCli(provider, executables[provider])!.identity,
        observed: { model, effort: provider === 'claude' ? null : effort }, files: true, structured: true, code: 0,
        signedIn: true, accountVerified: true, gaps: [],
    }));
    const evidence = { login: process.getuid!(), launchd: true, startedAt: at, finishedAt: at, cases };
    function pin() {
        writeFileSync(checks, JSON.stringify(evidence), { mode: 0o600 });
        input.qualification.sha256 = sha(JSON.stringify(evidence));
    }
    pin();
    const session = randomUUID(), result = { value: 'OK' };
    const [day] = dayDirs(join(home, '.codex'), at);
    let path = join(day, 'rollout-now-' + session + '.jsonl');
    mkdirSync(day, { recursive: true });
    writeFileSync(join(home, '.codex', 'auth.json'), '{}', { mode: 0o600 });
    const invoke: typeof command = async (_program, args, options) => {
        if (args[3] === '--version') return 'fixture';
        if (args[3] === 'auth') return JSON.stringify({ loggedIn: true, authMethod: 'claude.ai', apiProvider: 'firstParty',
            subscriptionType: 'pro', configDirectory, projectsDirectory, email, orgId });
        if (args[3] === 'login') { options!.onOutput!('stderr', 'Logged in using ChatGPT'); return ''; }
        const model = args[args.indexOf('--model') + 1];
        if (args[2] === executables.claude) {
            const session_id = args[args.indexOf('--session-id') + 1];
            return lines([{ type: 'assistant', session_id, message: { model } },
                { type: 'result', subtype: 'success', session_id, modelUsage: { [model]: {} }, structured_output: result }]);
        }
        const text = JSON.stringify(result);
        const native = rollout(session, [{ input: 10, output: 3 }], { model, effort: cases.find(c => c.provider === 'codex')!.requested.effort })
            .replace('"originator"', '"cwd":' + JSON.stringify(options!.cwd) + ',"originator"')
            .replace('"task_complete"', '"task_complete","last_agent_message":' + JSON.stringify(text));
        const [fresh] = dayDirs(options!.replaceEnv!.CODEX_HOME, at);
        mkdirSync(fresh, { recursive: true });
        path = join(fresh, 'rollout-now-' + session + '.jsonl');
        writeFileSync(path, native);
        return lines([{ type: 'thread.started', thread_id: session }, { type: 'turn.started' },
            { type: 'item.completed', item: { type: 'agent_message', text } }, { type: 'turn.completed' }]);
    };
    const execute = vi.fn(invoke);
    const read = (kind = 'attempts') => JSON.parse(readFileSync(join(dir, id + '.' + kind + '.json'), 'utf8'));
    return { input, execute, invoke, read, pin, evidence, session, result, get path() { return path; } };
}
