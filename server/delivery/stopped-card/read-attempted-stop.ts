import type { TicketJob } from '../../../src/shared';
import type { Store } from '../../store/store';
import type { Execute } from '../board/project-graphql';
import { activeEffectId } from '../harness/effect';
import { priorMove, writeBoard } from './board-write';
import { commentOnStop } from './comment';

/** A protected original keeps its card. Only a saved attempted write may acquire its readback. */
export async function readAttemptedStop(store: Store, execute: Execute, job: TicketJob) {
    const card = job.stoppedCard;
    if (!card || card.repository !== store.project.repository) return;
    const refuse = () => {
        throw new Error('The covered original admits no fresh stopped-card writes.');
    };
    for (const returning of [false, true]) {
        const move = priorMove(store, job, card, returning);
        if (!move?.dispatchedAt || !['uncertain', 'dispatching'].includes(move.status)) continue;
        if (!card.route) throw new Error('Missing original stopped-card route.');
        await writeBoard(store, execute, job, card, card.route, returning, refuse);
    }
    const id = activeEffectId(store, 'harness:' + job.id + ':stopped-card:' + card.id + ':comment');
    const note = store.getEffect(id);
    if (note?.dispatchedAt && ['uncertain', 'dispatching'].includes(note.status)) {
        if (
            note.operation !== 'github-issue-comment' ||
            note.work.id !== job.id ||
            note.work.kind !== 'delivery' ||
            note.work.projectId !== store.project.id ||
            note.attemptId !== job.id ||
            note.target !== 'https://github.com/' + card.repository + '/issues/' + job.key.slice(3)
        )
            throw new Error('Stopped comment belongs to a different original.');
        await commentOnStop(store, execute, job, card, refuse);
    }
}
