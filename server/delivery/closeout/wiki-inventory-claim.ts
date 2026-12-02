import type { BotRedo, DependabotAdoption, TicketJob } from '../../../src/shared';
import { holdReason } from '../../office/project-holds';
import { currentAssignment } from '../../workers/assignment-context';
import { assertDeliveryMayMutate } from '../harness/guards';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import { adoptionFor, redoFor } from '../repairs/bot-redo/ledger';
import { waitOnBot } from '../repairs/bot-redo/report';
import { confirmedInventoryRun, inventoryEffect, matchesInventoryWait } from '../repairs/bot-redo/wiki-inventory-binding';
import { inventoryEffectSnapshot } from '../repairs/bot-redo/interrupted-inventory-claim';
import type { Containment } from './wiki-containment';

/** The step catch and finally must leave the newer owner's disposition untouched. */
export class WikiInventoryClaimDisplaced extends Error {}

export function wikiInventoryClaim(delivery: GitHubDelivery, job: TicketJob, record: DependabotAdoption, redo: BotRedo) {
    const { store } = delivery, claim = currentAssignment()?.claim, head = job.head, sameHead = redo.sameHead!;
    const wait = sameHead.inventoryWait, admitted = wait?.admitted, runId = redo.run?.id, attempt = redo.run?.attempt;
    const assertCurrent = () => {
        if (!claim || !store.activeClaims().some(c => c.id === claim.id && c.status === 'running') ||
            !delivery.jobs.includes(job) || job.status !== 'working' || job.stage !== 'merge' || job.head !== head ||
            adoptionFor(store, job) !== record || redoFor(record, job.pr, head) !== redo || redo.sameHead !== sameHead ||
            sameHead.inventoryWait !== wait || wait?.admitted !== admitted || redo.settled || redo.closed || job.supersededWikiClose)
            throw new WikiInventoryClaimDisplaced();
    };
    assertCurrent();
    const watching = () => store.transaction(() => {
        if (wait) delete wait.admitted;
        waitOnBot(job, `Wiki PR #${job.pr} is waiting for evidence from its original redo run and inventory base.`);
    });
    if (!inventoryEffect(delivery, job, record, redo) || wait && (!matchesInventoryWait(job, record, redo, wait) ||
        !admitted || admitted.claim)) {
        // Never consume another job's wait.
        waitOnBot(job, `Wiki PR #${job.pr} waits for the original containment owner.`);
        return;
    }
    if (admitted && admitted.effects !== inventoryEffectSnapshot(store, job)) {
        watching();
        return;
    }
    if (admitted) store.transaction(() => { admitted.claim = claim!.id; });
    return {
        assertCurrent,
        recordHold(detail: string) {
            const reason = holdReason(store.project, job.key);
            if (admitted && admitted.claim === claim!.id && reason && detail === `Error: ${job.key} is held: ${reason}`)
                store.transaction(() => { admitted.hold = detail; });
        },
        releaseForRetry() {
            if (wait && admitted?.claim === claim!.id) store.transaction(() => { delete sameHead.inventoryWait; });
        },
        /** Finish the read-only portion before allowing the ordinary proof/close transition. */
        async accept(result: Containment) {
            assertCurrent();
            const mismatch = 'refusal' in result && result.mismatch;
            if (!wait && 'refusal' in result && result.retry && !mismatch) return true;
            const live = await confirmedInventoryRun(delivery, job, record, redo).catch(() => undefined);
            assertCurrent();
            assertDeliveryMayMutate(store, delivery.jobs, job, head);
            if (!live || live.run !== runId || live.attempt !== attempt || !inventoryEffect(delivery, job, record, redo)) {
                watching();
                return false;
            }
            if (!mismatch) return true;
            store.transaction(() => {
                sameHead.inventoryWait = { job: job.id, adoption: record.id, pr: job.pr, head, effect: redo.effectId!, ...live, ...mismatch };
                waitOnBot(job, `Wiki PR #${job.pr} inventory base ${mismatch.base} differs from target ${mismatch.target}; watching for alignment.`);
            });
            return false;
        },
    };
}
