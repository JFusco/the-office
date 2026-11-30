import { isDeepStrictEqual } from 'node:util';
import { parseCodexRollout } from './codex-rollout';
import type { NativeThread } from './strict-codex-family';

/** Validate native role and request-to-completed-turn identity. Keep only existing accounting fields. */
export function attributedThread(text: string, native: Pick<NativeThread,'id' | 'parent'>, kind: 'writer' | 'guardian', model: string, effort: string) {
    const parsed = parseCodexRollout(text,native.id);
    const started = new Set<string>(), completed = new Set<string>(), responses = new Map<string,string>();
    let headers = 0, contextTurn = '';
    for (const line of text.split('\n')) {
        if (!line.trim()) continue;
        let event;
        try { event = JSON.parse(line); } catch { throw new Error('Malformed native accounting record'); }
        const p = event?.payload;
        if (event.type === 'session_meta') {
            const source = kind === 'writer' ? 'exec' : {subagent:{other:'guardian'}};
            if (++headers !== 1 || p.id !== native.id || (p.parent_thread_id ?? null) !== native.parent ||
                !isDeepStrictEqual(p.source,source) || p.thread_source !== (kind === 'writer' ? 'user' : 'guardian_review'))
                throw new Error('Native thread role or lineage changed');
        } else if (event.type === 'turn_context') {
            if (p.model !== model || p.effort !== effort || typeof p.turn_id !== 'string' || !p.turn_id) throw new Error('Unapproved native turn context');
            contextTurn = p.turn_id;
        } else if (event.type === 'event_msg' && ['task_started','task_complete'].includes(p.type)) {
            const turns = p.type === 'task_started' ? started : completed;
            if (!p.turn_id || turns.has(p.turn_id)) throw new Error('Ambiguous native turn boundary');
            turns.add(p.turn_id);
        } else if (event.type === 'token_usage_record') {
            if (!contextTurn || contextTurn !== p.turn_id || p.thread_id !== native.id) throw new Error('Unowned native response');
            const identity = JSON.stringify([p.thread_id,p.turn_id,p.usage,p.thread_token_usage,model,effort]);
            if (responses.has(p.response_id) && responses.get(p.response_id) !== identity) throw new Error('Conflicting native response records');
            responses.set(p.response_id,identity);
        }
    }
    if (headers !== 1 || parsed.gaps.length || !isDeepStrictEqual(started,completed) ||
        parsed.requests.some(r => !started.has(r.turnId) || r.model !== model || r.effort !== effort) ||
        started.size !== new Set(parsed.requests.map(r => r.turnId)).size) throw new Error('Incomplete original native request coverage');
    return parsed;
}
