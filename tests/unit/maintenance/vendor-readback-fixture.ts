import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { randomUUID } from 'node:crypto';
import { vi } from 'vitest';
import { coordination } from '../../../server/scheduling/coordination';
import { Store } from '../../../server/store/store';
import { projectById } from '../../../server/office/projects';
import { workerProfile } from '../../../server/workers/worker-profiles';
import { artifact } from '../../../server/store/readback-evidence';
import { withAssignment } from '../../../server/workers/assignment-context';
import type { MaintenanceRun, TeamMessage, WorkTime } from '../../../src/shared';
import type { NativeCodexRecord } from '../../../server/workers/offline-codex-session';

const start = Date.parse('2026-11-01T00:00:00Z');
export const when = (seconds: number) => new Date(start + seconds * 1000).toISOString();

const caps = [[6000, 3000], [5000, 2000, 1000], [1000, 4500], [2000], [11000], [7000, 2000], [2000], [5500], [2500], [3500], [1800], [2000], [1000, 1000], [2000], [4200]];
const approvals = new Set(['3.1', '4.1', '7.1', '9.1', '11.1', '12.1', '13.2', '14.1', '15.1']);
const toolInventory = 'text(ALL_TOOLS.filter(x=>/github/.test(x.name)).map(x=>({name:x.name,description:x.description.slice(0,85)})));';

function commandHistory(worker: WorkTime, repo: string) {
    const time = when(4), rows: NativeCodexRecord[] = [];
    const add = (type: string, payload: Record<string, unknown>, n = 1) => {
        for (let i = 0; i < n; i++) rows.push({ type, timestamp: time, payload });
    };
    add('response_item', { type: 'additional_tools', role: 'developer' });
    for (const [role, n] of [['developer', 5], ['user', 2], ['assistant', 6]] as const) add('response_item', { type: 'message', role }, n);
    add('world_state', {}, 2);
    add('turn_context', {});
    add('event_msg', { type: 'thread_settings_applied' });
    for (const [type, n] of [['UserMessage', 1], ['AgentMessage', 6], ['Reasoning', 13]] as const) {
        add('event_msg', { type: 'item_completed', item: { type } }, n);
    }
    add('response_item', { type: 'reasoning' }, 13);
    add('token_usage_record', {}, 16);
    add('event_msg', { type: 'token_count' }, 16);
    for (const [index, options] of caps.entries()) {
        const pair = index + 1, callId = `call-${pair}`;
        const commands = options.map((_, i) => `printf "synthetic fixture ${pair}.${i + 1}"`);
        const body = commands.map((cmd, i) => {
            const approved = approvals.has(`${pair}.${i + 1}`);
            const flags = approved ? { sandbox_permissions: 'require_escalated', justification: 'Synthetic approval' } : {};
            const prefix = pair === 3 && i === 0 ? { prefix_rule: ['gh', 'api'] } : {};
            return `text(await tools.exec_command(${JSON.stringify({ cmd, max_output_tokens: options[i], ...flags, ...prefix })}));`;
        }).join('\n');
        add('response_item', { type: 'custom_tool_call', name: 'exec', call_id: callId, input: pair === 1 ? `${toolInventory}\n${body}` : body });
        const exit = (index: number) => pair === 2 && index > 0 ? 1 : 0;
        for (const [i, cmd] of commands.entries()) {
            add('event_msg', { type: 'item_completed', turn_id: 'turn', thread_id: worker.sessionId, started_at_ms: start + 4000, completed_at_ms: start + 4001,
                item: { type: 'CommandExecution', id: `command-${pair}-${i}`, command: ['/bin/zsh', '-lc', cmd],
                    cwd: pathToFileURL(repo).href, source: 'unified_exec_startup', exit_code: exit(i), status: exit(i) ? 'failed' : 'completed' } });
        }
        const text = (value: string) => ({ type: 'input_text', text: value });
        const header = pair === 1 ? [text('[]')] : [];
        const results = commands.map((_, i) => {
            const cap = pair === 5 ? 'Warning: truncated output (original token count: 99999)\nTotal output lines: 3\n\n' : '';
            return text(cap + JSON.stringify({ chunk_id: `chunk-${pair}-${i}`, wall_time_seconds: 1, exit_code: exit(i),
                original_token_count: 6, output: cap ? '...100 tokens truncated...' : 'synthetic read evidence' }));
        });
        add('response_item', { type: 'custom_tool_call_output', call_id: callId, output: [text('Script completed\nWall time 1.3 seconds\nOutput:\n'), ...header, ...results] });
    }
    return rows;
}

