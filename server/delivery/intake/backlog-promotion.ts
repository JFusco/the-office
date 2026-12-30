import { isDeepStrictEqual } from 'node:util';
import { assertCheckoutOwner, assertCheckoutSession, currentCheckoutOwner } from '../candidate/checkout-ownership';
import type { AssignedIssue } from '../../../src/shared';
import type { Store } from '../../store/store';
import { currentBacklogArrival } from '../../triage/github-backlog';
import { pendingIssueAssignment } from '../../github/pending-issue-assignment';
import { sanitize } from '../../office/security';
import { executeGitHubWrite, reconcileGitHubWrite } from '../../github/identity/write-boundary';
import { hasStatusWriteReceipt, verifyStatusWrite, writeStatusWithReceipt } from '../board/status-write-receipt';
import type { Execute } from '../board/project-graphql';
import { assertFieldSettled } from '../stopped-card/board-write';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { IntakeContext } from './admission';
import { initialBacklogStatus } from './backlog-status';
import { promotionEffects, promotionIntent, reportPromotionWait, type PromotionBefore, type PromotionTarget } from './backlog-promotion-ledger';
import { pickupBlocker, pickupOwners } from './pickup-owners';
import { settleReceiptlessPromotion } from './settle-receiptless-promotion';
import { refreshBacklogPromotionOutbox } from '../../conversations/current-outbox';
import { backlogPromotionActionFields } from '../../conversations/outbox';

/** Read back the saved target before fresh inventory, including under a background quota hold. */
export async function reconcileBacklogPromotions(store: Store, execute: Execute) {
    const pending: ReturnType<typeof promotionEffects> = [];
    for (const effect of promotionEffects(store, 'attempted')) {
        if (!effect.dispatchedAt) continue;
        const settled = await reconcileGitHubWrite(store, effect.id, async saved => {
            const receipt = saved.receipt;
            return { verified: hasStatusWriteReceipt(receipt, effect.payload, saved.id) &&
                await verifyStatusWrite(store, execute, effect.payload, receipt), receipt, requireUnchangedIntent: true };
        }).catch(() => false);
        if (!settled) {
            await settleReceiptlessPromotion(store, execute, effect.id);
            const current = store.getEffect<PromotionTarget>(effect.id);
            if (current && ['dispatching', 'uncertain'].includes(current.status)) {
                pending.push(current);
                reportPromotionWait(store, current, 'pickup-promotion-unverified',
                    current.error || 'Waiting for a matching receipt and independent Status read-back.');
            }
        }
    }
    refreshBacklogPromotionOutbox(store, pending);
}

