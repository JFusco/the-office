import { EffectUncertainError } from '../../store/effects';
import { reconcileOrdinaryLaneWrite } from './base-preflight-status';
import { activeEffectId, effectIdGuard, harnessEffect } from '../harness/effect';
import { cardStatus, setCardStatus, type Execute, type ProjectCard, type StatusField } from './project-graphql';
import { hasStatusWriteReceipt, verifyStatusWrite, writeStatusWithReceipt, type StatusTarget, type StatusWriteReceipt } from './status-write-receipt';
import type { Store } from '../../store/store';
import type { BoardUpdate, TicketJob } from '../../../src/shared';

/** A stable identity for one harness lane operation, such as closeout's move to Done bound to its merge commit. */
export interface LaneOperation {
    id: string;
    retainIntent?: boolean;
    /** Bind each discovered card to its exact Status mutation receipt. */
    captureStatusReceipt?: boolean;
    readCardStatus?: (card: ProjectCard, cards: ProjectCard[], field: StatusField, read: () => Promise<string | undefined>) => Promise<string | undefined>;
    pickupFrom?: { item: string; option: string };
    claim?: () => void;
    readBackGuard?: () => void;
    beforeCardWrite?: (item: string, effectId: string) => Promise<void>;
    /** An admitted issue move requires its exact field revision, even when other cards are included. */
    boundIssue?: { target: StatusTarget; assertCurrent: () => void; verify: () => Promise<void> };
    /** A resumed base update binds its remaining card move to the mutation revision. */
    boundCard?: StatusTarget;
    /** A recovered card is already accounted for and must never be written again in this operation. */
    settledCard?: string;
    /** The complete membership of an already settled board operation. Reading it grants no writes. */
    settledCards?: string[];
}

export const laneEffectKey = (operation: LaneOperation, item: string) => `${operation.id}:lane:${item}`;

/** Where this operation's write for one card stands: sent and awaiting read-back, already verified, or never sent. */
export function laneWrite(store: Store, job: Pick<TicketJob, 'id'>, operation: LaneOperation, item: string): 'unread' | 'verified' | undefined {
    const intent = store.getEffect(activeEffectId(store, `harness:${job.id}:${laneEffectKey(operation, item)}`));
    return intent && ['dispatching', 'uncertain'].includes(intent.status) ? 'unread' : intent?.status === 'verified' ? 'verified' : undefined;
}

/**
 * Moves one card as a harness Effect bound to its project, item, field, option and the job's head: one dispatch,
 * settled by reading the card's status back, never resent. A write sent earlier and never read back is
 * reconciled by reading, whatever lane the card shows now. `update` is recorded as pending only once the write
 * is sent, so a refused preflight leaves no board record; afterwards it is verified, or uncertain for read-back.
 */
export async function moveCardOnce(store: Store, execute: Execute, job: TicketJob, item: string, field: StatusField, option: { id: string; name: string }, operation: LaneOperation, guard: () => void, update: BoardUpdate): Promise<void> {
    const boundIssue = operation.boundIssue?.target.item === item ? operation.boundIssue : undefined;
    const target = boundIssue?.target ?? (operation.boundCard?.item === item ? operation.boundCard : undefined)
        ?? (operation.captureStatusReceipt ? { project: field.projectId, item, field: field.fieldId, option: option.id } : undefined);
    if (target && (target.project !== field.projectId || target.field !== field.fieldId || target.option !== option.id))
        throw new Error('The bound board card, Status field or target option changed');
    const key = laneEffectKey(operation, item);
    const readLane = async () => await cardStatus(store, execute, item, field.fieldId) === option.id ? { item, option: option.id } : null;
    // A write sent earlier and still unread is what a failure here may leave open; without one, a refusal is just a refusal.
    const earlier = laneWrite(store, job, operation, item);
    // A write sent earlier is settled only against the card, field and option it was sent to.
    if (earlier === 'unread') {
        const saved = store.getEffect<{ project: string; item: string; field: string; option: string }>(activeEffectId(store, `harness:${job.id}:${key}`))?.payload;
        if (!saved || saved.project !== field.projectId || saved.item !== item || saved.field !== field.fieldId || saved.option !== option.id)
            throw new Error(`Board transition needs read-back: the earlier ${option.name} write was sent to another field or option; it is left unread`);
    }
    // A move of this card saved before its Effect existed and never settled is read back by `ProjectProgress.reconcile`;
    // without that read, this operation does not authorize a first write.
    if (earlier === undefined && !store.getEffect(activeEffectId(store, `harness:${job.id}:${key}`)) &&
        job.boardUpdates?.some(saved => saved.item === item && saved.field === field.fieldId && saved.option === option.id && saved.stage === job.stage && saved.head === job.head && saved.status !== 'verified'))
        throw new Error(`Board transition needs read-back: an earlier ${option.name} move of this card has no settled record; it is left unread`);
    let sent = false;
    try {
        await harnessEffect<{ item: string; option: string } | StatusWriteReceipt | null>(store, job, { key, operation: 'github-project-status', target: `${field.projectId}:${item}`,
            payload: { project: field.projectId, item, field: field.fieldId, option: option.id, head: job.head },
            guard: operation.beforeCardWrite ? effectIdGuard(async id => { guard(); await operation.beforeCardWrite!(item, id!); guard(); }) : guard,
            claim: operation.claim && (() => { operation.claim!(); return undefined; }),
            dispatch: async id => {
                sent = true;
                if (operation.retainIntent) update.uncertainEffect = id;
                update.status = 'pending';
                update.detail = 'Harness board transition started; outcome requires read-back.';
                (job.boardUpdates ??= []).push(update);
                store.save();
                if (target) return writeStatusWithReceipt(store, execute, target, id);
                await setCardStatus(store, execute, field.projectId, item, field.fieldId, option.id);
                return readLane();
            },
            ...(target ? { verify: async receipt => {
                const id = activeEffectId(store, `harness:${job.id}:${key}`);
                return hasStatusWriteReceipt(receipt, target, id) && await verifyStatusWrite(store, execute, target, receipt);
            }, preState: readLane } : {}),
            // This recovery will not acquire provenance from a later read of a dispatched but unverified move.
            readBack: target ? async () => null : readLane });
    }
    catch (error) {
        if (sent) {
            update.status = 'uncertain';
            update.detail = String(error);
            if ((target || operation.retainIntent) && error instanceof EffectUncertainError) update.uncertainEffect = error.intentId;
            store.save();
            if (operation.captureStatusReceipt && error instanceof EffectUncertainError) {
                try {
                    const readBackGuard = operation.readBackGuard ?? guard;
                    if (await reconcileOrdinaryLaneWrite(store, execute, job, update, readBackGuard)) {
                        readBackGuard();
                        update.status = 'verified';
                        update.detail = `Original board transition verified by read-back; prior failure: ${String(error)}`;
                        store.save();
                    }
                }
                catch { /* Keep the original failure and leave any unconfirmed write open. */ }
            }
        }
        // Nothing was sent now or before: a guard or preflight refused (a hold, a pause, a changed job). Say so as it is.
        if (!sent && earlier !== 'unread' || (target || operation.retainIntent) && error instanceof EffectUncertainError) throw error;
        throw new Error(`Board transition needs read-back: ${String(error)}`);
    }
    const credit = () => {
        update.status = 'verified';
        // A reconciled earlier write keeps its own record; this one notes the card read at the lane.
        if (sent) update.detail = `${option.name} verified by read-back.`;
        else (job.boardUpdates ??= []).push(update);
    };
    if (boundIssue) store.transaction(() => { boundIssue.assertCurrent(); credit(); });
    else credit();
}
