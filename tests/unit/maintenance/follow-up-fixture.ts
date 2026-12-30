import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { vi } from 'vitest';
import { coordination } from '../../../server/scheduling/coordination';
import { Store } from '../../../server/store/store';
import { projectById } from '../../../server/office/projects';
import { GitHubMaintenance } from '../../../server/maintenance/maintenance';
import { followUpCommandFormat } from '../../../server/maintenance/follow-up-provider';
import { Agents } from '../../../server/workers/agents';
import * as processes from '../../../server/workers/process';
import { withAssignment } from '../../../server/workers/assignment-context';
import type { NativeCodexRecord } from '../../../server/workers/offline-codex-session';

export const project = { ...projectById('cms-field-vocabulary'), repo: '/fixture', repository: 'Synthetic/Example' };
export const comment = (issue: number, stamp: string) => ({
    id: 1000 + issue, issue_url: `https://api.github.com/repos/${project.repository}/issues/${issue}`,
    html_url: `https://github.com/${project.repository}/issues/${issue}#issuecomment-${1000 + issue}`,
    url: `https://api.github.com/repos/${project.repository}/issues/comments/${1000 + issue}`,
    user: { login: 'JFusco', id: 1122 }, body: `Evidence for issue ${issue}`, created_at: stamp, updated_at: stamp,
});
export const card = (updatedAt: string) => ({
    id: 'itemId', project: { id: 'projectId', url: project.githubProject!.url }, content: { __typename: 'Issue', number: 19, repository: { nameWithOwner: project.repository } },
    fieldValueByName: { id: 'revision', name: 'In review', optionId: 'review', updatedAt, field: { name: 'Status', id: 'status' } },
});
export function commandFor(issue: number | 'board') {
    const [, post, edit] = followUpCommandFormat(project.repository).split('\n');
    return issue === 'board' ? edit.replace('PROJECT_ID', 'projectId').replace('ITEM_ID', 'itemId').replace('STATUS_FIELD_ID', 'status')
        .replace('OPTION_ID', 'review').replace('NUMBER', '19') : post.replace('NUMBER', String(issue)).replace('TEXT', comment(issue, '').body);
}
export function tools(operations: (number | 'board')[], stamp: string, repo: string, sessionId: string) {
    const at = Date.parse(stamp);
    const rows: NativeCodexRecord[] = [];
    function add(type: string, payload: Record<string, unknown>) { rows.push({ type, timestamp: stamp, payload }); }
    add('session_meta', { id: sessionId, cwd: repo });
    add('event_msg', { type: 'task_started', turn_id: 'turn' });
    for (const [i, operation] of operations.entries()) {
        const cmd = commandFor(operation), call_id = `call-${i}`;
        const options = { cmd, sandbox_permissions: 'require_escalated', justification: 'Synthetic approved operation', max_output_tokens: 5000 };
        add('response_item', { type: 'custom_tool_call', name: 'exec', call_id, input: `text(await tools.exec_command(${JSON.stringify(options)}));` });
        add('event_msg', { type: 'item_completed', turn_id: 'turn', thread_id: sessionId, started_at_ms: at, completed_at_ms: at,
            item: { type: 'CommandExecution', id: `operation-${i}`, command: ['/bin/zsh', '-lc', cmd], cwd: pathToFileURL(repo).href,
                source: 'unified_exec_startup', exit_code: 0, status: 'completed' } });
        const response = operation === 'board' ? { data: { updateProjectV2ItemFieldValue: { clientMutationId: '19', projectV2Item: card(stamp) } } } : comment(operation, stamp);
        const output = { chunk_id: `chunk-${i}`, wall_time_seconds: 0.4, exit_code: 0, original_token_count: 550, output: JSON.stringify(response) };
        add('response_item', { type: 'custom_tool_call_output', call_id, output: [
            { type: 'input_text', text: 'Script completed\nWall time 0.4 seconds\nOutput:\n' }, { type: 'input_text', text: JSON.stringify(output) },
        ] });
    }
    add('event_msg', { type: 'task_complete', turn_id: 'turn', last_agent_message: null, error: { message: 'Prompt rejected' } });
    return rows;
}