/** Prepare only one issue. The next inventory read, independently of this mutation, supplies Ready. */
export async function promoteBacklog(context: IntakeContext, delivery: GitHubDelivery, issue: AssignedIssue) {
    const { store } = context, { execute } = delivery, key = issue.key, number = Number(key.slice(3));
    const arrival = currentBacklogArrival(context.state, issue);
    const intent = () => promotionIntent(store, key, arrival?.placement, arrival?.generation);
    const { id, saved } = intent();
    if (saved?.dispatchedAt || pickupBlocker(context, issue, 0, false, true)) return;
    const guard = () => {
        const reason = pickupBlocker(context, issue, 0, false, true);
        if (reason) throw new Error(reason);
        if (intent().id !== id || intent().saved?.dispatchedAt || !isDeepStrictEqual(arrival, currentBacklogArrival(context.state, issue)))
            throw new Error('Another attempt owns the Backlog promotion');
    };
    const read = () => initialBacklogStatus(store, execute, issue);
    const checkout = currentCheckoutOwner(delivery, key);
    const checkCheckout = () => assertCheckoutOwner(store, execute, issue, checkout);
    const checkSession = () => assertCheckoutSession(store, issue, checkout);
    const rejectPrepared = (error: unknown) => {
        if (saved?.status === 'prepared') store.updateEffect(id, 'prepared', row => {
            row.status = 'rejected';
            row.error = sanitize(String(error));
        });
    };
    try {
        const first = await read();
        guard();
        const field = first.target;
        const binding = (owners: string[]): PromotionBefore => ({
            url: issue.url, issue: first.issueId, owners: [...owners].sort(), option: first.source, events: first.events,
            ...(arrival && { generation: arrival.generation, assignee: arrival.assignee }),
        });
        if (saved && (!isDeepStrictEqual(saved.payload, field) || !isDeepStrictEqual(saved.expectedState, binding(first.owners))))
            throw new Error('The prepared Backlog promotion no longer matches the issue and card');
        const observedOwners = issue.assignees ?? (issue.assignee ? [issue.assignee] : []);
        if (observedOwners.some(owner => !first.owners.some(current => current.toLowerCase() === owner.toLowerCase())))
            throw new Error('A human owner was withdrawn after the Backlog observation');
        const assertNoCompetingMove = () => {
            assertFieldSettled(store, field, id);
            if (store.state.knowledge?.lessons.some(lesson => lesson.repositoryInstruction?.lanePending &&
                lesson.repositoryInstruction.issueUrl === issue.url)) throw new Error('The lesson handoff owns the first move');
        };
        assertNoCompetingMove();
        const qualifiedIssue = { ...issue, assignees: first.owners, assignee: first.owners[0] ?? '' };
        const sameCard = (current: Awaited<ReturnType<typeof read>>) => current.issueId === first.issueId &&
            isDeepStrictEqual(current.target, field) && isDeepStrictEqual(current.events, first.events);
        let checkingFreshAssignment = false;
        const owner = await pickupOwners(context, delivery, qualifiedIssue, 0, false, {
            assertCurrent: () => {
                guard();
                assertNoCompetingMove();
                // Assignment read-back never enters fresh write preflight.
                if (checkingFreshAssignment) checkSession();
            },
            ...(arrival && { assignee: arrival.assignee, placement: id }),
            preflight: async () => {
                const current = await read();
                if (!sameCard(current) || (!arrival && current.owners.length)) throw new Error('The issue changed before assignment');
                await checkCheckout();
                checkingFreshAssignment = true;
            },
        });
        if (!owner?.owners.length || pendingIssueAssignment(store, number)) return;
        if (first.owners.some(login => !owner.owners.some(current => current.toLowerCase() === login.toLowerCase())))
            throw new Error('A human owner was withdrawn during assignment');
        const before = binding(owner.owners);
        if (saved && !isDeepStrictEqual(saved.expectedState, before))
            throw new Error('The prepared Backlog promotion no longer matches the issue and card');
        const assertCurrent = () => {
            guard();
            assertNoCompetingMove();
            if (pendingIssueAssignment(store, number)) throw new Error('An earlier assignment needs read-back');
            checkSession();
        };
        const preflight = async () => {
            const current = await read();
            await checkCheckout();
            assertCurrent();
            if (!sameCard(current) || !isDeepStrictEqual([...current.owners].sort(), before.owners))
                throw new Error('The card or its verified owners changed before its Ready move');
        };
        await executeGitHubWrite(store, {
            id, work: { projectId: store.project.id, kind: 'issue', id: String(number) }, attemptId: id,
            operation: 'github-project-status', authorization: 'office-harness', target: field.project + ':' + field.item,
            payload: field, expectedState: before, admit: assertCurrent, preflight,
            claim: () => {
                try { assertCurrent(); }
                catch (error) { return String(error); }
                // Persist the follow-up with the dispatch claim, before the provider can change Status.
                const at = store.clock.now().toISOString();
                store.state.outbox = [
                    { ...backlogPromotionActionFields({ id, key, url: issue.url }), status: 'open', createdAt: at, updatedAt: at },
                    ...store.state.outbox.filter(action => action.id !== id),
                ];
            },
            dispatch: ({ project, item, field, option }) => writeStatusWithReceipt(store, execute, { project, item, field, option }, id),
            verify: async (receipt, target) => hasStatusWriteReceipt(receipt, target, id) && await verifyStatusWrite(store, execute, target, receipt),
        }, { board: field.project, field: field.field, credentialCheck: preflight });
    } catch (error) {
        rejectPrepared(error);
        const current = store.getEffect<PromotionTarget>(id);
        if (current?.status === 'uncertain' && current.dispatchedAt)
            reportPromotionWait(store, current, 'pickup-promotion-unverified', current.error || sanitize(String(error)));
        if (current?.dispatchedAt) refreshBacklogPromotionOutbox(store);
        throw error;
    }
    refreshBacklogPromotionOutbox(store);
}
