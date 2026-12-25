import { lstatSync, realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import { readBoundedNoFollowSync } from '../../store/owned-artifact';
import { accountKey, type Subscription } from './account';

import type { QuotaObservation } from '../../../src/contracts/worker-quota';
export type { QuotaObservation } from '../../../src/contracts/worker-quota';

const metadata = new Set(['session-owner','api-request','api-request-blob','api-request-shape','atis-latch','cost-state','data-flow-records','last-prompt','queue-operation']);
const attachments = new Set(['environment','model','auto_mode','session_context','date','credential_org','remote_session_change','prompt_snapshot']);

/** Match the CLI-owned terminal result with the native transcript for the launched member, session and checkout. */
export function confirmedRefusal(login: Subscription, project: string, worker: string, cwd: string,
    terminal: Record<string,unknown> | null, now: Date): QuotaObservation | undefined {
    return refusalProof(login, project, worker, cwd, terminal, now)?.observation;
}

/** Also bind the exact bytes re-read for an operator decision. Never return native content. */
export function refusalProof(login: Subscription, project: string, worker: string, cwd: string,
    terminal: Record<string,unknown> | null, now: Date) {
    if (!terminalRefusal(terminal, worker)) return;
    const path = resolve(login.projects,cwd.replace(/[^a-zA-Z0-9-]/g,'-'),worker + '.jsonl');
    try {
        if (realpathSync(path) !== path || lstatSync(path).uid !== process.getuid?.()) return;
        const file = readBoundedNoFollowSync(path, 8 * 1024 * 1024, {singleLink:true});
        if ('reason' in file) return;
        const rows = file.text.trimEnd().split('\n').map(line => JSON.parse(line));
        const observation = classifyRefusal(login.key, project, worker, cwd, terminal, now, rows);
        if (observation) return { observation, sha256: file.sha256, loginRoute: rows.some(row => loginRoute(row, worker)) };
    } catch { return; }
}

export function terminalRefusal(terminal: Record<string,unknown> | null, worker: string): terminal is Record<string,unknown> {
    if (!terminal || terminal.type !== 'result' || terminal.session_id !== worker || terminal.is_error !== true ||
        terminal.terminal_reason !== 'api_error' || terminal.api_error_status !== 429 || terminal.api_error_origin !== 'first_party' ||
        terminal.api_error_type !== 'rate_limit_error' || terminal.api_error !== 'usage_limit_reached' ||
        !/^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(worker)) return false;
    return true;
}

// Route records describe the login used for a request. Extra fields might carry activity.
function loginRoute(row: Record<string, unknown>, worker: string) {
    return row.type === 'api-request-route' && row.provider === 'anthropic' && row.credential === 'login' &&
        row.sessionId === worker && Object.keys(row).length === 4;
}

/** Classify a single native transcript at the terminal receipt time. */
export function classifyRefusal(account: string, project: string, worker: string, cwd: string,
    terminal: Record<string,unknown>, now: Date, rows: any[]): QuotaObservation | undefined {
    if (!terminalRefusal(terminal, worker)) return;
    if (rows.some(row => row.isSidechain !== true && row.sessionId && row.sessionId !== worker)) return;
    const owners = rows.filter(row => row.type === 'session-owner');
    if (!owners.length || owners.some(row => row.sessionId !== worker || accountKey(row.accountUuid,row.organizationUuid) !== account)) return;
    const responses = rows.filter(row => row.type === 'assistant' && row.isSidechain !== true);
    const last = responses.at(-1);
    if (!last || last.sessionId !== worker || last.cwd !== cwd || last.isApiErrorMessage !== true || last.message?.model !== '<synthetic>' ||
        last.error !== 'rate_limit' || last.apiError !== 'usage_limit_reached' || last.apiErrorStatus !== 429 || last.apiErrorType !== 'rate_limit_error') return;
    // Earlier useful work can coexist with the refusal. Two native refusals give the unkeyed terminal an ambiguous source.
    if (responses.slice(0,-1).some(row => row.isApiErrorMessage === true && row.apiError === 'usage_limit_reached')) return;
    const window = last.quotaLimits;
    if (!window || window.status !== 'rejected' || window.isUsingOverage !== false ||
        !['five_hour','seven_day','seven_day_opus'].includes(window.rateLimitType)) return;
    const resetMs = Number.isSafeInteger(window.resetsAt) && window.resetsAt > 0 ? window.resetsAt * 1000 : NaN;
    if (Number.isFinite(resetMs) && resetMs <= now.getTime()) return;
    const reported = Number.isFinite(resetMs) && resetMs <= now.getTime() + 8 * 86400000;
    const prompts = rows.filter(r => r.type === 'user');
    const replaySafe = terminal.num_turns === 1 && terminal.safety_stops === 0 && Array.isArray(terminal.permission_denials) && !terminal.permission_denials.length &&
        (terminal.subagent_stats as {spawned?:unknown} | undefined)?.spawned === 0 && prompts.length === 1 &&
        typeof prompts[0].message?.content === 'string' && last.failedResponseHadNoToolCall === true &&
        Array.isArray(last.message?.content) && last.message.content.every((p:{type?:unknown}) => p.type === 'text') &&
        rows.every(r => (!r.sessionId || r.sessionId === worker) && !r.isSidechain && (metadata.has(r.type) || loginRoute(r, worker) || r === last ||
            r === prompts[0] || r.type === 'attachment' && attachments.has(r.attachment?.type)));
    return {replaySafe,worker,project,account,at:now.toISOString(),window:window.rateLimitType,
        until:new Date(reported ? resetMs : now.getTime() + 15 * 60000).toISOString(),basis:reported ? 'provider' : 'cooldown'};
}
