import { createHash } from 'node:crypto';
import type { BoundWriter } from './bound-writer';
import { permittedWriterRoute } from './writer-route-config';

export interface FailedNativeTurn { kind: 'failed-native-turn'; session: string; nativeExitCode: number; stdoutSha256: string }

/** Only the original published-target assignment owns this failure evidence; other bound episodes have their own readers. */
export function publishedTargetFailureRecorder(binding: Pick<BoundWriter, 'episode' | 'route'> | undefined) {
    const route = binding?.route;
    if (binding?.episode && permittedWriterRoute(route) && route.stage === 'update-base' &&
        route.pr === undefined && route.acceptedHead === undefined) return failedCodexTurn();
}

/** Retain only the digest of one complete, failed native turn. Never use a partial model message as a failure receipt. */
export function failedCodexTurn() {
    const limit = 1024 * 1024;
    let bytes = 0, stdout = '';
    function output(stream: 'stdout' | 'stderr', chunk: string) {
        if (stream !== 'stdout' || bytes > limit) return;
        bytes += Buffer.byteLength(chunk);
        if (bytes > limit) stdout = '';
        else stdout += chunk;
    }

    function rejected(session: string, nativeExitCode?: number): FailedNativeTurn | undefined {
        if (nativeExitCode === undefined || !Number.isSafeInteger(nativeExitCode) || nativeExitCode <= 0 || nativeExitCode > 255) return;
        if (bytes > limit || !stdout.endsWith('\n') || !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(session)) return;
        try {
            const events = stdout.trimEnd().split('\n').map(line => JSON.parse(line));
            const terminal = events.at(-1);
            const turnIds = events.map(e => e.turn_id).filter(id => id !== undefined);
            if (events[0]?.type !== 'thread.started' || events[0].thread_id !== session || events[1]?.type !== 'turn.started' ||
                terminal?.type !== 'turn.failed' || typeof terminal.error?.message !== 'string' || !terminal.error.message.trim() ||
                events.some(e => e.thread_id !== undefined && e.thread_id !== session) ||
                turnIds.some(id => typeof id !== 'string' || !id) || new Set(turnIds).size > 1) return;
            const pending = new Map<string, string>(), finished = new Set<string>();
            for (const e of events.slice(2, -1)) {
                if (e.type === 'error' && typeof e.message === 'string') continue;
                const item = e.item;
                if (!['item.started','item.updated','item.completed'].includes(e.type) ||
                    !['command_execution','mcp_tool_call','web_search'].includes(item?.type) ||
                    typeof item.id !== 'string' || !item.id || finished.has(item.id)) return;
                if (e.type === 'item.started') {
                    if (pending.has(item.id)) return;
                    pending.set(item.id, item.type);
                } else if (pending.get(item.id) !== item.type) return;
                else if (e.type === 'item.completed') {
                    pending.delete(item.id);
                    finished.add(item.id);
                }
            }
            if (!pending.size) return { kind: 'failed-native-turn', session, nativeExitCode,
                stdoutSha256: createHash('sha256').update(stdout).digest('hex') };
        } catch { /* Incomplete or unrecognized output yields no attestation. */ }
    }
    return { output, rejected };
}
