import { refreshStoredOutbox } from '../../operations/checkpoint-disposition/refresh-outbox';
import { z } from 'zod';
import { overseerReplacementRequest, replacementContext, slackFingerprint, supersedingDelivery } from './supersession-proof';
import { investigationResolution, syncInvestigations } from '../../it/investigations/ledger';
import { sanitize } from '../../office/security';
import type { Store } from '../../store/store';
import type { SettlementActor } from '../../../src/contracts/stale-state';
import type { SlackDelivery } from '../../../src/shared';

const Input = z.object({ originalDeliveryId: z.string().min(1).max(200), replacementDeliveryId: z.string().min(1).max(200), reason: z.string().trim().min(1).max(1000) }).strict();

/**
 * Explicit operator authority or an explicitly bound human follow-up closes local alerts, never a send.
 *
 * With `actor`, the Overseer's stale-state settlement (Overseer phase 8): the replacement's human
 * request must name this original, an existing proof that still holds is never replaced, and only
 * the Slack investigations bound to this exact delivery are resolved, so no unrelated case is
 * admitted and nothing is learned. The caller decides whether an earlier invalid proof may be kept
 * as history.
 */
export function supersedeSlackDelivery(store: Store, input: unknown, actor?: SettlementActor) {
    const request = Input.parse(input);
    return store.transaction(() => {
        const originals = store.state.slackDeliveries?.filter(delivery => delivery.id === request.originalDeliveryId) || [];
        const replacements = store.state.slackDeliveries?.filter(delivery => delivery.id === request.replacementDeliveryId) || [];
        if (originals.length !== 1 || replacements.length !== 1) throw new Error('Exact original and replacement deliveries required in this project');
        const [original] = originals, [replacement] = replacements;
        if (original.supersededBy) {
            if (actor && supersedingDelivery(store.state, original)) throw new Error('Original warning is already superseded by a proof that still holds');
            if (supersedingDelivery(store.state, original)?.id === replacement.id) return original.supersededBy;
            if (supersedingDelivery(store.state, original)) throw new Error('Original warning is already superseded by a verified replacement');
        }
        const context = replacementContext(store.state, original, replacement);
        if (Number(replacement.messageTs) * 1000 > store.clock.now().getTime() + 5000 || Date.parse(replacement.createdAt) > store.clock.now().getTime()) throw new Error('Replacement receipt is in the future');
        if (!context) throw new Error('Replacement must be a newer confirmed message for the same recipient, workspace and explicitly linked work');
        if (actor && !overseerReplacementRequest(store.state, original, replacement)) throw new Error("The replacement's human request does not name this original delivery, or the replacement is not strictly newer");
        if (original.supersededBy) (original.supersessionHistory ??= []).push(original.supersededBy);
        original.supersededBy = { projectId: store.project.id, replacementDeliveryId: replacement.id, originalFingerprint: slackFingerprint(original), replacementFingerprint: slackFingerprint(replacement), contextFingerprint: context, reason: sanitize(request.reason), at: store.clock.now().toISOString(), ...(actor ? { actor } : {}) };
        if (actor) resolveBoundInvestigations(store, original);
        else syncInvestigations(store);
        refreshStoredOutbox(store);
        store.emit('slack-delivery-superseded', actor
            ? `Earlier Slack warning closed by a verified replacement the Overseer recorded for incident ${actor.incident}. Original send outcome and failure history retained.`
            : 'Earlier Slack warning closed by a verified replacement. Original send outcome and failure history retained.', 'pm');
        return original.supersededBy;
    });
}

/** Resolves only the existing Slack investigations of this exact delivery, as the ordinary sync would, keeping their attempts. */
function resolveBoundInvestigations(store: Store, original: SlackDelivery) {
    const now = store.clock.now().toISOString();
    for (const entry of store.state.it?.investigations ?? []) {
        if (entry.retirement || entry.status === 'resolved' || entry.source.kind !== 'slack' || entry.source.id !== original.id || entry.source.requestId !== original.requestId) continue;
        const resolution = investigationResolution(store, entry);
        if (!resolution) continue;
        entry.status = 'resolved'; entry.nextAt = ''; entry.updatedAt = now;
        entry.resolution = { ...resolution, at: now };
        store.emit('it-investigation-resolved', 'Earlier warning closed by a verified replacement; original outcome remains unknown.', 'it', entry.source.ticket);
    }
}
