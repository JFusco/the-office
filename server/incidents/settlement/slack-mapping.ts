import type { SettlementActor, SlackRecords } from '../../../src/contracts/stale-state';
import type { OfficeSnapshot, SlackDelivery } from '../../../src/shared';
import { supersedeSlackDelivery } from '../../conversations/slack/supersede-delivery';
import { overseerReplacementRequest, replacementContext, slackFingerprint, supersedingDelivery } from '../../conversations/slack/supersession-proof';
import { holdReason } from '../../office/project-holds';
import { touchesUnsettled } from '../../operations/stale-records';
import { unsettledEffects } from '../../operations/unsettled-effects';
import type { Store } from '../../store/store';
import type { Mapping, MappingContext } from './mapping';
import { sameActor } from './request';

/** Whether a settlement is finalized in the ledger and has since lapsed; supplied by the caller, which holds the ledger. */
export type SettlementLapsed = (actor: SettlementActor) => boolean;

const future = (replacement: SlackDelivery, now: Date) => Number(replacement.messageTs) * 1000 > now.getTime() + 5000 || Date.parse(replacement.createdAt) > now.getTime();
const deliveries = (state: OfficeSnapshot) => state.slackDeliveries ?? [];
const uncertain = (state: OfficeSnapshot, request: string) => deliveries(state).filter(delivery => delivery.requestId === request && delivery.status === 'uncertain');
const unique = (state: OfficeSnapshot, id: string) => deliveries(state).filter(delivery => delivery.id === id).length === 1;

/** The ticket the uncertain delivery was about, as `replacementContext` reads it. */
function ticketOf(state: OfficeSnapshot, original: SlackDelivery): string {
    return state.coordination?.notices?.entries.find(entry => entry.id === original.requestId)?.key
        || state.messages.find(message => message.id === original.requestId && message.from === 'human')?.ticket || '';
}

/** Why a write or a claim on this request still needs its own read-back, or null. */
function unsettledWrite(store: Store, request: string): string | null {
    const effect = store.getEffect(`slack:${request}`);
    if (effect && ['dispatching', 'uncertain'].includes(effect.status)) return `the Slack send of ${request} is ${effect.status} in the Effects ledger`;
    const refs = [{ projectId: store.project.id, kind: 'notice' as const, id: request }, { projectId: store.project.id, kind: 'conversation' as const, id: request }];
    if (touchesUnsettled(unsettledEffects(store), refs)) return `a write for ${request} is still dispatching or uncertain`;
    if (store.activeClaims().some(claim => refs.some(ref => claim.work.kind === ref.kind && claim.work.id === ref.id))) return `${request} is claimed by work in progress`;
    return null;
}

/** An IT investigation of this exact delivery that is being worked now: settling it would race the diagnosis. */
function workingCase(store: Store, delivery: SlackDelivery): string | null {
    for (const entry of store.state.it?.investigations ?? []) {
        if (entry.source.kind !== 'slack' || entry.source.id !== delivery.id || entry.source.requestId !== delivery.requestId) continue;
        const running = (store.state.workLog ?? []).some(work => work.requestId === entry.id && ['running', 'stopping'].includes(work.status));
        const claimed = store.activeClaims().some(claim => claim.work.kind === 'conversation' && claim.work.id === entry.id);
        if (entry.status === 'working' || running || claimed) return `IT investigation ${entry.id} of ${delivery.id} is being worked`;
    }
    return null;
}

/**
 * `supersede-slack-delivery`, for a standalone `slack-delivery` subject: its ID is the request the
 * message answered, and only the delivery source reports it. A notice or conversation that absorbs
 * the delivery is a different subject and is not settled here.
 *
 * Every uncertain delivery of that request is either already superseded by a proof that still
 * holds (read-only coverage) or gets exactly one newer confirmed replacement whose human request to
 * Morgan names it (`slackReplacement.originalDeliveryId`), created strictly after it, and that the existing proof accepts: same
 * recipient, target type, workspace and linked work, a verified receipt, in time. A shared ticket or
 * pull request alone, a missing, wrong or second binding, a changed receipt, an unsettled write or
 * claim on the original's or the replacement's request, or an IT case of the delivery being worked
 * is refused. These are read again inside the write's transaction. An
 * earlier proof that no longer holds may be kept as history only when it was an Overseer settlement
 * whose incident settlement has lapsed. The original stays uncertain and nothing is sent.
 */
