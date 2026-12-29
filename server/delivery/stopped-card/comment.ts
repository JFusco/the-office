import { linkRepairPending } from '../repairs/bot-redo/link-wait';
import { assertCheckoutOwner, assertCheckoutSession, type CurrentOwner } from '../candidate/checkout-ownership';
import { isDeepStrictEqual } from 'node:util';
import { assertIssueOwner } from './issue-owner';
import { commentMarkdown } from '../../comments/readable-comment';
import { expectedAuthor } from '../../github/identity/office-authors';
import { activeEffectId, harnessEffect } from '../harness/effect';
import { protectedPlanning } from '../pipeline/planning-reroute';
import type { Execute } from '../board/project-graphql';
import type { Store } from '../../store/store';
import type { TicketJob } from '../../../src/shared';
import type { StoppedCard } from '../../../src/contracts/stopped-card';

export async function commentOnStop(store: Store, execute: Execute, job: TicketJob, card: StoppedCard, guard: () => void, owner?: CurrentOwner) {
    const key = `stopped-card:${card.id}:comment`, id = activeEffectId(store, `harness:${job.id}:${key}`);
    if (!store.getEffect(id)?.dispatchedAt) {
        if (protectedPlanning(job)) return false;
        if (card.commentWithheld) return true;
    }
    const resolvedLink = () => !store.getEffect(id)?.dispatchedAt && store.state.coordination?.adoptions?.some(record =>
        record.pr === job.pr && job.key === `GH-${record.issue}` && record.redos?.some(redo => redo.settled?.linkStopCard === card.id));
    // Finish the comment phase so the card can use its normal guarded return.
    if (resolvedLink()) return true;
    const assertCurrent = () => {
        guard();
        if (linkRepairPending(store.state, job, store.clock.now())) throw Error('The native link is being repaired.');
        if (protectedPlanning(job) || card.commentWithheld) throw new Error('The original stop cannot post a stopped-card comment.');
        assertCheckoutSession(store, job, owner);
    };
    const issue = Number(job.key.slice(3)), path = `repos/${card.repository}/issues/${issue}/comments`;
    const target = `https://github.com/${card.repository}/issues/${issue}`;
    const body = commentMarkdown({ headline: 'Delivery stopped', paragraphs: [`The Office moved this issue to Blocked during ${card.stage}.`, card.reason],
        needed: 'Joe can review the stop in the Office and choose the recovery shown for this ticket.', reference: `Office stop ${card.id}` });
    const read = () => readStopComment(store, execute, target, body, expectedAuthor(store, id, 'github-issue-comment'));
    const refusal = 'The native link was restored before a stop comment was sent.';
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
