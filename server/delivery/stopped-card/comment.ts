import { linkRepairPending } from '../repairs/bot-redo/link-wait';
import { assertCheckoutOwner, assertCheckoutSession, type CurrentOwner } from '../candidate/checkout-ownership';
import { restoredLinkCard } from './eligible';
import { isDeepStrictEqual } from 'node:util';
import { assertIssueOwner } from './issue-owner';
import { commentMarkdown } from '../../comments/readable-comment';
import { expectedAuthor } from '../../github/identity/office-authors';
import { activeEffectId, harnessEffect } from '../harness/effect';
import { protectedPlanning } from '../pipeline/planning-reroute';
import { requireVerifiedWithheldBlock } from '../recovery/owner-completion/settled-writes';
import type { Execute } from '../board/project-graphql';
import type { Store } from '../../store/store';
import type { EffectIntent, TicketJob } from '../../../src/shared';
import type { StoppedCard } from '../../../src/contracts/stopped-card';

const refusal = 'The native link was restored before a stop comment was sent.';

function stopCommentIdentity(store: Store, job: TicketJob, card: StoppedCard) {
    const key = `stopped-card:${card.id}:comment`;
    const issuePath = `${card.repository}/issues/${Number(job.key.slice(3))}`;
    return { key, id: activeEffectId(store, `harness:${job.id}:${key}`), issuePath, target: `https://github.com/${issuePath}` };
}

export function dispatchedStopCommentTarget(store: Store, job: TicketJob, card: StoppedCard) {
    const { id, target } = stopCommentIdentity(store, job, card);
    return store.getEffect(id)?.dispatchedAt ? target : undefined;
}

/** Retire only the exact unsent comment for the saved card. */
export function retirePreparedStopComment(store: Store, job: TicketJob, card: StoppedCard, reason = refusal) {
    if (job.stoppedCard !== card || card.repository !== store.project.repository) return;
    const { key, id, target } = stopCommentIdentity(store, job, card);
    const matches = (note: EffectIntent) => note.id === id && !note.dispatchedAt &&
        note.operation === 'github-issue-comment' && note.target === target && note.authorization === 'office-harness' &&
        note.work.projectId === store.project.id && note.work.kind === 'delivery' && note.work.id === job.id &&
        note.attemptId === job.id && isDeepStrictEqual(note.expectedState, { key });
    const note = store.getEffect(id);
    if (note?.status !== 'prepared' || !matches(note)) return;
    store.updateEffect(id, 'prepared', current => {
        if (!matches(current)) return;
        current.status = 'rejected';
        current.error = reason;
    });
}

export async function commentOnStop(store: Store, execute: Execute, job: TicketJob, card: StoppedCard, guard: () => void, owner?: CurrentOwner) {
    const { key, id, issuePath, target } = stopCommentIdentity(store, job, card);
    const dispatched = store.getEffect(id)?.dispatchedAt;
    if (protectedPlanning(job) && !dispatched) return false;
    const withheld = card.commentWithheld && !dispatched;
    if (withheld) requireVerifiedWithheldBlock(store, job, card);
    const resolvedLink = () => {
        const note = store.getEffect(id);
        return (!note || note.status === 'prepared' && !note.dispatchedAt) && restoredLinkCard(store, job, card);
    };
    // Finish the comment phase so the card can use its normal guarded return.
    if (resolvedLink()) {
        retirePreparedStopComment(store, job, card);
        return true;
    }
    if (withheld) return true;
    const assertCurrent = () => {
        guard();
        if (linkRepairPending(store.state, job, store.clock.now())) throw Error('The native link is being repaired.');
        if (protectedPlanning(job) || card.commentWithheld) throw new Error('The original stop cannot post a stopped-card comment.');
        assertCheckoutSession(store, job, owner);
    };
    const path = `repos/${issuePath}/comments`;
    const body = commentMarkdown({ headline: 'Delivery stopped', paragraphs: [`The Office moved this issue to Blocked during ${card.stage}.`, card.reason],
        needed: 'Joe can review the stop in the Office and choose the recovery shown for this ticket.', reference: `Office stop ${card.id}` });
    const read = () => readStopComment(store, execute, target, body, expectedAuthor(store, id, 'github-issue-comment'));
    await harnessEffect(store, job, { key, operation: 'github-issue-comment', target, payload: { body }, assertCurrent,
        claim: () => resolvedLink() ? refusal : undefined,
        guard: async () => {
            guard();
            await assertIssueOwner(store, execute, job);
            await assertCheckoutOwner(store, execute, job, owner);
            guard();
            if (resolvedLink()) throw new Error(refusal);
        }, readBack: read,
        dispatch: async () => {
            await execute('gh', ['api', path, '--method', 'POST', '-f', `body=${body}`], { cwd: store.project.repo });
            return read();
        } });
    return true;
}

export async function readStopComment(store: Store, execute: Execute, target: string, body: string, author: string, receipt?: unknown) {
    const path = target.slice('https://github.com/'.length);
    const pages = JSON.parse(await execute('gh', ['api', 'repos/' + path + '/comments?per_page=100', '--paginate', '--slurp'],
        { cwd: store.project.repo, readOnly: true }));
    if (!Array.isArray(pages) || !pages.length || pages.some(page => !Array.isArray(page)))
        throw new Error('Incomplete issue comment read');
    const matches = pages.flat().filter(c => c.user?.login === author && c.body === body);
    if (!matches.length) return null;
    const [comment] = matches;
    const read = { id: comment.id, url: comment.html_url };
    if (matches.length !== 1 || !Number.isSafeInteger(read.id) || read.id <= 0 ||
        read.url !== target + '#issuecomment-' + read.id || (receipt != null && !isDeepStrictEqual(receipt, read)))
        throw new Error('Stopped delivery comment needs reconciliation');
    return read;
}