export function slackMapping(lapsed: SettlementLapsed): Mapping<SlackRecords> {
    return {
        mapping: 'supersede-slack-delivery',
        kinds: ['slack-delivery'],
        find({ store, subject, now }) {
            const state = store.state, all = uncertain(state, subject.id);
            if (!all.length) return { unsupported: 'no uncertain Slack delivery of this request is left' };
            const outstanding = all.filter(delivery => !supersedingDelivery(state, delivery)).sort((a, b) => a.id.localeCompare(b.id));
            if (!outstanding.length) return { unsupported: 'every uncertain delivery of this request is already superseded' };
            const write = unsettledWrite(store, subject.id);
            if (write) return { unsupported: write };
            const supersessions: SlackRecords['supersessions'] = [];
            for (const original of outstanding) {
                if (!unique(state, original.id)) return { unsupported: `Slack delivery ${original.id} is not unique in this project` };
                const prior = original.supersededBy;
                if (prior && !prior.actor) return { unsupported: `an operator's earlier proof for ${original.id} no longer holds; only the operator can reconcile it` };
                if (prior?.actor && !lapsed(prior.actor)) return { unsupported: `the earlier Overseer settlement of ${original.id} (${prior.actor.event}) has not lapsed` };
                const ticket = ticketOf(state, original), hold = ticket ? holdReason(store.project, ticket) : undefined;
                if (hold) return { unsupported: `${ticket} is held: ${hold}` };
                const working = workingCase(store, original);
                if (working) return { unsupported: working };
                // The Overseer takes only a strictly newer replacement whose human request names this original.
                const bound = deliveries(state).filter(candidate => candidate.status === 'confirmed' && unique(state, candidate.id) && !future(candidate, now)
                    && !!replacementContext(state, original, candidate) && !!overseerReplacementRequest(state, original, candidate));
                if (bound.length !== 1) return { unsupported: bound.length ? `more than one confirmed replacement is bound to ${original.id}` : `no strictly newer confirmed replacement's human request names ${original.id}` };
                const [replacement] = bound, request = overseerReplacementRequest(state, original, replacement)!;
                const busy = unsettledWrite(store, replacement.requestId);
                if (busy) return { unsupported: `the replacement is not settled: ${busy}` };
                supersessions.push({ original: { id: original.id, fingerprint: slackFingerprint(original) }, replacement: { id: replacement.id, fingerprint: slackFingerprint(replacement) }, request: { id: request.id }, context: replacementContext(state, original, replacement)! });
            }
            if (new Set(supersessions.map(row => row.replacement.id)).size !== supersessions.length) return { unsupported: 'one replacement is bound to more than one original' };
            return { records: { supersessions } };
        },
        applied({ store }, records, actor) {
            return records.supersessions.some(({ original }) => {
                const saved = deliveries(store.state).find(delivery => delivery.id === original.id);
                return sameActor(saved?.supersededBy?.actor, actor) || !!saved?.supersessionHistory?.some(earlier => sameActor(earlier.actor, actor));
            });
        },
        apply({ store }, records, actor, reason) {
            for (const { original, replacement } of records.supersessions)
                supersedeSlackDelivery(store, { originalDeliveryId: original.id, replacementDeliveryId: replacement.id, reason }, actor);
        },
        settled: (context, records, actor) => slackSettled(context, records, actor),
    };
}

/** Every named original stays uncertain and is superseded by its bound replacement under this receipt, and no uncertain delivery of the request is left outstanding. */
function slackSettled({ store, subject }: MappingContext, records: SlackRecords, actor: SettlementActor): boolean {
    const state = store.state;
    const each = records.supersessions.every(({ original, replacement, request, context }) => {
        const saved = deliveries(state).find(delivery => delivery.id === original.id), current = deliveries(state).find(delivery => delivery.id === replacement.id);
        return !!saved && !!current && saved.status === 'uncertain' && slackFingerprint(saved) === original.fingerprint && slackFingerprint(current) === replacement.fingerprint
            && supersedingDelivery(state, saved)?.id === replacement.id && saved.supersededBy?.contextFingerprint === context && sameActor(saved.supersededBy.actor, actor)
            && overseerReplacementRequest(state, saved, current)?.id === request.id;
    });
    return each && uncertain(state, subject.id).every(delivery => !!supersedingDelivery(state, delivery));
}
