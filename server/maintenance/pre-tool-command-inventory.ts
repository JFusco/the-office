import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import ts from 'typescript';
import { z } from 'zod';
import type { NativeCodexRecord } from '../workers/offline-codex-session';
import type { command } from '../workers/process';

const tokenLimits = [
    [6000, 3000], [5000, 2000, 1000], [1000, 4500], [2000], [11000], [7000, 2000],
    [2000], [5500], [2500], [3500], [1800], [2000], [1000, 1000], [2000], [4200],
];
const historicalApprovals = new Set(['3.1', '4.1', '7.1', '9.1', '11.1', '12.1', '13.2', '14.1', '15.1']);
const toolInventory = 'text(ALL_TOOLS.filter(x=>/github/.test(x.name)).map(x=>({name:x.name,description:x.description.slice(0,85)})));';
const maxInstructionBytes = 1024 * 1024;
const pairError = () => new Error('The original follow-up command inventory does not match the supported recording');

export function literalOptions(statement: ts.Statement) {
    if (!ts.isExpressionStatement(statement) || !ts.isCallExpression(statement.expression)) throw pairError();
    const outer = statement.expression;
    const argument = outer.arguments[0];
    if (!ts.isIdentifier(outer.expression) || outer.expression.text !== 'text' || outer.arguments.length !== 1 || outer.questionDotToken || outer.typeArguments ||
        !argument || !ts.isAwaitExpression(argument) || !ts.isCallExpression(argument.expression)) throw pairError();
    const call = argument.expression;
    const fn = call.expression;
    if (!ts.isPropertyAccessExpression(fn) || fn.questionDotToken || !ts.isIdentifier(fn.expression) ||
        fn.expression.text !== 'tools' || fn.name.text !== 'exec_command' || call.questionDotToken || call.arguments.length !== 1 ||
        call.typeArguments || !ts.isObjectLiteralExpression(call.arguments[0])) throw pairError();
    const values = new Map<string, string | number | string[]>();
    for (const property of call.arguments[0].properties) {
        if (!ts.isPropertyAssignment(property) || (!ts.isIdentifier(property.name) && !ts.isStringLiteral(property.name))) throw pairError();
        const key = property.name.text;
        const value = property.initializer;
        if (values.has(key)) throw pairError();
        if (ts.isStringLiteral(value)) values.set(key, value.text);
        else if (ts.isNumericLiteral(value)) values.set(key, Number(value.text));
        else if (ts.isArrayLiteralExpression(value) && value.elements.every(ts.isStringLiteral)) values.set(key, value.elements.map(item => (item as ts.StringLiteral).text));
        else throw pairError();
    }
    return values;
}

