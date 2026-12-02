import { isDeepStrictEqual } from 'node:util';
import type { TicketJob } from '../../../src/shared';
import { reconcileGitHubWrite } from '../../github/identity/write-boundary';
import { savedAuthor } from '../../github/identity/office-authors';
import type { Store } from '../../store/store';
import { cardStatus, type Execute } from '../board/project-graphql';
import { activeEffectId } from '../harness/effect';
import { readParkComment } from './park-comment';

/** Observe only a previously sent return. A verified comment gives no authority for a subsequent lane write. */
export async function readAttemptedReturn(store: Store, execute: Execute, job: TicketJob) {
    for (const reason of ['release', 'sign-in'])
        for (const kind of ['comment', 'lane']) {
            const key = reason + '-' + kind + ':' + job.steps.length;
            const id = activeEffectId(store, 'harness:' + job.id + ':' + key);
            const effect = store.getEffect<Record<string, string>>(id);
            if (!effect?.dispatchedAt || !['uncertain', 'dispatching'].includes(effect.status)) continue;
            if (
                effect.attemptId !== job.id ||
                effect.work.id !== job.id ||
                effect.work.projectId !== store.project.id ||
                effect.work.kind !== 'delivery' ||
                effect.authorization !== 'office-harness' ||
                !isDeepStrictEqual(effect.expectedState, { key })
            )
                throw new Error('The original return Effect has a different owner.');
            const p = effect.payload,
                issue = Number(job.key.slice(3)),
                url = 'https://github.com/' + store.project.repository + '/issues/' + issue;
            await reconcileGitHubWrite<unknown>(store, id, async () => {
                if (kind === 'comment') {
                    const marker = 'Office ' + reason + ' ' + job.id + ':' + job.steps.length;
                    if (
                        effect.operation !== 'github-issue-comment' ||
                        effect.target !== url ||
                        p.marker !== marker ||
                        p.author !== savedAuthor(effect) ||
                        !p.body?.startsWith(marker + ':')
                    )
                        throw new Error('Missing attributable parked return comment.');
                    const receipt = await readParkComment(
                        store,
                        execute,
                        { issue, marker, author: p.author, body: p.body },
                        effect.receipt
                    );
                    return { verified: !!receipt, receipt };
                }
                if (
                    effect.operation !== 'github-project-status' ||
                    !p.project ||
                    !p.item ||
                    !p.field ||
                    !p.option ||
                    !p.lane ||
                    effect.target !== p.project + ':' + p.item
                )
                    throw new Error('Missing exact parked return board target.');
                const verified = (await cardStatus(store, execute, p.item, p.field)) === p.option;
                return { verified, receipt: verified ? { lane: p.lane } : null };
            });
        }
}
