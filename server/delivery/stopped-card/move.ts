import { assertCheckoutOwner, type CurrentOwner } from '../candidate/checkout-ownership';
import { statusRevision } from './status-revision';
import { assertIssueOwner } from './issue-owner';
import { projectCards, statusField, type Execute } from '../board/project-graphql';
import { resolveLane } from '../board/move-lane';
import { readBackLegacyLane } from '../board/legacy-lane-readback';
import { priorMove, writeBoard } from './board-write';
import { protectedPlanning } from '../pipeline/planning-reroute';
import { requireVerifiedWithheldBlock } from '../recovery/owner-completion/settled-writes';
import type { Store } from '../../store/store';
import type { TicketJob } from '../../../src/shared';
import type { StoppedCard } from '../../../src/contracts/stopped-card';

export async function moveStoppedCard(store: Store, execute: Execute, job: TicketJob, card: StoppedCard, returning: boolean, guard: () => void, shouldBlock: () => boolean, beforeReturn?: () => Promise<void>, claimReturn?: () => string | undefined, owner?: CurrentOwner) {
    const prior = priorMove(store, job, card, returning);
    if (prior?.dispatchedAt) {
        if (!card.route) throw new Error('The original card move has no saved lane');
        await writeBoard(store, execute, job, card, card.route, returning, async () => { throw new Error('A dispatched board move is read-only'); });
        return true;
    }
    const allowed = () => returning ? !protectedPlanning(job) && !card.humanMoved && !['blocked', 'interrupted'].includes(job.status) : shouldBlock();
    if (returning && ['blocked', 'interrupted'].includes(job.status)) throw new Error('The delivery stopped again before its lane return');
    if (!allowed()) return false;
    if (returning && card.commentWithheld) requireVerifiedWithheldBlock(store, job, card);
    const config = store.project.githubProject;
    if (!config) throw new Error('The stopped card needs its original configured project board');
    const field = await statusField(store, execute), block = resolveLane(field, 'Block');
    const cards = await projectCards(store, execute, field.projectId, [{ kind: 'Issue', number: Number(job.key.slice(3)) }]);
    if (cards.length !== 1) throw new Error('Stopped delivery needs one issue card on its configured board');
    const item = cards[0].id, current = await statusRevision(store, execute, item, field.fieldId);
    guard();
    if (!card.route) {
        if (returning) throw new Error('The original card move has no saved lane');
        const source = field.options.find(option => option.id === current.option);
        if (!source || !['ready', 'in progress', 'in review'].includes(source.name.trim().toLowerCase())) return false;
        card.route = { project: field.projectId, field: field.fieldId, item, source: source.id, block: block.id };
        store.save();
    }
    const route = card.route;
    if (route.project !== field.projectId || route.field !== field.fieldId || route.item !== item || route.block !== block.id || !field.options.some(option => option.id === route.source))
        throw new Error('The stopped card or its saved board options changed');
    const from = returning ? route.block : route.source;
    const receipt = priorMove(store, job, card, false)?.receipt as { revision?: string } | null;
    if (returning && !receipt?.revision) throw new Error('The original Block receipt has no Status revision');
    if (current.option !== from || returning && receipt?.revision !== current.revision) return false;
    if (!returning && allowed()) readBackLegacyLane(store, job, route, current, guard);
    await writeBoard(store, execute, job, card, route, returning, async () => {
        guard();
        await assertIssueOwner(store, execute, job);
        if (returning) await beforeReturn?.();
        const observed = await statusRevision(store, execute, item, route.field);
        await assertCheckoutOwner(store, execute, job, owner);
        guard();
        if (observed.option !== from || observed.revision !== current.revision || !allowed() || config?.number !== store.project.githubProject?.number || config?.owner !== store.project.githubProject?.owner)
            throw new Error('The stopped delivery or its card changed before the board write');
    }, claimReturn, undefined, owner);
    return true;
}
