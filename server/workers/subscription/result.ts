import { z } from 'zod';
import { isDeepStrictEqual } from 'node:util';
import { DEVELOPER_MODEL } from '../claude';
import { providerLimit } from '../provider-limit';
import { terminalRefusal } from '../quota/refusal';
import { boundFormatFailure, choice, hasSingleCodedAnswer, InvalidReply, offeredReplies, type ReviewCheck } from './review/reply';
import type { Rejection } from './review/rejection';
import { exercise } from './exercise';
import { codexResult, inspectCodexThread } from './codex-result';
import type { Context } from './request';

type Event = Record<string, any>;

// Only fixed labels may reach the terminal. Provider errors can contain the
// entire answer, account or working directory.
export type Verification = 'client exit' | 'event stream' | 'Claude activity' | 'Claude response' |
    'Codex events' | 'Codex receipt' | 'Codex request count' | 'exercise answer' | ReviewCheck |
    'executable identity' | 'account confirmation' | 'reservation release';

const overageFlags = ['isUsingOverage', 'is_using_overage', 'overageEnabled', 'overage_enabled'];
const paidStatuses = ['allowed', 'allowed_warning', 'in_use'];

// Claude Code 2.1.358 emits render notifications even before init. Only
// this closed, same-session record can be absent from the response sequence.
const render = z.strictObject({
    type: z.literal('system'), subtype: z.literal('ui_invalidate'), event: z.literal('ui.render'),
    uuid: z.string().min(1), session_id: z.string(), written_at: z.string().min(1),
});

// Native progress counts can precede the first assistant block. Do not
// discard them in the refusal path or if they carry any other fields.
const progress = z.strictObject({
    type: z.literal('system'), subtype: z.literal('thinking_tokens'),
    estimated_tokens: z.number().int().nonnegative(), estimated_tokens_delta: z.number().int().nonnegative(),
    uuid: z.string().min(1), session_id: z.string(),
});

function validateClaude(ctx: Context, rows: Event[]) {
    const result = rows.at(-1)!;
    const usage = result.modelUsage?.[DEVELOPER_MODEL];
    if (result.type !== 'result' || (result.subagent_stats !== undefined && result.subagent_stats?.spawned !== 0) ||
        (result.num_turns !== undefined && result.num_turns !== 1) || (result.permission_denials !== undefined && !isDeepStrictEqual(result.permission_denials, [])) ||
        (result.modelUsage && Object.keys(result.modelUsage).some(model => model !== DEVELOPER_MODEL)) ||
        (usage?.provider !== undefined && usage.provider !== 'firstParty') ||
        (usage?.canonicalModel !== undefined && usage.canonicalModel !== DEVELOPER_MODEL))
        throw Error('Unexpected Claude activity');
    for (const [index, row] of rows.entries()) {
        if (row.session_id !== ctx.session || row.parent_tool_use_id != null || row.agent_id != null || row.aborted) throw Error('Unexpected session');
        if (index > 0 && progress.safeParse(row).success) continue;
        if (row.type === 'system' && (index !== 0 || row.subtype !== 'init' || row.model !== DEVELOPER_MODEL ||
            (row.apiKeySource !== undefined && row.apiKeySource !== 'none') ||
            !isDeepStrictEqual(row.tools, []) || !isDeepStrictEqual(row.mcp_servers, [])))
            throw Error('Unexpected Claude initialization');
        for (const info of [row.rate_limit_info, row.quotaLimits, row]) {
            if (info && (overageFlags.some(key => info[key] !== undefined && info[key] !== false) ||
                paidStatuses.includes(info.overageStatus) || paidStatuses.includes(info.overage_status)))
                throw Error('Unexpected paid route');
        }
    }
}

// Stream JSON may deliver thinking and text as separate events for one
// native response. Never combine text fragments or different message IDs.
function claudeResult(rows: Event[]) {
    const result = rows.at(-1)!;
    const usage = result.modelUsage?.[DEVELOPER_MODEL];
    if (rows[0].type !== 'system' || result.is_error !== false || result.subtype !== 'success' ||
        !isDeepStrictEqual(result.permission_denials, []) || result.num_turns !== 1 ||
        (result.terminal_reason !== undefined && result.terminal_reason !== 'completed') || result.api_error != null ||
        result.api_error_status != null || result.api_error_type != null || result.api_error_origin != null ||
        !isDeepStrictEqual(Object.keys(result.modelUsage), [DEVELOPER_MODEL]) ||
        !usage || typeof usage !== 'object' || Array.isArray(usage))
        throw Error('Unexpected Claude output');

    let id: string | undefined, thinking = false, answer: string | undefined;
    for (const row of rows.slice(1, -1)) {
        if (row.type === 'rate_limit_event' && row.rate_limit_info?.status === 'allowed') continue;
        if (id === undefined && progress.safeParse(row).success) continue;
        const message = row.message;
        if (row.type !== 'assistant' || row.error || row.isApiErrorMessage || row.is_api_error_message ||
            row.apiError != null || row.api_error != null || row.apiErrorStatus != null || row.apiErrorType != null ||
            message?.model !== DEVELOPER_MODEL ||
            typeof message.id !== 'string' || !message.id.trim() || (id !== undefined && id !== message.id) ||
            !Array.isArray(message.content) || !message.content.length)
            throw Error('Unexpected Claude message');
        id = message.id;
        for (const block of message.content) {
            if (answer !== undefined) throw Error('Extra Claude content');
            if (block.type === 'thinking' && !thinking && typeof block.thinking === 'string') thinking = true;
            else if (block.type === 'text' && typeof block.text === 'string') answer = block.text;
            else throw Error('Unexpected Claude content');
        }
    }
    if (!answer || answer !== result.result) throw Error('Inconsistent Claude answer');
    return answer;
}

