import { expect, test } from 'vitest';
import { SessionBridge, type LiveSession } from '../../../server/workers/session-bridge';
import { sessionScope } from '../../../server/workers/session-scope';

const project = { id: 'docs', repo: '/docs', repository: 'owner/docs', provider: 'github' as const };
const url = 'https://github.com/owner/docs/issues/42';
const link = (output: string) => ({ type: 'function_call_output', output });
const mention = { type: 'message', role: 'user', content: [{ type: 'input_text', text: url }] };
const command = { type: 'function_call', arguments: 'gh issue view 42 --repo owner/docs' };
function view(items: unknown[], override: Partial<LiveSession> = {}, complete = true) {
    const store: any = { project, state: { coordination: { jobs: [{ key: 'GH-42', pr: 43 }] } } };
    const bridge = new SessionBridge(() => [store]);
    const raw = [{ type: 'session_meta', payload: { id: 'chat' } }, { type: 'event_msg', payload: { type: 'task_started' } },
        ...items.map(payload => ({ type: 'response_item', payload }))].map(row => JSON.stringify(row)).join('\n');
    const context = sessionScope(raw, 'chat', [project]);
    bridge.current = { complete, sources: [], observedAt: new Date().toISOString(), expiresAt: new Date(Date.now()+60000).toISOString(),
        sessions: [{ id: 'chat', status: 'active', title: '', branch: '', source: 'test', cwd: '/office', provider: 'codex', context, ...override }] };
    return bridge.forProject(store, 'GH-42');
}

test('a returned cross-project link is visible context without claiming a checkout', () => {
    const result = view([link(url), link('https://github.com/owner/docs/pull/43')]);
    expect(result.sessions).toHaveLength(1);
    expect(result.ownership.status).toBe('clear');
    expect(view([link(url)], {}, false).ownership.status).toBe('unavailable');
    for (const session of [{ cwd: '/docs' }, { cwd: '/docs/sub' }, { status: 'loaded' as const }, { project: 'docs' }])
        expect(view([link(url)], session).ownership.status).toBe('uncertain');
    expect(view([link(url)], { ticket: 'GH-42' }).ownership.status).toBe('owned');
});

test('direct evidence on either subject survives returned links and excerpt eviction', () => {
    expect(view([link(url), command]).ownership.status).toBe('owned');
    expect(view([link(url), { ...command, arguments: 'gh pr view 43 --repo owner/docs' }]).ownership.status).toBe('owned');
    expect(view([link(url), mention]).ownership.status).toBe('uncertain');
    for (const direct of [mention, command])
        expect(view([direct, ...Array(10).fill(link(url))]).ownership.status).toBe('uncertain');
});
