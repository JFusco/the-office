import { z } from 'zod';
import { LifecycleDiagnostic } from '../../workers/lifecycle/contract';

const provider = z.enum(['codex', 'claude']);
const text = z.string().min(1);
const settings = z.object({
    requestedModel: text.nullish(), requestedEffort: text.nullish(),
    observedModel: text.nullish(), observedEffort: text.nullish(),
});
const singleRequestRollout = z.object({
    source: z.literal('codex-rollout'), completeness: z.literal('complete'), requests: z.literal(1),
    observedModels: z.array(text).optional(), observedEfforts: z.array(text).optional(),
});
export const workRecord = settings.extend({
    id: text, stage: text, provider, startedAt: z.iso.datetime(), executionStatus: z.literal('completed').optional(),
    status: text, processId: z.number().int().positive().optional(), quotaWriter: z.boolean().optional(), quotaRefusal: z.unknown().optional(),
    accounting: z.object({
        cost: z.object({ completeness: z.string(), microUsd: z.number().int().nonnegative().nullable() }),
        usage: singleRequestRollout.optional().catch(undefined),
    }).optional(),
});
export const profiles = z.enum(['reader', 'editor', 'checks', 'jira-native', 'qa-native', 'brain-native', 'github-native', 'slack-native']);
export const nativeSettings = settings.extend({ observedAssistantModels: z.array(text).nullish() });
export const lifecycle = LifecycleDiagnostic;

// A change of client, configuration, account, terms or execution context invalidates the check.
// These are synthetic revision references. None is presented or retained by the report.
const binding = {
    workerId: text, provider, model: text, effort: text, clientVersion: text,
    accountRevision: text, settingsRevision: text, termsRevision: text, contextRevision: text,
};
export const observation = z.strictObject({
    ...binding, requestChecked: z.boolean(), mode: z.enum(['manual', 'scheduled', 'substitution', 'helper']),
    configuration: z.strictObject({ endpoint: z.enum(['first-party', 'gateway']), hooks: z.boolean(),
        plugins: z.boolean(), mcp: z.boolean(), helpers: z.boolean(), substitution: z.boolean(), managedPolicyPreserved: z.boolean() }),
    selected: z.strictObject({ provider, model: text, effort: text, root: text, args: z.array(z.string()) }),
    child: z.strictObject({ executable: text, cwd: text, args: z.array(z.string()), env: z.record(z.string(), z.string()) }),
});
export const review = z.strictObject({
    ...binding, login: z.enum(['subscription', 'key', 'gateway', 'unknown']),
    checkedAt: z.iso.datetime(), expiresAt: z.iso.datetime(),
    permitted: z.boolean(), triggerApproved: z.boolean(), hardStop: z.boolean(), attributable: z.boolean(),
    pinnedOrRefused: z.boolean(),
});
export function sameContext(run: z.infer<typeof observation>, check: z.infer<typeof review>) {
    return Object.keys(binding).every(key => {
        const field = key as keyof typeof binding;
        return run[field] === check[field];
    });
}
