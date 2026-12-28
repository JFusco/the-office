import { homedir } from 'node:os';
import { join } from 'node:path';
import WebSocket from 'ws';
import { directoryFailure } from './directory-failure';

export interface DirectoryReads {
    workspaces(): Promise<unknown>;
    search(query: string): Promise<unknown>;
    profile(id: string): Promise<unknown>;
}
export type DirectoryConnection = <T>(signal: AbortSignal, run: (reads: DirectoryReads) => Promise<T>) => Promise<T>;

/** Own one ephemeral thread. No model turn, approval responses or arbitrary tool calls. */
export async function withSlackDirectory<T>(signal: AbortSignal, run: (reads: DirectoryReads) => Promise<T>,
    path = join(homedir(), '.codex/app-server-control/app-server-control.sock')): Promise<T> {
    const socket = new WebSocket('ws+unix://' + path + ':/', { maxPayload: 2 ** 20, handshakeTimeout: 10000 });
    const unavailable = new Error('Slack directory unavailable or interrupted.');
    const pending = new Map<number, { method: string; resolve: (data: any) => void; reject: (error: Error) => void }>();
    const stop = () => {
        for (const call of pending.values()) call.reject(unavailable);
        pending.clear();
        if (socket.readyState !== WebSocket.CLOSED) socket.terminate();
    };
    let next = 0, threadId = '';
    const rpc = (method: string, params: object) => new Promise<any>((resolve, reject) => {
        if (socket.readyState !== WebSocket.OPEN || signal.aborted) return reject(unavailable);
        const id = ++next;
        pending.set(id, { method, resolve, reject });
        socket.send(JSON.stringify({ id, method, params }), error => { if (error) stop(); });
    });
    socket.on('error', stop).on('close', stop);
    socket.on('message', raw => {
        try {
            const message = JSON.parse(raw.toString());
            if (message.method) {
                if (message.id != null) stop();
                return;
            }
            const call = pending.get(message.id);
            if (!call) return;
            pending.delete(message.id);
            if (message.error) call.reject(call.method === 'mcpServer/tool/call' ? directoryFailure(message.error) : unavailable);
            else call.resolve(message.result);
        } catch { stop(); }
    });
    const timer = setTimeout(stop, 60000);
    signal.addEventListener('abort', stop, { once: true });
    try {
        if (signal.aborted) throw unavailable;
        await new Promise<void>((resolve, reject) => {
            socket.once('open', resolve);
            socket.once('close', () => reject(unavailable));
            socket.once('error', () => reject(unavailable));
        });
        await rpc('initialize', { clientInfo: { name: 'office_slack_directory', version: '1.0.0' }, capabilities: { experimentalApi: true } });
        socket.send(JSON.stringify({ method: 'initialized' }));
        const start = await rpc('thread/start', { ephemeral: true, sandbox: 'read-only', approvalPolicy: 'never' });
        if (typeof start?.thread?.id !== 'string' || !start.thread.id) throw unavailable;
        threadId = start.thread.id;
        const read = async (tool: 'list_workspaces' | 'search_users' | 'read_user_profile', args: object) => {
            const reply = await rpc('mcpServer/tool/call', { threadId, server: 'codex_apps', tool: 'slack.slack_' + tool, arguments: args });
            if (!reply || reply.isError) throw directoryFailure(reply);
            if (reply.structuredContent != null) return reply.structuredContent;
            if (reply.content?.length !== 1 || reply.content[0]?.type !== 'text') throw unavailable;
            try { return JSON.parse(reply.content[0].text); } catch { throw unavailable; }
        };
        return await run({
            workspaces: () => read('list_workspaces', { limit: 50 }),
            search: query => read('search_users', { natural_language_query: query, response_format: 'detailed', limit: 20 }),
            profile: id => read('read_user_profile', { user_id: id, response_format: 'detailed' }),
        });
    } finally {
        if (threadId) await rpc('thread/unsubscribe', { threadId }).catch(() => {});
        signal.removeEventListener('abort', stop);
        clearTimeout(timer);
        stop();
    }
}
