import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import type { EffectIntent } from '../../src/shared';
import type { EffectReadback } from '../store/effects';
import { OFFICE_REPOSITORY } from '../incidents/office-repository';
import { sanitize } from '../office/security';
import { canonicalDigest } from '../github/identity/route-entry';
import { repairAction, type RepairAction } from './repair-action';
import type { Bot } from './repair-activation';
import { project } from './read-checkpoint';

export const trialAuthorization = 'overlord-app-trial';
const sha = z.string().regex(/^[0-9a-f]{40}$/);
const positive = z.int().positive();
const branch = z.string().regex(/^codex\/[1-9]\d*-[a-z0-9][a-z0-9-]{0,60}$/);
const pull = { pr: positive, head: sha, base: sha, branch };
const identity = { repositoryId: positive };
const legacyMerge = z.strictObject({ ...identity, kind: z.literal('merge'), ...pull,
    draft: z.literal(false), qualityRun: positive, attempt: positive });
const preState = z.discriminatedUnion('kind', [
    z.strictObject({ ...identity, kind: z.literal('issue'), absent: z.literal(true) }),
    z.strictObject({ ...identity, kind: z.literal('push'), absent: z.literal(true), base: sha }),
    z.strictObject({ ...identity, kind: z.literal('draft'), absent: z.literal(true), head: sha, base: sha }),
    z.strictObject({ ...identity, kind: z.literal('ready'), ...pull, draft: z.literal(true) }),
    legacyMerge.extend({ testedCommit: sha, testedTree: sha }),
]);

export function requireTrial(ok: unknown): asserts ok {
    if (!ok) throw Error('Incomplete or conflicting Office App trial evidence');
}

export function trialAction(id: string, input: RepairAction) {
    requireTrial(typeof id === 'string' && /^[\w:.#@/+\-]{1,300}$/.test(id) && sanitize(id) === id);
    const action = repairAction(input);
    const text = JSON.stringify(action.payload);
    requireTrial(isDeepStrictEqual(action.payload, input) && sanitize(text) === text);
    return action;
}

export function trialBefore(bot: Bot, action: RepairAction, input: unknown) {
    const before = preState.safeParse(input).data;
    requireTrial(before && before.kind === action.kind && before.repositoryId === bot.repositoryId &&
        (!('head' in before) || 'head' in action && before.head === action.head && before.head !== before.base) &&
        (!('pr' in before) || 'pr' in action && before.pr === action.pr) &&
        (before.kind !== 'merge' || before.testedCommit !== before.base && before.testedCommit !== before.head));
    return before;
}

/** Legacy trial receipts can be read or reconciled only against their original binding. Fresh preflight always needs both SHAs. */
export function savedTrialBefore(bot: Bot, action: RepairAction, row: Readonly<EffectIntent>) {
    const input = (row.expectedState as { before?: unknown } | null)?.before;
    if (action.kind === 'merge' && row.authorization === trialAuthorization && row.writer?.grant.kind === 'trial') {
        const before = legacyMerge.safeParse(input).data;
        if (before) {
            requireTrial(before.repositoryId === bot.repositoryId && before.pr === action.pr &&
                before.head === action.head && before.head !== before.base && row.writer.binding.beforeDigest === canonicalDigest(before));
            return before;
        }
    }
    return trialBefore(bot, action, input);
}

/** Only a fixed, public identifier is ever saved. Provider response objects are never receipts. */
export function trialReceipt(action: RepairAction, raw: unknown) {
    const record = (raw as { record?: string } | null)?.record;
    requireTrial(typeof record === 'string' && isDeepStrictEqual(raw, { record }));
    const base = 'https://github.com/' + OFFICE_REPOSITORY;
    if (action.kind === 'push') requireTrial(record === OFFICE_REPOSITORY + ':' + action.branch + '@' + action.head);
    else if ('pr' in action) requireTrial(record === base + '/pull/' + action.pr);
    else {
        const prefix = base + (action.kind === 'issue' ? '/issues/' : '/pull/');
        const number = Number(record.slice(prefix.length));
        requireTrial(Number.isSafeInteger(number) && number > 0 && record === prefix + number);
    }
    return { record };
}

export function trialReadback(bot: Bot, row: Readonly<EffectIntent>, action: RepairAction, answer: EffectReadback<unknown>, now: Date) {
    const receipt = trialReceipt(action, answer.receipt);
    const observedAt = answer.qualification?.observedAt;
    const transition = action.kind === 'merge' || action.kind === 'push' ? action.kind + ':' + action.head : action.kind;
    const actor = { login: bot.botLogin, id: bot.botId };
    requireTrial(answer.verified === true && typeof observedAt === 'string' &&
        Date.parse(observedAt) >= Date.parse(row.dispatchedAt) && Date.parse(observedAt) <= now.getTime() &&
        new Date(observedAt).toISOString() === observedAt &&
        (row.receipt === null || isDeepStrictEqual(row.receipt, receipt)));
    const qualification = { record: receipt.record, target: row.target, transition, actor, observedAt };
    requireTrial(isDeepStrictEqual(answer.qualification, qualification));
    return { verified: true, receipt, qualification };
}

export function trialState(bot: Bot, row: Readonly<EffectIntent>, action: RepairAction, hook?: string) {
    const before = savedTrialBefore(bot, action, row);
    const expected = { before, ...(action.kind === 'push' ? { pushHook: hook } : {}) };
    requireTrial(row.authorization === trialAuthorization && row.attemptId === row.id &&
        isDeepStrictEqual(row.work, { projectId: project.id, kind: 'reconciliation', id: row.id }) &&
        (action.kind !== 'push' || hook && /^[a-f0-9]{64}$/.test(hook)) &&
        isDeepStrictEqual(row.expectedState, expected) && row.writer?.binding.beforeDigest === canonicalDigest(before));
    if (row.receipt !== null) trialReceipt(action, row.receipt);
    if (row.status === 'verified') trialReadback(bot, row, action, { verified: true, receipt: row.receipt,
        qualification: row.qualification }, new Date(row.verifiedAt));
}
