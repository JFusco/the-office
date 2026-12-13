import { z } from 'zod';
import { DEVELOPER_MODEL } from '../workers/claude';
import type { ModelRoute } from './model-routes';

const provider = z.enum(['codex', 'claude']);
const effort = z.enum(['medium', 'high', 'xhigh']);
const sol = 'gpt-6.2-sol', astra = 'gpt-6.2-astra';
const pin = z.strictObject({
    provider: provider.optional(),
    model: z.enum([sol, astra, DEVELOPER_MODEL]).optional(),
    effort: effort.optional(),
});
const policy = z.strictObject({
    allowed: z.array(provider),
    proof: z.enum(['either', 'codex-only']),
    pin: pin.optional(),
});
const task = z.discriminatedUnion('stage', [
    z.strictObject({ stage: z.literal('check') }),
    z.strictObject({ stage: z.literal('investigate') }),
    z.strictObject({
        stage: z.literal('repair'),
        risk: z.enum(['isolated', 'multi-stage', 'failed-validation', 'sensitive', 'unresolved-complex']),
    }),
    z.strictObject({
        stage: z.literal('review'),
        writer: z.strictObject({ provider, session: z.string().trim().min(1), head: z.string().regex(/^[0-9a-f]{40}$/),
            model: z.string().min(1).optional(), effort: z.string().nullable().optional() }),
        allowSameProvider: z.boolean(),
    }),
]);

export type RepairTask = z.infer<typeof task>;
export type RepairPolicy = z.infer<typeof policy>;
export type RepairRoute = ModelRoute & { source: 'repair-policy'; effort: z.infer<typeof effort>; readOnly: boolean };
type Selection = { state: 'eligible'; routes: RepairRoute[] } | { state: 'blocked' | 'no-model'; reason: string };

/** A preference list only. Qualification, account status and the live claim are checked separately. */
export function repairRoutes(input: RepairTask, settings: RepairPolicy): Selection {
    const parsed = task.safeParse(input);
    if (!parsed.success) return { state: 'blocked', reason: 'Missing repair stage, risk or writer evidence.' };
    const work = parsed.data;
    if (work.stage === 'check') return { state: 'no-model', reason: 'Deterministic check.' };
    const configured = policy.safeParse(settings);
    if (!configured.success) return { state: 'blocked', reason: 'Unsupported repair provider, model, effort or proof policy.' };
    const { allowed, proof, pin } = configured.data;
    const codexFirst = work.stage === 'review' ? work.writer.provider === 'claude'
        : work.stage === 'investigate' || work.risk === 'sensitive' || work.risk === 'unresolved-complex';
    const order: ModelRoute['provider'][] = codexFirst ? ['codex', 'claude'] : ['claude', 'codex'];
    const eligible = order.filter(p => allowed.includes(p) && (proof === 'either' || p === 'codex') &&
        (work.stage !== 'review' || work.allowSameProvider || p !== work.writer.provider));
    if (!eligible.length) return { state: 'blocked', reason: 'No provider meets the permissions, proof and independence requirements.' };

    const routine = work.stage === 'investigate' || work.stage === 'repair' && work.risk === 'isolated';
    const level = pin?.effort ?? (routine ? 'medium' : 'high');
    if (level === 'xhigh' && !(work.stage === 'repair' && work.risk === 'unresolved-complex'))
        return { state: 'blocked', reason: 'Very high effort is reserved for unresolved complex repairs.' };
    if (level === 'medium' && work.stage === 'review')
        return { state: 'blocked', reason: 'Independent repair review requires high effort.' };
    const routes: RepairRoute[] = [];
    for (const candidate of eligible) {
        if (pin?.provider && pin.provider !== candidate) continue;
        const model = pin?.model ?? (candidate === 'claude' ? DEVELOPER_MODEL : routine ? sol : astra);
        if ((candidate === 'claude') !== (model === DEVELOPER_MODEL)) continue;
        // An explicit exception covers only the measured isolated Codex pair, even under a model pin.
        if (work.stage === 'review' && candidate === work.writer.provider &&
            (candidate !== 'codex' || work.writer.model !== sol || work.writer.effort !== 'medium' || model !== astra || level !== 'high')) continue;
        routes.push({ provider: candidate, model, effort: level, source: 'repair-policy', readOnly: work.stage !== 'repair' });
    }
    return routes.length ? { state: 'eligible', routes } :
        { state: 'blocked', reason: 'The pinned provider or model conflicts with the available permissions or required proof.' };
}
