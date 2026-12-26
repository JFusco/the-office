import { readdirSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import { attributedThread } from '../../telemetry/attributed-thread';
import { readBoundedNoFollowSync } from '../../store/owned-artifact';
import { createdAt, dayDirs, ROLLOUT_MAX_BYTES } from '../../telemetry/codex-rollout-file';
import { CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL } from '../../telemetry/model-routes';
import { codexHome } from './codex-home';
import { initialCatalog } from './catalog';
import type { Context } from './request';

export function codexResult(ctx: Context, rows: Record<string, any>[], started: number,
    checking: (step: 'Codex receipt' | 'Codex request count') => void) {
    if (rows[0]?.type !== 'thread.started' || rows[1]?.type !== 'turn.started' || rows.at(-1)?.type !== 'turn.completed')
        throw Error('Invalid Codex turn');
    if (ctx.review?.recovery && rows.some(row => row.error != null || row.item?.error != null ||
        row.status === 'failed' || row.item?.status === 'failed' || row.is_error))
        throw Error('Conflicting Codex status');
    const items = rows.slice(2, -1);
    const messages = items.filter(e => e.item?.type === 'agent_message');
    if (messages.length !== 1 || items.some(e => e.type !== 'item.completed' ||
        !['reasoning','agent_message'].includes(e.item?.type))) throw Error('Unexpected Codex output');
    const id = rows[0].thread_id, answer = messages[0].item.text;
    if (typeof answer !== 'string') throw Error('Invalid Codex answer');
    checking('Codex receipt');
    const text = inspectCodexThread(ctx, id, started, answer);
    checking('Codex request count');
    const parsed = attributedThread(text, { id, parent: null }, 'writer', CODEX_DEFAULT_MODEL, CODEX_DEFAULT_EFFORT);
    if (parsed.requests.length !== 1) throw Error('Unexpected request count');
    return answer;
}

function matchesReply(content: unknown, kind: 'Text' | 'output_text', answer?: string) {
    return answer !== undefined && Array.isArray(content) && content.length > 0 &&
        content.every(part => part?.type === kind && typeof part.text === 'string') &&
        content.map(part => part.text).join('') === answer;
}

// Inspect only the exact new thread. A named refusal must have no recorded answer.
export function inspectCodexThread(ctx: Context, id: unknown, started: number, answer?: string) {
    if (typeof id !== 'string' || !/^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(id))
        throw Error('Invalid Codex thread ID');
    const paths: string[] = [];
    for (const dir of dayDirs(codexHome(ctx), new Date(started).toISOString())) {
        let names;
        try { names = readdirSync(dir); }
        catch (e) { if ((e as NodeJS.ErrnoException).code === 'ENOENT') continue; throw e; }
        for (const name of names) {
            if (!name.endsWith('-' + id + '.jsonl')) continue;
            if ((createdAt(name) ?? 0) < started - 1000) throw Error('Old thread');
            paths.push(join(dir, name));
        }
    }
    if (paths.length !== 1 || realpathSync(paths[0]) !== paths[0]) throw Error('Missing unique thread');
    const data = readBoundedNoFollowSync(paths[0], ROLLOUT_MAX_BYTES, { singleLink: true });
    if ('reason' in data) throw Error('Unavailable thread');
    const meta = JSON.parse(data.text.split('\n', 1)[0]);
    if (meta.type !== 'session_meta' || meta.payload.id !== id || meta.payload.cwd !== join(ctx.root, 'empty') ||
        meta.payload.model_provider !== 'openai' || meta.payload.cli_version !== '0.180.0') throw Error('Wrong context');
    let completed = false, agentSeen = false;
    let assistantSeen = false, index = 0, startedFirst = false;
    for (const line of data.text.split('\n')) {
        if (!line.trim()) continue;
        const { type, payload } = JSON.parse(line);
        if (index === 1) startedFirst = type === 'event_msg' && payload.type === 'task_started';
        const catalogPosition = index++ === 2 && startedFirst;
        if (type === 'response_item' && catalogPosition && initialCatalog(payload)) continue;
        if (type === 'token_usage_record' && payload.model !== undefined && payload.model !== CODEX_DEFAULT_MODEL)
            throw Error('Conflicting response model');
        if (type === 'event_msg') {
            if (!['task_started', 'thread_settings_applied', 'item_completed', 'token_count', 'task_complete'].includes(payload.type) ||
                payload.error != null || (payload.type === 'item_completed' &&
                    !['UserMessage', 'AgentMessage', 'Reasoning'].includes(payload.item?.type)))
                throw Error('Unexpected Codex activity');
            if (payload.type === 'item_completed' && payload.item?.type === 'AgentMessage') {
                if (agentSeen || !matchesReply(payload.item.content, 'Text', answer))
                    throw Error('Contradictory assistant output');
                agentSeen = true;
            }
            if (payload.type === 'task_complete') {
                if (completed || (answer !== undefined ? payload.last_agent_message !== answer : payload.last_agent_message != null))
                    throw Error('Contradictory completion');
                completed = true;
            }
        }
        if (type === 'response_item' && !['message', 'reasoning'].includes(payload.type))
            throw Error('Unexpected response item');
        if (type === 'turn_context' && (payload.model !== CODEX_DEFAULT_MODEL ||
            (payload.effort !== undefined && payload.effort !== CODEX_DEFAULT_EFFORT)))
            throw Error('Wrong turn context');
        if (type === 'response_item' && payload.type === 'message' && payload.role === 'assistant') {
            if (assistantSeen || !matchesReply(payload.content, 'output_text', answer))
                throw Error('Contradictory assistant output');
            assistantSeen = true;
        }
    }
    if (answer !== undefined && !completed) throw Error('Missing completion');
    return data.text;
}
