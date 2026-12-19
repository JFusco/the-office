import { Ajv } from 'ajv';
import { z } from 'zod';
import type { Store } from '../../store/store';
import type { TicketJob } from '../../../src/shared';
import { digest } from '../repair-case';
import { activeEffectId } from '../../delivery/harness/effect';
import { boardMissRequest } from '../../delivery/recovery/missed-board-settlement';
import type { Entry } from './journal';

const actions = z.enum(['brief', 'wait', 'refresh', 'reassess', 'reconcile', 'reconcile-validation',
    'reconcile-preparation', 'observe-dependencies', 'check-lesson-coverage', 'repair']);
export type InterventionAction = z.infer<typeof actions>;

// A completed request proves only that operation. A successful delivery is a separate observation.
const receipt = z.strictObject({
    action: actions.nullable(),
    result: z.enum(['observed', 'requested', 'fresh-read', 'reconciled', 'published-description']),
    operatorAssisted: z.boolean(),
    proof: z.string().regex(/^[a-f0-9]{64}$/).nullable(),
});
export type Attribution = z.infer<typeof receipt>;
const validate = new Ajv({ strict: true }).compile(z.toJSONSchema(receipt, { target: 'draft-7' }));

function publishedDescription(store: Store, job: TicketJob, id: string) {
    for (const park of job.releasedParks ?? []) {
        const decision = park.metadata?.recheck;
        if (decision?.actor !== 'overlord' || decision.receipt !== id || !decision.suggestion) continue;
        for (const repair of [...(job.prMetadataRepairHistory ?? []), job.prMetadataRepair]) {
            const bound = repair?.binding, pub = bound?.publishedPark;
            if (!repair || !bound || bound.jobId !== job.id || bound.projectId !== store.project.id ||
                bound.head !== decision.head || !pub || pub.at !== park.at || pub.suggestion?.body !== decision.suggestion.body) continue;
            const effect = store.getEffect(activeEffectId(store, 'harness:' + job.id + ':pr-metadata:' + repair.id));
            const saved = effect?.receipt as { head?: string; body?: string } | undefined;
            if (effect?.status === 'verified' && effect.operation === 'github-pr-metadata' && effect.dispatchedAt &&
                effect.work?.projectId === store.project.id && effect.work.kind === 'delivery' && effect.work.id === job.id &&
                saved?.head === bound.head && saved.body === decision.suggestion.body) return effect;
        }
    }
}

function operation(store: Store, entry: Entry, job?: TicketJob): Pick<Attribution, 'result' | 'proof'> {
    const decision = entry.intervention;
    if (!decision || decision.action === 'wait' || decision.action === 'brief' || decision.episode !== entry.episode ||
        entry.work.projectId !== store.project.id) return { result: 'observed', proof: null };
    const { action, receipt } = decision;
    const requested = { result: 'requested', proof: null } as const;
    if (action === 'reassess' && job) {
        const effect = publishedDescription(store, job, receipt);
        if (effect) return { result: 'published-description', proof: digest(effect) };
    }
    const requests = store.state.coordination?.requests?.filter(r => r.id === receipt) ?? [];
    const request = requests[0];
    if (requests.length !== 1 || request.status !== 'completed' || request.stop ||
        !(Date.parse(request.requestedAt) >= Date.parse(entry.first))) return requested;
    if (action === 'refresh' && request.action === action && !request.key && !request.head) {
        const read = request.observation;
        if (read?.request === receipt && read.claim && read.outcome === 'fresh' && read.observedAt &&
            Date.parse(read.observedAt) >= Date.parse(request.requestedAt) &&
            Date.parse(request.requestedAt) >= Date.parse(entry.providerStop?.at ?? entry.first))
            return { result: 'fresh-read', proof: digest(read) };
    }
    if (!job || job.key !== request.key || !request.head) return requested;
    const writer = request.supervisedWriter;
    if (action === 'reconcile' && writer?.job === job.id && request.head === writer.worker &&
        request.action === (writer.stage === 'implement' ? 'reconcile-implementation' : 'reconcile-base-update'))
        return { result: 'reconciled', proof: digest(request) };
    if ((action === 'reconcile-preparation' || action === 'reconcile-validation') && request.action === action &&
        (store.state.workLog?.some(w => w.id === request.head && w.requestId === job.id && w.ticket === job.key) ||
            action === 'reconcile-preparation' && request.head === job.stoppedCard?.id))
        return { result: 'reconciled', proof: digest(request) };
    return requested;
}

/** Only durable, exact-job evidence counts as operator help. Ownership or a model's guess is insufficient. */
export function attribution(store: Store, entry: Entry): Attribution {
    const coordination = store.state.coordination;
    const job = entry.work.kind === 'delivery' && entry.work.projectId === store.project.id
        ? coordination?.jobs?.find(j => j.id === entry.work.id) : undefined;
    const operatorAssisted = !!job && !!(job.writerRestarts?.some(r => r.quotaDecision) || job.attestedMetadataRecheck ||
        job.releasedParks?.some(p => p.metadata?.recheck?.actor === 'operator') || boardMissRequest(store, job) ||
        coordination?.requests?.some(r => r.status === 'completed' && (r.wikiBase?.selection.job === job.id ||
            r.prMetadataRecovery?.jobId === job.id)));
    const result = receipt.parse({ action: entry.intervention?.action ?? null, operatorAssisted, ...operation(store, entry, job) });
    if (!validate(result)) throw Error('Invalid Overlord attribution');
    return result;
}

export function attributionSummary(value: Attribution) {
    const detail = {
        observed: 'Overlord observed completion. No repair attributed.',
        requested: 'Overlord requested action. Its effect is unconfirmed.',
        'fresh-read': 'Overlord requested a verified fresh read.',
        reconciled: 'The Office completed the reconciliation Overlord requested.',
        'published-description': 'The Office verified publication of the description Overlord drafted.',
    };
    return (value.operatorAssisted ? 'Operator assisted. ' : '') + detail[value.result];
}
