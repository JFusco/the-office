import { pathToFileURL } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import ts from 'typescript';
import { z } from 'zod';
import type { OfficeProject, WorkTime } from '../../src/shared';
import type { FollowUpEvidence } from '../../src/contracts/follow-up-operations';
import type { NativeCodexRecord } from '../workers/offline-codex-session';
import { digest } from '../store/readback-evidence';
import { literalOptions } from './pre-tool-command-inventory';
import { followUpReceipt, followUpWrite, type FollowUpReceipt, type FollowUpWrite } from './follow-up-provider';

type Call = FollowUpEvidence['calls'][number];
type Original = { call: Call; write?: FollowUpWrite; time?: { started: number; ended: number }; receipt?: FollowUpReceipt };
const timestampTolerance = 2000;
const outputSchema = z.object({
    chunk_id: z.string().min(1), wall_time_seconds: z.number().nonnegative(), exit_code: z.literal(0),
    original_token_count: z.number().int().nonnegative(), output: z.string(),
}).strict();

function command(input: unknown, cwd: string) {
    if (typeof input !== 'string' || input.length > 256 * 1024) return;
    const ast = ts.createSourceFile('tool.js', input, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
    if ((ast as ts.SourceFile & { parseDiagnostics: ts.Diagnostic[] }).parseDiagnostics.length || ast.statements.length !== 1) return;
    const opts = literalOptions(ast.statements[0]);
    if ([...opts.keys()].some(key => !['cmd', 'max_output_tokens', 'yield_time_ms', 'workdir', 'justification', 'sandbox_permissions'].includes(key)) ||
        opts.has('workdir') && opts.get('workdir') !== cwd) return;
    const cmd = opts.get('cmd');
    return typeof cmd === 'string' ? cmd : undefined;
}

function stdout(output: unknown) {
    if (!Array.isArray(output) || output.length !== 2 || output.some(part => part?.type !== 'input_text' || typeof part.text !== 'string') ||
        !/^Script completed\r?\nWall time \d+(?:\.\d+)? seconds\r?\nOutput:$/.test(output[0].text.trim())) return;
    return outputSchema.parse(JSON.parse(output[1].text));
}

const isCommand = (r: NativeCodexRecord) => r.type === 'event_msg' && r.payload.type === 'item_completed' && r.payload.item?.type === 'CommandExecution';
const isCall = (r: NativeCodexRecord) => r.type === 'response_item' && ['custom_tool_call', 'function_call'].includes(r.payload.type);
const isOutput = (r: NativeCodexRecord) => r.type === 'response_item' && ['custom_tool_call_output', 'function_call_output'].includes(r.payload.type);

function resultChunks(results: NativeCodexRecord[]) {
    const counts = new Map<string, number>();
    for (const { payload: { output } } of results) {
        const parts = Array.isArray(output) ? output.filter(part => part?.type === 'input_text').map(part => part.text) : [output];
        for (const text of parts) {
            if (typeof text !== 'string') continue;
            try {
                const result = JSON.parse(text.replace(/^Warning: truncated output \(original token count: \d+\)\r?\nTotal output lines: \d+\r?\n\r?\n/, ''));
                const chunk = result?.chunk_id;
                if (typeof chunk === 'string' && chunk) counts.set(chunk, (counts.get(chunk) ?? 0) + 1);
            } catch { /* This part does not expose a recognizable result identity. */ }
        }
    }
    return counts;
}

function countUnboundCalls(records: NativeCodexRecord[], callIds: Set<unknown>) {
    let open = false, commands = 0, unbound = 0;
    const outputs = new Set<string>();
    for (const record of records) {
        if (isCommand(record) && !open) commands++;
        else if (isCall(record) || isOutput(record)) {
            if (isOutput(record) && !callIds.has(record.payload.call_id)) {
                const id = record.payload.call_id;
                if (typeof id === 'string' && id) outputs.add(id);
                else unbound++;
                // An output with no outer call can account for the preceding unbound completion.
                if (commands) commands--;
            }
            unbound += commands;
            commands = 0;
            open = isCall(record);
        }
    }
    return unbound + commands + outputs.size;
}

function coherentTimes(started: number, ended: number, times: number[]) {
    let latest = started;
    return times.every(at => {
        const coherent = at >= latest - timestampTolerance && at <= ended + timestampTolerance;
        latest = Math.max(latest, at);
        return coherent;
    });
}

/** A tool result cannot identify a write unless the worker actually ran that one literal command. Never evaluate saved code. */
export function followUpTools(project: OfficeProject, worker: WorkTime, records: NativeCodexRecord[]) {
    const calls = records.filter(isCall), results = records.filter(isOutput), commands = records.filter(isCommand);
    const turn = records.filter(row => row.type === 'event_msg' && row.payload.type === 'task_started');
    const turnId = turn[0]?.payload.turn_id;
    const started = Date.parse(worker.startedAt), ended = Date.parse(worker.endedAt);
    const callIds = new Set(calls.map(c => c.payload.call_id));
    if (!(calls.length || results.length || commands.length) || calls.length > 512 || turn.length !== 1 || !turnId || records[0]?.type !== 'session_meta' ||
        records[0].payload.id !== worker.sessionId || records[0].payload.cwd !== project.repo ||
        records.some((row, i) => i && row.type === 'session_meta' || row.payload.thread_id !== undefined && row.payload.thread_id !== worker.sessionId ||
            row.payload.turn_id !== undefined && row.payload.turn_id !== turnId) ||
        callIds.size !== calls.length ||
        calls.some(c => typeof c.payload.call_id !== 'string' || !/^[\w-]{1,160}$/.test(c.payload.call_id))) {
        throw new Error('No unique original maintenance tool inventory');
    }
    const turnStart = records.indexOf(turn[0]);
    const terminal = records.findIndex(row => row.type === 'event_msg' && ['task_complete', 'turn_aborted'].includes(row.payload.type));
    const turnStartedAt = Date.parse(turn[0].timestamp);
    const turnEndedAt = terminal === -1 ? ended : Date.parse(records[terminal].timestamp);
    const originals: Original[] = [];
    const chunks = resultChunks(results);
    for (const call of calls) {
        const callId = call.payload.call_id;
        const outputs = results.filter(row => row.payload.call_id === callId);
        const row: Original = { call: { callId, inputSha256: digest(call), outputSha256: digest(outputs), action: 'unknown' } };
        originals.push(row);
        try {
            if (call.payload.type !== 'custom_tool_call' || call.payload.name !== 'exec') continue;
            const cmd = command(call.payload.input, project.repo);
            const write = cmd && followUpWrite(project, cmd);
            if (!write) continue;
            row.write = write;
            Object.assign(row.call, { action: write.action, issue: write.issue, payloadSha256: write.payloadSha256 });
            const [output] = outputs;
            if (outputs.length !== 1 || output.payload.type !== 'custom_tool_call_output') continue;
            const start = records.indexOf(call), end = records.indexOf(output);
            const nested = records.slice(start + 1, end);
            if (end <= start || nested.some(r => isCall(r) || isOutput(r))) continue;
            const inner = nested.filter(isCommand), event = inner[0]?.payload, item = event?.item;
            if (inner.length !== 1 || !item?.id || commands.filter(r => r.payload.item.id === item.id).length !== 1 ||
                !isDeepStrictEqual(item.command, ['/bin/zsh', '-lc', cmd]) || item.cwd !== pathToFileURL(project.repo).href ||
                item.source !== 'unified_exec_startup' || item.status !== 'completed' || item.exit_code !== 0 ||
                event.thread_id !== worker.sessionId || event.turn_id !== turnId) continue;
            const time = { started: event.started_at_ms, ended: event.completed_at_ms };
            if (!Number.isSafeInteger(time.started) || !Number.isSafeInteger(time.ended) ||
                time.started < started || time.ended > ended || time.started > time.ended ||
                Date.parse(call.timestamp) > time.started + timestampTolerance ||
                Date.parse(output.timestamp) < time.ended - timestampTolerance) continue;
            const result = stdout(output.payload.output);
            if (!result) continue;
            const receipt = followUpReceipt(project, write, time, result.output);
            if (receipt) {
                // Retain the immutable inventory fields of previously captured calls. Only a
                // unique result inside the original turn can authorize a provider read.
                Object.assign(row.call, { objectId: receipt.objectId, receiptSha256: receipt.receiptSha256 });
                if (chunks.get(result.chunk_id) === 1 && start > turnStart && (terminal === -1 || end < terminal) &&
                    coherentTimes(started, ended, [turnStartedAt, Date.parse(call.timestamp), time.started, time.ended,
                        Date.parse(inner[0].timestamp), Date.parse(output.timestamp), turnEndedAt])) {
                    row.time = time;
                    row.receipt = receipt;
                }
            }
        } catch { /* An opaque call or partial output cannot certify a write or erase its siblings. */ }
    }
    for (const row of originals) {
        if (row.call.objectId && originals.some(other => other !== row && row.call.action === other.call.action &&
            row.call.objectId === other.call.objectId)) delete row.receipt;
    }
    return { calls: originals, unboundCalls: countUnboundCalls(records, callIds) };
}