export function vendorReadbackFixture() {
    const root = mkdtempSync(resolve(tmpdir(), 'office-vendor-readback-'));
    const project = { ...projectById('cms-field-vocabulary'), repo: root, repository: 'Synthetic/Example' };
    let second = 0;
    const database = resolve(root, 'office.sqlite'), data = resolve(root, 'office-data'), nativeRoot = resolve(root, 'native');
    const open = () => new Store(database, project, data, { now: () => new Date(when(second)), monotonic: () => 0 });
    let store = open();
    const diagnostic = 'Invalid schema for response_format \'fixture\': At schema path /properties/syntheticField, format "uri" is not supported for strict schemas';
    const error = `Error: codex exited 1: ${diagnostic}`;
    const run: MaintenanceRun = {
        id: 'run-fixture', checkpointId: 'checkpoint-fixture', status: 'blocked', weekly: true, stage: 'vendor-review', error,
        requestedAt: when(0), startedAt: when(1), endedAt: when(16), steps: [],
    };
    store.state.coordination = coordination();
    store.state.coordination.checkpoints.push({
        id: run.checkpointId!, runId: run.id, status: 'blocked', date: '2026-11-01', dueAt: when(0), requestedAt: run.requestedAt,
        startedAt: run.startedAt, endedAt: run.endedAt, detail: error,
    });
    store.state.maintenance = { runs: [run], ledger: 'Original ledger', lastDaily: '', lastWeekly: '' };

    function assignment(stage: string, started: number, ended: number, pid: number) {
        second = started - 1;
        const claim = store.claimWork({ projectId: project.id, kind: 'maintenance', id: run.id }, 'original-fixture', 'follow-up')!;
        second = ended;
        store.finishClaim(claim.id, 'completed');
        const failed = stage === 'vendor-review';
        const worker: WorkTime = {
            id: `worker-${stage}`, sessionId: `session-${stage}`, role: 'pm',
            effortKind: 'administrative', status: failed ? 'failed' : 'completed', stage, lane: 'delivery', provider: 'codex',
            ticket: '', task: 'Synthetic attempt', requestId: run.id, claimId: claim.id, startedAt: when(started),
            endedAt: when(ended), lastHeartbeatAt: when(ended), processId: pid, elapsedMs: (ended - started) * 1000,
            queuedMs: 0, inputTokens: null, outputTokens: null, model: '', effort: '', durationUncertain: false, reportedAt: '',
            ...(failed ? { failure: { category: 'other', dispatched: true, detail: error } } : { executionStatus: 'completed' }),
        };
        const dir = resolve(data, 'sessions', worker.id);
        mkdirSync(dir, { recursive: true });
        const put = (name: string, value: unknown) => writeFileSync(resolve(dir, name), JSON.stringify(value));
        const profile = workerProfile(stage, failed);
        put('assignment.json', { id: worker.id, claimId: claim.id, lane: 'delivery', stage, role: 'pm',
            work: claim.work, scope: { repository: project.repository, worktree: project.repo, artifacts: dir }, profile: profile.name });
        put('assignment-identity.json', { attemptId: worker.id, requestId: run.id, projectId: project.id, repository: project.repository, role: 'pm', threadId: worker.sessionId });
        put('provider.json', { project: project.id, repository: project.repository, provider: 'codex', role: 'pm', readOnly: failed });
        put('capabilities.json', profile);
        put('schema.json', { type: 'object', properties: { syntheticField: { type: 'string', format: 'uri' } } });
        const nativeDir = resolve(nativeRoot, '2026/11/01'), nativePath = resolve(nativeDir, `rollout-${worker.sessionId}.jsonl`);
        mkdirSync(nativeDir, { recursive: true });
        function native(interior: NativeCodexRecord[], complete: Record<string, unknown>) {
            const rows = [
                { type: 'session_meta', timestamp: when(started), payload: { cli_version: '0.171.0', id: worker.sessionId, cwd: project.repo } },
                { type: 'event_msg', timestamp: when(started + 1), payload: { type: 'task_started', turn_id: 'turn', root_turn_id: 'turn', started_at: start / 1000 + started + 1 } },
                ...interior,
                { type: 'event_msg', timestamp: when(ended - 2), payload: { type: 'task_complete', turn_id: 'turn', root_turn_id: 'turn',
                    started_at: start / 1000 + started + 1, completed_at: start / 1000 + ended - 2, ...complete } },
            ];
            writeFileSync(nativePath, rows.map(row => JSON.stringify(row)).join('\n') + '\n');
        }
        return { worker, nativePath, native, dir, put };
    }

    const followUp = assignment('follow-up', 2, 8, 2147483580), vendor = assignment('vendor-review', 10, 16, 2147483581);
    store.state.workLog = [followUp.worker, vendor.worker];
    const runDir = resolve(data, 'runs', run.id);
    mkdirSync(runDir, { recursive: true });
    const rows = [101, 102].map((issue, index) => {
        const id = 200 + index, body = `Synthetic comment ${issue}`, timestamp = when(5);
        const comment = { id, issue_url: `https://api.github.com/repos/${project.repository}/issues/${issue}`,
            html_url: `https://github.com/${project.repository}/issues/${issue}#issuecomment-${id}`,
            url: `https://api.github.com/repos/${project.repository}/issues/comments/${id}`, user: { id: 55, login: 'fixture-author' },
            body, created_at: timestamp, updated_at: timestamp };
        for (const kind of ['write', 'readback']) writeFileSync(resolve(runDir, `${kind}-comment-${issue}.json`), JSON.stringify(comment));
        return { issue, comment, body, target: comment.html_url };
    });
    const result = { outcome: 'passed' as const, approach: null, checks: [], summary: 'Synthetic completed follow-up', ledger: 'Synthetic ledger', blocker: '', candidates: [],
        receipts: rows.map((row, i) => ({ id: `receipt-${i}`, action: 'add issue evidence comment', target: row.target, verified: true, uncertain: false, detail: 'Synthetic verification' })) };
    run.steps.push({ role: 'pm', stage: 'follow-up', at: when(9), result });
    const putVendor = (extra: Record<string, unknown> = {}) => vendor.native([{ type: 'turn_context', timestamp: when(12), payload: {} }], {
        last_agent_message: null, error: { codex_error_info: 'other', message: JSON.stringify({ type: 'error', status: 400,
            error: { type: 'invalid_request_error', code: 'invalid_json_schema', param: 'text.format.schema', message: diagnostic } }) }, ...extra,
    });
    putVendor();
    vendor.put('error.json', { session: vendor.worker.sessionId, provider: 'codex', error, at: when(15) });
    vendor.put('process-lifecycle.json', { version: 1, processGroup: vendor.worker.processId, providerTerminalObserved: true, outcome: 'failed',
        probeCount: 1, omittedEvents: 0, snapshots: [], events: [{ at: when(10), phase: 'spawn' },
            { at: when(14), phase: 'exit', code: 1, signal: null }, { at: when(14), phase: 'close', code: 1, signal: null },
            { at: when(14), phase: 'probe', state: 'absent', errno: 'ESRCH' }, { at: when(14), phase: 'settled' }] });
    followUp.put('result.json', { session: followUp.worker.sessionId, provider: 'codex', result });
    followUp.put('completed-output.json', result);
    followUp.put('execution-completion.json', { workerId: followUp.worker.id, session: followUp.worker.sessionId, provider: 'codex',
        resultSha256: artifact(store, resolve(followUp.dir, 'result.json')).sha256 });
    followUp.native(commandHistory(followUp.worker, project.repo), { last_agent_message: JSON.stringify(result) });
    writeFileSync(resolve(runDir, '1-follow-up.json'), JSON.stringify(result));
    second = 30;
    store.save();

    const execute = vi.fn(async (bin: string, args: string[]) => {
        if (bin === 'python3') return JSON.stringify(rows.map(({ issue, body, target }) => ({ issue, body, target })));
        if (bin !== 'gh' || args[4] !== 'GET') throw new Error('Unexpected external command in synthetic fixture');
        const row = rows.find(row => args[5] === `repos/${project.repository}/issues/comments/${row.comment.id}`);
        if (!row) throw new Error('Unexpected GitHub read target');
        return JSON.stringify(row.comment);
    });
    const currentRun = () => store.state.maintenance!.runs[0];
    function request(status: TeamMessage['status'] = 'working') {
        const id = randomUUID();
        const message: TeamMessage = { id, requestId: id, from: 'human', to: 'pm', ticket: '', actionId: `maintenance:${run.id}`, body: 'Verify',
            status, createdAt: when(second), sessionId: '', recheck: true, error: '', recipients: [], receipts: [] };
        store.state.messages.push(message);
        store.save();
        return message;
    }
    function owned<T>(message: TeamMessage, run: () => T): T {
        const claim = store.claimWork({ projectId: project.id, kind: 'conversation', id: message.id }, 'fixture-reader', 'conversation:pm')!;
        return withAssignment(claim, 'delivery', run);
    }
    return {
        get store() { return store; }, currentRun, nativeRoot, vendor, followUp, rows, error, execute, putVendor, request, owned,
        save: () => store.save(), reopen: () => { store.close(); store = open(); }, close: () => { store.close(); rmSync(root, { recursive: true, force: true }); },
        originalError: () => readFileSync(resolve(vendor.dir, 'error.json'), 'utf8'),
    };
}
