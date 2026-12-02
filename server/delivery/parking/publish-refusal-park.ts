import { isDeepStrictEqual } from 'node:util';
import { statusField, projectCards } from '../board/project-graphql';
import { currentAssignment } from '../../workers/assignment-context';
import { recordParked } from '../../knowledge/record-trigger';
import { moveLane, resolveLane } from '../board/move-lane';
import { assertMayMutate } from '../harness/guards';
import { requireDeliveryAuthority } from '../harness/delivery-authority';
import { openJobOwner } from '../intake/open-job-owner';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { DependencyStores } from '../pipeline/dependencies';
import type { TicketJob } from '../../../src/shared';
import { assertRefusalBinding } from './refusal-binding';
import { parkCommentAuthor, parkCommentBody, settleParkComment } from './park-comment';
import { parkLaneOperation } from './park-writes';

async function refusalCards(delivery: GitHubDelivery, job: TicketJob, pickup: string) {
    const {store, execute} = delivery;
    const field = await statusField(store, execute), options = field.options.filter(option => option.name === pickup);
    const block = resolveLane(field, 'Block').id;
    if (!field.fieldId || !block || options.length !== 1 || !options[0].id || options[0].id === block ||
        new Set(field.options.map(option => option.id)).size !== field.options.length)
        throw new Error('The configured pickup or Block option is ambiguous');
    const cards = await projectCards(store, execute, field.projectId, [{ kind: 'Issue', number: Number(job.key.slice(3)) },
        ...(job.pr ? [{ kind: 'PullRequest' as const, number: job.pr }] : [])]);
    const issues = cards.filter(card => card.kind === 'Issue'), prs = cards.filter(card => card.kind === 'PullRequest');
    if (issues.length !== 1 || prs.length > 1 || cards.some(card => !card.id) || new Set(cards.map(c => c.id)).size !== cards.length)
        throw new Error('The original issue and pull request cards are ambiguous');
    if (!await openJobOwner(store, execute, job, true)) throw new Error('The issue lost its admitted owner');
    return { project: field.projectId, field: field.fieldId, item: issues[0].id, pickup, pickupOption: options[0].id, block,
        prs: prs.map(card => card.id) };
}

/** Bind the original board before the decision comment, and verify its membership at each authorized move. */
export async function publishRefusalPark(delivery: GitHubDelivery, job: TicketJob, stores: () => DependencyStores) {
    const { store, execute } = delivery, parked = job.parked!, index = parked.refusalStep!, step = job.steps[index];
    const pickup = store.state.coordination?.pickup?.status;
    const guard = () => {
        const rule = store.state.coordination?.pickup;
        if (!step?.implementRefusal || job.parked !== parked || parked.published || !rule?.enabled || rule.status !== pickup ||
            currentAssignment()?.claim.id !== step.implementRefusal.claim) throw new Error('The original parking claim or decision changed');
        requireDeliveryAuthority(store, job);
        assertMayMutate(store, delivery.jobs, job, step.implementRefusal.candidate.head);
        assertRefusalBinding(store, job, index, stores());
    };
    guard();
    const original = await refusalCards(delivery, job, pickup!);
    const members = [original.item, ...original.prs];
    store.transaction(() => { guard(); step.implementRefusal!.card = original; store.save(); });
    const verify = async () => {
        guard();
        if (!isDeepStrictEqual(original, await refusalCards(delivery, job, pickup!)))
            throw new Error('The original refusal board or card membership changed');
        guard();
    };
    const issue = Number(job.key.slice(3)), marker = parked.marker!, body = parkCommentBody(parked), author = parkCommentAuthor(store, job);
    await settleParkComment(store, execute, job, { issue, marker, body, author },
        { payload: { marker, issue, body, author }, guard: verify, claim: guard, post: true });
    await verify();
    const lane = await moveLane(store, execute, job, 'Block', guard, job.pr, { ...parkLaneOperation(job), retainIntent: true, claim: guard,
        beforeCardWrite: async item => {
            if (!members.includes(item)) throw new Error('The original refusal card changed');
            await verify();
        } });
    await verify();
    store.transaction(() => {
        guard();
        if (!members.every(item => job.boardUpdates?.some(update => update.item === item && update.field === original.field &&
            update.project === original.project && update.option === original.block && update.status === 'verified' &&
            update.target === lane && update.stage === 'implement' && update.head === job.head)))
            throw new Error('The original cards did not confirm Block');
        parked.published = true;
        job.status = 'blocked';
        job.detail = 'Decision needed: ' + parked.reason;
        recordParked(store, job, parked.reason);
        store.emit('delivery-parked', job.key + ': ' + parked.reason, 'pm', job.key);
    });
}
