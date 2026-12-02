import { isDeepStrictEqual } from 'node:util';
import type { EffectIntent, TicketJob } from '../../../src/shared';
import { reconcileGitHubWrite } from '../../github/identity/write-boundary';
import { savedAuthor } from '../../github/identity/office-authors';
import type { Store } from '../../store/store';
import { cardStatus, type Execute } from '../board/project-graphql';
import { activeEffectId } from '../harness/effect';
import { readParkComment } from './park-comment';

export const attemptedReturn = (effect?: EffectIntent): effect is EffectIntent & { status: 'uncertain' | 'dispatching' } =>
    !!effect?.dispatchedAt && ['uncertain', 'dispatching'].includes(effect.status);

function assertReturnEffect(store: Store, job: TicketJob, effect: EffectIntent, key: string, operation: string) {
    if (
        effect.attemptId !== job.id ||
        effect.work.id !== job.id ||
        effect.work.projectId !== store.project.id ||
        effect.work.kind !== 'delivery' ||
        effect.authorization !== 'office-harness' ||
        effect.operation !== operation ||
        !isDeepStrictEqual(effect.expectedState, { key })
    )
        throw new Error('The original return Effect has a different owner or operation.');
}

export async function reconcileReturnComment(store: Store, execute: Execute, job: TicketJob, reason: string, effect: EffectIntent) {
    const key = reason + '-comment:' + job.steps.length;
    assertReturnEffect(store, job, effect, key, 'github-issue-comment');
    const issue = Number(job.key.slice(3));
    const marker = 'Office ' + reason + ' ' + job.id + ':' + job.steps.length;
    const p = effect.payload as Record<string, unknown> | null;
    const author = savedAuthor(effect);
    if (effect.target !== 'https://github.com/' + store.project.repository + '/issues/' + issue ||
        p?.marker !== marker || p.author !== author || typeof p.body !== 'string' || !p.body.startsWith(marker + ':'))
        throw new Error('Missing attributable parked return comment.');
    const body = p.body;
    const read = () => readParkComment(store, execute, { issue, marker, author, body }, effect.receipt);
    if (effect.status === 'verified') return !!await read();
    return reconcileGitHubWrite(store, effect.id, async () => {
        const receipt = await read();
        return { verified: !!receipt, receipt };
    });
}

export function returnLaneTarget(store: Store, job: TicketJob, key: string, effect: EffectIntent) {
    assertReturnEffect(store, job, effect, key, 'github-project-status');
    const p = effect.payload as Record<string, unknown> | null;
    if (typeof p?.option === 'string' && p.option) {
        const { project, item, field, option, lane } = p;
        if (typeof project === 'string' && project && typeof item === 'string' && item &&
            typeof field === 'string' && field && typeof lane === 'string' && lane && effect.target === project + ':' + item)
            return { project, item, field, option, lane };

        if (Object.keys(p).length === 1) {
            const updates = job.boardUpdates?.filter((update) =>
                update.project && update.item && update.field && effect.target === update.project + ':' + update.item) ?? [];
            const [first] = updates;
            if (first && updates.every((update) =>
                update.project === first.project && update.item === first.item && update.field === first.field))
                return { project: first.project, item: first.item, field: first.field, option };
        }
    }
    throw new Error('Missing exact parked return board target or original Status field evidence.');
}

export async function reconcileReturnLane(store: Store, execute: Execute, job: TicketJob, key: string, effect: EffectIntent) {
    const target = returnLaneTarget(store, job, key, effect);
    const verified = await reconcileGitHubWrite(store, effect.id, async () => {
        const { item, field, option, lane } = target;
        const matches = (await cardStatus(store, execute, item, field)) === option;
        return { verified: matches, receipt: matches ? (lane ? { lane } : { item, option }) : null };
    });
    return verified ? target : undefined;
}

/** Observe only a previously sent return. A verified comment gives no authority for a subsequent lane write. */
export async function readAttemptedReturn(store: Store, execute: Execute, job: TicketJob) {
    for (const reason of ['release', 'sign-in']) {
        const attempt = job.steps.length;
        const comment = store.getEffect(activeEffectId(store, 'harness:' + job.id + ':' + reason + '-comment:' + attempt));
        if (attemptedReturn(comment)) await reconcileReturnComment(store, execute, job, reason, comment);
        const key = reason + '-lane:' + attempt;
        const lane = store.getEffect(activeEffectId(store, 'harness:' + job.id + ':' + key));
        if (attemptedReturn(lane)) await reconcileReturnLane(store, execute, job, key, lane);
    }
}