export function readHistoricalWrapper(input: unknown, pair: number) {
    if (typeof input !== 'string' || Buffer.byteLength(input) > maxInstructionBytes || !tokenLimits[pair - 1]) throw pairError();
    const source = ts.createSourceFile('retained.js', input, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
    if ((source as ts.SourceFile & { parseDiagnostics: ts.Diagnostic[] }).parseDiagnostics.length) throw pairError();
    const statements = [...source.statements];
    if (pair === 1 && statements.shift()?.getText(source) !== toolInventory) throw pairError();
    if (statements.length !== tokenLimits[pair - 1].length) throw pairError();
    return statements.map((statement, index) => {
        const args = literalOptions(statement);
        const approved = historicalApprovals.has(`${pair}.${index + 1}`);
        const prefix = pair === 3 && index === 0;
        const text = args.get('cmd');
        if (typeof text !== 'string' || !text || text.includes('\0') ||
            args.get('max_output_tokens') !== tokenLimits[pair - 1][index] || args.size !== 2 + (approved ? 2 : 0) + Number(prefix) ||
            (approved && (args.get('sandbox_permissions') !== 'require_escalated' || typeof args.get('justification') !== 'string' || !args.get('justification') || String(args.get('justification')).length > 2000)) ||
            (prefix && !isDeepStrictEqual(args.get('prefix_rule'), ['gh', 'api']))) throw pairError();
        return text;
    });
}

const knownRecordCounts: Readonly<Record<string, number>> = {
    'response_item:additional_tools:developer': 1, 'response_item:message:developer': 5,
    'response_item:message:user': 2, 'response_item:message:assistant': 6,
    'world_state': 2, 'turn_context': 1, 'event_msg:thread_settings_applied': 1,
    'event_msg:item_completed:UserMessage': 1, 'event_msg:item_completed:AgentMessage': 6,
    'event_msg:item_completed:Reasoning': 13, 'response_item:reasoning': 13,
    'token_usage_record': 16, 'event_msg:token_count': 16,
    'response_item:custom_tool_call': 15, 'response_item:custom_tool_call_output': 15,
    'event_msg:item_completed:CommandExecution': 21,
};

function recordKind({ type, payload }: NativeCodexRecord) {
    if (['world_state', 'turn_context', 'token_usage_record'].includes(type)) {
        if (payload.type !== undefined) throw pairError();
        return type;
    }
    if (type === 'response_item' && ['additional_tools', 'message'].includes(payload.type)) return `${type}:${payload.type}:${payload.role}`;
    if (type === 'event_msg' && payload.type === 'item_completed') return `${type}:${payload.type}:${payload.item?.type}`;
    return `${type}:${payload.type}`;
}

const toolResult = z.object({ chunk_id: z.string().min(1), wall_time_seconds: z.number().nonnegative(), exit_code: z.number().int(),
    original_token_count: z.number().int().nonnegative(), output: z.string() }).strict();
const completed = /^Script completed\r?\nWall time \d+(?:\.\d+)? seconds\r?\nOutput:$/;
const capped = /^Warning: truncated output \(original token count: (\d+)\)\r?\nTotal output lines: \d+\r?\n\r?\n/;

function readResults(value: unknown, pair: number) {
    if (!Array.isArray(value) || value.some(item => item?.type !== 'input_text' || typeof item.text !== 'string')) throw pairError();
    const parts = [...value] as { text: string }[];
    if (!completed.test(parts.shift()?.text.trim() ?? '')) throw pairError();
    if (pair === 1) {
        const listed = JSON.parse(parts.shift()?.text ?? 'null');
        if (!Array.isArray(listed) || listed.length > 512 || !listed.every(item => typeof item?.name === 'string' && typeof item?.description === 'string')) throw pairError();
    }
    if (parts.length !== tokenLimits[pair - 1].length) throw pairError();
    return parts.map(({ text }, index) => {
        const cap = capped.exec(text);
        if (!!cap !== (pair === 5)) throw pairError();
        const result = toolResult.parse(JSON.parse(cap ? text.slice(cap[0].length) : text));
        if (cap && (result.exit_code !== 0 || !/truncat/i.test(result.output))) throw pairError();
        if (!cap && !([2, 6].includes(pair) && index === 0) && /(?:^Warning: truncated output|\.\.\.\d+ tokens truncated)/m.test(result.output)) throw pairError();
        return result;
    });
}

export interface HistoricalCommandPair { pair: number; commands: string[]; output: string[] }

export function retainedCommandPairs(records: NativeCodexRecord[], checkout: string, sessionId: string, turnId: string) {
    const counts: Record<string, number> = {}, pairs: HistoricalCommandPair[] = [];
    const callIds = new Set<string>(), itemIds = new Set<string>(), chunkIds = new Set<string>();
    let open: { id: string; commands: string[]; exits: number[]; startedAt: number } | undefined;
    for (const row of records) {
        const kind = recordKind(row), p = row.payload;
        if (!Object.hasOwn(knownRecordCounts, kind)) throw pairError();
        counts[kind] = (counts[kind] ?? 0) + 1;
        if (kind === 'response_item:custom_tool_call') {
            if (open || p.name !== 'exec' || typeof p.call_id !== 'string' || !p.call_id || callIds.has(p.call_id)) throw pairError();
            callIds.add(p.call_id);
            open = { id: p.call_id, commands: readHistoricalWrapper(p.input, pairs.length + 1), exits: [], startedAt: Date.parse(row.timestamp) };
        } else if (kind === 'event_msg:item_completed:CommandExecution') {
            const item = p.item, literal = open?.commands[open.exits.length];
            if (!open || !literal || p.thread_id !== sessionId || p.turn_id !== turnId || !Number.isSafeInteger(p.started_at_ms) ||
                !Number.isSafeInteger(p.completed_at_ms) || p.completed_at_ms < p.started_at_ms) throw pairError();
            const cwd = new URL(item.cwd);
            const expectedExit = pairs.length === 1 && open.exits.length > 0 ? 1 : 0;
            if (p.started_at_ms < open.startedAt - 2000 || p.completed_at_ms > Date.parse(row.timestamp) + 2000) throw pairError();
            if (typeof item.id !== 'string' || !item.id || itemIds.has(item.id) || item.source !== 'unified_exec_startup' ||
                !isDeepStrictEqual(item.command, ['/bin/zsh', '-lc', literal]) || cwd.protocol !== 'file:' || cwd.host || cwd.search || cwd.hash ||
                fileURLToPath(cwd) !== checkout || item.exit_code !== expectedExit ||
                item.status !== (expectedExit ? 'failed' : 'completed')) throw pairError();
            itemIds.add(item.id);
            open.exits.push(item.exit_code);
        } else if (kind === 'response_item:custom_tool_call_output') {
            if (!open || p.call_id !== open.id || open.exits.length !== open.commands.length) throw pairError();
            const pair = pairs.length + 1;
            const outputs = readResults(p.output, pair);
            for (const [index, result] of outputs.entries()) {
                if (chunkIds.has(result.chunk_id) || result.exit_code !== open.exits[index]) throw pairError();
                chunkIds.add(result.chunk_id);
            }
            pairs.push({ pair, commands: open.commands, output: outputs.map(item => item.output) });
            open = undefined;
        }
    }
    if (open || !isDeepStrictEqual(counts, knownRecordCounts)) throw pairError();
    return pairs;
}

const historicalWriter = z.object({
    issue: z.number().int().positive().max(Number.MAX_SAFE_INTEGER),
    body: z.string().min(1).max(65536),
    target: z.string().max(512),
}).strict();

export interface HistoricalParserScope { repository: string; dataRoot: string; runId: string; workerId: string; schemaPath: string }

export async function inspectHistoricalCommands(execute: typeof command, cwd: string, scope: HistoricalParserScope, pairs: HistoricalCommandPair[]) {
    // Only the writer's stdout is execution evidence required by the parser. Other outputs were
    // already matched to the native terminal records and their historical command options.
    const input = JSON.stringify({ ...scope, commands: pairs.map(pair => pair.commands), writerOutput: pairs[11]?.output[0] });
    if (Buffer.byteLength(input) > maxInstructionBytes) throw pairError();
    const output = await execute('python3', ['-I', '-S', '-B', join(import.meta.dirname, 'pre-tool-command-inventory.py')], {
        cwd, readOnly: true, timeout: 20000, input, stdoutLimit: 256 * 1024,
    });
    return z.array(historicalWriter).length(2).parse(JSON.parse(output));
}
