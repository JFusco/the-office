import { lstatSync, readdirSync, realpathSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { readBoundedBytesNoFollowSync } from '../store/owned-artifact';
import { parseCodexRollout } from '../telemetry/codex-rollout';
import { dayDirs } from '../telemetry/codex-rollout-file';
import { boundCodexResult } from '../workers/bound-codex';
import { ClaudeStream } from '../workers/claude';
import type { RepairAttempt } from '../workers/quota/repair-selection';

const invalid = () => Error('Missing or inconsistent independent session proof');

function files(dir: string) {
    if (!lstatSync(dir, { throwIfNoEntry: false })) return [];
    if (realpathSync(dir) !== dir) throw invalid();
    return readdirSync(dir);
}

function rollouts(at: string, root = join(homedir(), '.codex')) {
    return dayDirs(root, at).flatMap(dir => files(dir).flatMap(name => {
        const id = /^rollout-.*-([a-f0-9-]{36})\.jsonl$/.exec(name)?.[1];
        return id ? [{ id, path: join(dir, name) }] : [];
    }));
}

/** Snapshot identities before dispatch. Claude's native session id is the harness's new attempt UUID. */
export function priorSessions(attempt: RepairAttempt) {
    if (attempt.route.provider === 'codex') return new Set(rollouts(attempt.checkedAt).map(entry => entry.id));
    const projects = join(homedir(), '.claude', 'projects');
    const exists = files(projects).some(name =>
        lstatSync(join(projects, name, attempt.id + '.jsonl'), { throwIfNoEntry: false }));
    if (exists) throw invalid();
    return new Set<string>();
}

export function sessionReceipt(attempt: RepairAttempt, cwd: string, raw: string, prior: ReadonlySet<string>, codex: string) {
    const events = raw.split('\n').filter(line => line.trim()).map(line => JSON.parse(line));
    const { route } = attempt;
    if (route.provider === 'claude') {
        const stream = new ClaudeStream();
        for (const event of events) {
            if (event.type === 'error' || event.parent_tool_use_id || event.isApiErrorMessage ||
                event.type === 'assistant' && event.session_id !== attempt.id ||
                event.permission_denials?.length || event.subagent_stats?.spawned ||
                event.type === 'system' && event.tools?.some((name: string) => name !== 'StructuredOutput') ||
                event.message?.content?.some?.((c: any) =>
                c.type === 'tool_use' && c.name !== 'StructuredOutput')) throw invalid();
            stream.consume(event);
        }
        if (prior.has(attempt.id) || stream.quotaTerminal(attempt.id)?.session_id !== attempt.id) throw invalid();
        const { data, model, usage } = stream.finish(attempt.id);
        if (!model || model !== route.model) throw invalid();
        return { session: attempt.id, result: data, model, effort: null, usage };
    }
    const session = events[0]?.thread_id;
    if (typeof session !== 'string' || prior.has(session) || events.some(e =>
        !['thread.started', 'turn.started', 'turn.completed', 'item.started', 'item.updated', 'item.completed'].includes(e.type) ||
        e.item && !['reasoning', 'agent_message'].includes(e.item.type))) throw invalid();
    const message = boundCodexResult(raw, session);
    const matches = rollouts(attempt.checkedAt, codex).filter(entry => entry.id === session);
    if (matches.length !== 1) throw invalid();
    const file = readBoundedBytesNoFollowSync(matches[0].path, 16 * 1024 * 1024, process.getuid?.());
    if ('reason' in file) throw invalid();
    const text = file.bytes.toString('utf8'), audit = parseCodexRollout(text, session);
    const rows = text.split('\n').filter(line => line.trim()).map(line => JSON.parse(line));
    const meta = rows.filter(r => r.type === 'session_meta');
    const completed = rows.filter(r => r.type === 'event_msg' && r.payload?.type === 'task_complete');
    if (meta.length !== 1 || meta[0].payload.cwd !== cwd || meta[0].payload.parent_thread_id ||
        completed.length !== 1 || completed[0].payload.last_agent_message !== message ||
        rows.some(r => {
            if (r.type !== 'response_item') return false;
            const p = r.payload;
            // Native exec advertises tool definitions as metadata even on a text-only turn.
            // A call, result or unknown response item is never a text-only completion.
            if (p?.type === 'additional_tools') return !Array.isArray(p.tools) ||
                Object.keys(p).some(k => !['type', 'id', 'role', 'tools'].includes(k));
            return !['message','reasoning'].includes(p?.type);
        }) ||
        audit.gaps.length || audit.models.length !== 1 || audit.models[0] !== route.model ||
        audit.efforts.length !== 1 || audit.efforts[0] !== route.effort ||
        audit.requests.some(r => r.effort !== route.effort || r.turnId !== completed[0].payload.turn_id)) throw invalid();
    return { session, result: JSON.parse(message), model: route.model, effort: route.effort,
        usage: audit.requests.map(({ input, cachedInput, output, reasoningOutput }) => ({ input, cachedInput, output, reasoningOutput })) };
}