function claudeRefusalAssistant(row: Event) {
    return row.type === 'assistant' && row.isApiErrorMessage === true && row.error === 'rate_limit' &&
        row.message?.model === '<synthetic>' && row.message.content.every((c: any) => c.type === 'text') &&
        (row.apiError === undefined || row.apiError === 'usage_limit_reached') &&
        (row.apiErrorStatus === undefined || row.apiErrorStatus === 429) &&
        (row.apiErrorType === undefined || row.apiErrorType === 'rate_limit_error') &&
        (row.quotaLimits?.status === undefined || row.quotaLimits.status === 'rejected');
}

function codexRefusal(ctx: Context, rows: Event[], started: number, checking: (step: 'Codex receipt') => void) {
    const last = rows.at(-1)!;
    if (last.type !== 'turn.failed' || typeof last.error?.message !== 'string' ||
        !providerLimit('codex', 'codex exited 1: ' + last.error.message)) return false;
    let i = 0;
    const thread = rows[i].type === 'thread.started' ? rows[i++] : undefined;
    if (rows[i].type === 'turn.started') i++;
    if (rows[i].type === 'error' && rows[i].message === last.error.message) i++;
    if (i !== rows.length - 1) return false;
    if (thread) {
        checking('Codex receipt');
        inspectCodexThread(ctx, thread.thread_id, started);
    }
    return true;
}

export function outcome(ctx: Context, stdout: string, started: number, failed: boolean,
    checking: (step: Verification) => void = () => {}, rejected?: (record: Rejection) => void) {
    checking(failed ? 'client exit' : 'event stream');
    let rows: Event[] = stdout.trim().split('\n').map(line => JSON.parse(line));
    if (ctx.provider === 'claude') {
        checking('Claude activity');
        rows = rows.filter(row => row.session_id !== ctx.session || !render.safeParse(row).success);
        validateClaude(ctx, rows);
        if (terminalRefusal(rows.at(-1)!, ctx.session) &&
            rows.filter(r => r.type === 'assistant').length <= 1 &&
            rows.slice(0,-1).every(r => r.type === 'system' && r.subtype === 'init' ||
                r.type === 'rate_limit_event' && r.rate_limit_info?.status === 'rejected' ||
                claudeRefusalAssistant(r))) {
            if (ctx.review?.run && rows.some(row => [row.quotaLimits?.status, row.rate_limit_info?.status]
                .some(status => status !== undefined && status !== 'rejected'))) throw Error('Conflicting subscription status');
            return 'limit';
        }
        if (ctx.review?.run && rows.some(row => row.quotaLimits?.status === 'rejected' ||
            row.rate_limit_info?.status === 'rejected')) throw Error('Conflicting subscription status');
    } else if (codexRefusal(ctx, rows, started, checking)) return 'limit';
    if (failed) {
        checking('client exit');
        throw Error('Uncertain failure');
    }
    checking(ctx.provider === 'claude' ? 'Claude response' : 'Codex events');
    const result = ctx.provider === 'claude' ? claudeResult(rows) : codexResult(ctx, rows, started, checking);
    const review = ctx.review;
    if (review) {
        try {
            const selected = choice(ctx.provider, ctx.tag, result);
            if (ctx.provider === 'claude' && review.run && !hasSingleCodedAnswer(result))
                throw new InvalidReply('review reply format');
            return selected;
        } catch (error) {
            if (!(error instanceof InvalidReply)) throw error;
            const reason = error.step;
            checking(reason);
            if (ctx.provider !== 'claude' || !rejected) throw error;
            const expected = offeredReplies(ctx.provider, ctx.tag);
            rejected({ review, expected, reason, answer: result });
            if (!review.run) throw error;
            if (reason === 'review reply format' && boundFormatFailure(ctx.tag, result, expected)) return 'format-invalid';
            return { unverified: reason };
        }
    }
    checking('exercise answer');
    if (!exercise(ctx.tag).matches(result)) throw Error('Invalid answer');
    return 'completed';
}
