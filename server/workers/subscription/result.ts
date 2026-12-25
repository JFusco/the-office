import { isDeepStrictEqual } from 'node:util';
import { DEVELOPER_MODEL } from '../claude';
import { providerLimit } from '../provider-limit';
import { terminalRefusal } from '../quota/refusal';
import { codexResult, inspectCodexThread } from './codex-result';
import type { Context } from './request';

type Event = Record<string, any>;

const overageFlags = ['isUsingOverage', 'is_using_overage', 'overageEnabled', 'overage_enabled'];
const paidStatuses = ['allowed', 'allowed_warning', 'in_use'];

function validateClaude(ctx: Context, rows: Event[]) {
    const result = rows.at(-1)!;
    if (result.type !== 'result' || (result.subagent_stats !== undefined && result.subagent_stats?.spawned !== 0) ||
        (result.num_turns !== undefined && result.num_turns !== 1) || result.permission_denials?.length ||
        (result.modelUsage && Object.keys(result.modelUsage).some(model => model !== DEVELOPER_MODEL)))
        throw Error('Unexpected Claude activity');
    for (const [index, row] of rows.entries()) {
        if (row.session_id !== ctx.session || row.parent_tool_use_id) throw Error('Unexpected session');
        if (row.type === 'system' && (index !== 0 || row.subtype !== 'init' || row.model !== DEVELOPER_MODEL ||
            !isDeepStrictEqual(row.tools, []) || !isDeepStrictEqual(row.mcp_servers, [])))
            throw Error('Unexpected Claude initialization');
        for (const info of [row.rate_limit_info, row.quotaLimits, row]) {
            if (info && (overageFlags.some(key => info[key] !== undefined && info[key] !== false) ||
                paidStatuses.includes(info.overageStatus) || paidStatuses.includes(info.overage_status)))
                throw Error('Unexpected paid route');
        }
    }
}

function claudeResult(rows: Event[]) {
    const result = rows.at(-1)!;
    const assistant = rows.filter(r => r.type === 'assistant');
    if (rows[0].type !== 'system' || rows.slice(1,-1).some(r => r.type !== 'assistant' &&
        !(r.type === 'rate_limit_event' && r.rate_limit_info?.status === 'allowed')) ||
        assistant.length !== 1 || assistant[0].error || assistant[0].isApiErrorMessage ||
        assistant[0].message?.model !== DEVELOPER_MODEL ||
        !assistant[0].message.content.every((c: any) => ['text', 'thinking'].includes(c.type)) ||
        result.is_error !== false || result.subtype !== 'success' || result.num_turns !== 1 ||
        result.terminal_reason === 'api_error' || result.api_error != null || result.api_error_status != null ||
        result.api_error_type != null || result.api_error_origin != null ||
        !isDeepStrictEqual(Object.keys(result.modelUsage), [DEVELOPER_MODEL]) ||
        assistant[0].message.content.filter((c: any) => c.type === 'text').map((c: any) => c.text).join('') !== result.result)
        throw Error('Unexpected Claude output');
    return result.result;
}

function claudeRefusalAssistant(row: Event) {
    return row.type === 'assistant' && row.isApiErrorMessage === true && row.error === 'rate_limit' &&
        row.message?.model === '<synthetic>' && row.message.content.every((c: any) => c.type === 'text') &&
        (row.apiError === undefined || row.apiError === 'usage_limit_reached') &&
        (row.apiErrorStatus === undefined || row.apiErrorStatus === 429) &&
        (row.apiErrorType === undefined || row.apiErrorType === 'rate_limit_error') &&
        (row.quotaLimits?.status === undefined || row.quotaLimits.status === 'rejected');
}

function codexRefusal(ctx: Context, rows: Event[], started: number) {
    const last = rows.at(-1)!;
    if (last.type !== 'turn.failed' || typeof last.error?.message !== 'string' ||
        !providerLimit('codex', 'codex exited 1: ' + last.error.message)) return false;
    let i = 0;
    const thread = rows[i].type === 'thread.started' ? rows[i++] : undefined;
    if (rows[i].type === 'turn.started') i++;
    if (rows[i].type === 'error' && rows[i].message === last.error.message) i++;
    if (i !== rows.length - 1) return false;
    if (thread) inspectCodexThread(ctx, thread.thread_id, started);
    return true;
}

export function outcome(ctx: Context, stdout: string, started: number, failed: boolean) {
    const rows: Event[] = stdout.trim().split('\n').map(line => JSON.parse(line));
    if (ctx.provider === 'claude') {
        validateClaude(ctx, rows);
        if (terminalRefusal(rows.at(-1)!, ctx.session) &&
            rows.filter(r => r.type === 'assistant').length <= 1 &&
            rows.slice(0,-1).every(r => r.type === 'system' ||
                r.type === 'rate_limit_event' && r.rate_limit_info?.status === 'rejected' ||
                claudeRefusalAssistant(r)))
            return 'limit';
    } else if (codexRefusal(ctx, rows, started)) return 'limit';
    if (failed) throw Error('Uncertain failure');
    const result = ctx.provider === 'claude' ? claudeResult(rows) : codexResult(ctx, rows, started);
    if (typeof result !== 'string' || !isDeepStrictEqual(JSON.parse(result), {answer: 42})) throw Error('Invalid answer');
    return 'completed';
}
