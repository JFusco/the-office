import { once } from 'node:events';
import { createServer } from 'node:http';
import { mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { WebSocketServer } from 'ws';
import { expect, test } from 'vitest';
import { withSlackDirectory } from '../../../../server/conversations/slack/directory-connection';

async function fixture(run: (path: string, calls: { method: string; params: any }[]) => Promise<void>) {
    const dir = mkdtempSync('/tmp/office-directory-');
    const path = join(dir, 'socket');
    const server = createServer(), wss = new WebSocketServer({ server });
    const calls: { method: string; params: any }[] = [];
    wss.on('connection', socket => socket.on('message', raw => {
        const call = JSON.parse(raw.toString());
        calls.push(call);
        if (!call.id) return;
        if (call.params.arguments?.user_id === 'UWAIT') return;
        if (call.params.arguments?.natural_language_query === 'expired') {
            socket.send(JSON.stringify({ id: call.id, error: { code: -32603,
                message: 'MCP initialize failed, HTTP 401 token_revoked private@example.invalid' } }));
            return;
        }
        const result = call.method === 'thread/start' ? { thread: { id: 'owned' } } :
            call.params.arguments?.user_id === 'UFAIL' ? { isError: true, content: [{ text: 'private' }] } :
            call.params.arguments?.user_id ? { content: [{ type: 'text', text: '{"result":"profile"}' }] } : { structuredContent: { ok: true } };
        socket.send(JSON.stringify({ id: call.id, result }));
    }));
    try {
        server.listen(path);
        await once(server, 'listening');
        await run(path, calls);
    } finally {
        for (const client of wss.clients) client.terminate();
        wss.close();
        server.close();
        rmSync(dir, { recursive: true, force: true });
    }
}
test('read-only ephemeral thread has three directory operations and no model turn', async () => fixture(async (path, calls) => {
    await withSlackDirectory(new AbortController().signal, async reads => {
        expect(await reads.workspaces()).toEqual({ ok: true });
        await reads.search('person@example.invalid');
        expect(await reads.profile('U123')).toEqual({ result: 'profile' });
    }, path);
    expect(calls.map(c => c.method)).toEqual(['initialize', 'initialized', 'thread/start', 'mcpServer/tool/call',
        'mcpServer/tool/call', 'mcpServer/tool/call', 'thread/unsubscribe']);
    expect(calls[2].params).toMatchObject({ sandbox: 'read-only', ephemeral: true });
    expect(calls.slice(3, 6).map(c => c.params.tool)).toEqual(['slack.slack_list_workspaces', 'slack.slack_search_users', 'slack.slack_read_user_profile']);
    expect(calls[4].params).toMatchObject({ threadId: 'owned', arguments: { natural_language_query: 'person@example.invalid' } });
}));
test('provider errors stay private and pause interrupts the connection', async () => fixture(async path => {
    const controller = new AbortController();
    await expect(withSlackDirectory(controller.signal, reads => reads.profile('UFAIL'), path)).rejects.toThrow(/^Slack directory unavailable or interrupted\.$/);
    await expect(withSlackDirectory(controller.signal, async reads => {
        const pending = reads.profile('UWAIT');
        controller.abort();
        return pending;
    }, path)).rejects.toThrow('interrupted');
}));

test('revoked connector stops the read with safe guidance and unsubscribes once', async () => fixture(async (path, calls) => {
    await expect(withSlackDirectory(new AbortController().signal, reads => reads.search('expired'), path))
        .rejects.toThrow(/^Slack directory authentication failed. Restore the Office connector before retrying. A successful retry can send the notice\.$/);
    expect(calls.map(c => c.method)).toEqual(['initialize', 'initialized', 'thread/start', 'mcpServer/tool/call', 'thread/unsubscribe']);
}));