const cleanups: (() => void)[] = [];
export function cleanup() {
    for (const close of cleanups.splice(0)) close();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
}

export async function interrupted(operations: (number | 'board')[] = [17, 18, 'board'], change?: (records: NativeCodexRecord[], dir: string) => void) {
    const root = mkdtempSync(resolve(tmpdir(), 'follow-up-'));
    vi.stubEnv('CODEX_HOME', root);
    vi.spyOn(processes, 'processGroupAlive').mockReturnValue(false);
    const repo = { ...project, repo: root };
    const data = resolve(root, 'private');
    const open = () => new Store(resolve(root, 'office.sqlite'), repo, data);
    let store = open();
    cleanups.push(() => { store.close(); rmSync(root, { recursive: true, force: true }); });
    store.state.coordination = coordination();
    mkdirSync(resolve(data, 'handover'), { recursive: true });
    writeFileSync(resolve(data, 'handover', 'policies.json'), JSON.stringify([{ id: 'fixture', prompt: 'Synthetic policy', memory: '' }]));
    const session = crypto.randomUUID();
    let stamp = '', path = '';
    const dispatch = vi.fn<typeof processes.command>(async (program, args, options) => {
        if (program !== 'codex' || args[0] !== 'exec') throw new Error('Unexpected worker command');
        options?.onSpawn?.(2147483646);
        options?.onLine?.(JSON.stringify({ type: 'thread.started', thread_id: session }));
        stamp = new Date().toISOString();
        const directory = resolve(root, 'sessions', stamp.slice(0, 10).replaceAll('-', '/'));
        mkdirSync(directory, { recursive: true });
        path = resolve(directory, `rollout-${stamp.slice(0, 10)}T12-00-00-${session}.jsonl`);
        const rows = tools(operations, stamp, root, session);
        change?.(rows, resolve(data, 'sessions', store.state.workLog![0].id));
        writeFileSync(path, rows.map(row => JSON.stringify(row)).join('\n') + '\n');
        throw new processes.CommandFailure('Prompt rejected. Bearer ghp_testsecret', 'uncertain-effect', true);
    });
    const execute = vi.fn<typeof processes.command>(async (program, args, options) => {
        if (program !== 'gh' || !options?.readOnly || options.probeGitHubQuota !== false || args[2] !== 'github.com')
            throw new Error('Unexpected provider access');
        if (args[3] === 'graphql' && String(options.input).includes('query(') && !String(options.input).includes('mutation'))
            return JSON.stringify({ data: { node: card(stamp) } });
        if (args[4] !== 'GET') throw new Error('Unexpected mutation');
        return JSON.stringify(comment(Number(args[5].split('/').at(-1)) - 1000, stamp));
    });
    const maintenance = () => new GitHubMaintenance(store, new Agents(store, dispatch), execute);
    const run = maintenance().request();
    const claim = store.claimWork({ projectId: repo.id, kind: 'maintenance', id: run.id }, 'worker-owner', 'follow-up')!;
    await withAssignment(claim, 'delivery', () => maintenance().pump(run.id));
    store.finishClaim(claim.id, 'completed');
    const current = () => store.state.maintenance!.runs[0];
    async function check() {
        const reader = store.claimWork({ projectId: repo.id, kind: 'reconciliation', id: 'recovery:' + run.id }, 'reader-owner', 'maintenance-readback')!;
        try { return await withAssignment(reader, 'delivery', () => maintenance().reconcile(run.id)); }
        finally { store.finishClaim(reader.id, 'completed'); }
    }
    return { get store() { return store; }, current, check, path, stamp, execute, dispatch, maintenance, claim, session,
        reopen() { store.close(); store = open(); }, dir: resolve(data, 'sessions', store.state.workLog![0].id) };
}
