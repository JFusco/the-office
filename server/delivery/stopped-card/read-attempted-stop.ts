import { isDeepStrictEqual } from 'node:util';
import { savedAuthor } from '../../github/identity/office-authors';
import { reconcileGitHubWrite } from '../../github/identity/write-boundary';
import { verifyStoppedCardBlockReceipt, verifyStoppedCardReceipts } from '../recovery/owner-completion/settled-writes';
import type { TicketJob } from '../../../src/shared';
import type { Store } from '../../store/store';
import type { Execute } from '../board/project-graphql';
import { activeEffectId } from '../harness/effect';
import { priorMove, writeBoard } from './board-write';
import { readStopComment } from './comment';
import { stoppedAt } from './eligible';

/** The original card claim can outlive its stop. Only read the saved attempts. */
export async function readAttemptedStop(store: Store, execute: Execute, job: TicketJob, guardAttempt?: () => void) {
    const card = job.stoppedCard;
    if (!card || card.repository !== store.project.repository) return;
    const stop = job.stop;
    const snapshot = structuredClone(card), savedStop = structuredClone(stop);
    const assertEpisode = () => {
        const stopChanged = !guardAttempt && (job.stop !== stop || !isDeepStrictEqual(job.stop, savedStop) ||
            card.stop !== stoppedAt(job) || card.stage !== job.stage);
        if (stopChanged || job.stoppedCard !== card || !isDeepStrictEqual(card, snapshot) ||
            card.repository !== store.project.repository || !store.state.coordination?.jobs?.includes(job))
            throw new Error('Original stopped-card episode changed during readback.');
        guardAttempt?.();
    };
    const refuse = () => {
        throw new Error('The covered original admits no fresh stopped-card writes.');
    };
    for (const returning of [false, true]) {
        const move = priorMove(store, job, card, returning);
        if (!move?.dispatchedAt || !['uncertain', 'dispatching'].includes(move.status)) continue;
        assertEpisode();
        if (!card.route) throw new Error('Missing original stopped-card route.');
        await writeBoard(store, execute, job, card, card.route, returning, refuse, undefined, assertEpisode);
        assertEpisode();
    }
    const key = 'stopped-card:' + card.id + ':comment';
    const id = activeEffectId(store, 'harness:' + job.id + ':' + key);
    const note = store.getEffect<{ body: string }>(id);
    if (!note?.dispatchedAt) return;
    const attempted = ['uncertain', 'dispatching'].includes(note.status);
    if (!attempted && !(card.phase === 'moved' && note.status === 'verified')) return;
    assertEpisode();
    const target = 'https://github.com/' + card.repository + '/issues/' + job.key.slice(3);
    const body = note.payload?.body;
    if (
        note.operation !== 'github-issue-comment' ||
        note.work.id !== job.id ||
        note.work.kind !== 'delivery' ||
        note.work.projectId !== store.project.id ||
        note.attemptId !== job.id ||
        note.authorization !== 'office-harness' ||
        !isDeepStrictEqual(note.expectedState, { key }) ||
        note.target !== target || typeof body !== 'string' || !body
    )
        throw new Error('Stopped comment belongs to a different original.');
    const read = async () => {
        const receipt = await readStopComment(store, execute, target, body, savedAuthor(note), note.receipt);
        assertEpisode();
        if (receipt) verifyStoppedCardBlockReceipt(store, job, card);
        return { verified: !!receipt, receipt };
    };
    const verified = attempted ? await reconcileGitHubWrite(store, id, read) : (await read()).verified;
    assertEpisode();
    if (!verified || card.phase !== 'moved') return;
    verifyStoppedCardReceipts(store, job, target, card);
    store.transaction(() => {
        card.phase = 'commented';
    });
    return true;
}
