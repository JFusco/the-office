import { checkEpisodeOwner } from '../published-target/ownership';
import { PublishedTargetMoved, descendantTarget } from '../published-target/refs';
import { isDeepStrictEqual } from 'node:util';
import { resolve } from 'node:path';
import { assertExistingPublication } from '../../publication/existing-publication';
import { pullRequestObservation, remoteRefs } from '../../publication/marker-publication';
import { readPublication } from '../../publication/read-command';
import { candidatePushes } from './admission';
import { recordedRecoveryPush } from './receipt';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';
import type { Execute } from '../../publication/original-git';

export function verifiedDraftPush(store: Store, job: TicketJob) {
    const effect = recordedRecoveryPush(store, job);
    const attempts = candidatePushes(store, job, job.head);
    if (!effect || effect.status !== 'verified' || attempts.length !== 1 || attempts[0].id !== effect.id ||
        !isDeepStrictEqual(effect.receipt, { head: job.head }))
        throw new Error('The original verified candidate push is required');
    return effect;
}

/** Once our push is verified, GitHub can advance its cached PR base to the exact authorized target. */
export async function checkPublishedRefs(store: Store, job: TicketJob, execute: Execute,
    options: { pr?: any; requireRefreshedBase?: boolean } = {}) {
    const binding = job.unsentDraftRecovery!;
    const { input } = binding;
    verifiedDraftPush(store, job);
    const root = resolve(store.dataRoot, 'ticket-work', job.id);
    const pr = options.pr ?? await readPublication(store, execute, job, root, 'pull-request');
    await assertExistingPublication(store, execute, job, root, input.pr, job.branch, pr);
    const observation = pullRequestObservation(store, pr, job);
    const live = await remoteRefs(execute, job, store.project.target);
    const snapshot = observation?.tips.target;
    if (job.publishedTargets?.length) {
        await checkEpisodeOwner(store,job,execute);
        if (observation?.tips.published === input.head && live.candidate === input.head && live.target !== input.target) {
            await descendantTarget(store,input.target,live.target,execute);
            throw new PublishedTargetMoved('The authorized target advanced again');
        }
    }
    const acceptedBase = snapshot === input.target || !options.requireRefreshedBase && snapshot === input.snapshot;
    if (!acceptedBase || pr.number !== input.pr || observation?.tips.published !== input.head ||
        live.candidate !== input.head || live.target !== input.target)
        throw new Error('The authorized PR or target changed during publication');
    verifiedDraftPush(store, job);
}
