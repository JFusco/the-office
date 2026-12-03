import { returnSelection } from './return-selection';
import { holdReason } from '../../office/project-holds';
import type { Execute } from '../board/project-graphql';
import { returnCardToPickup } from './return-to-pickup';
import { highestStableAtLeast } from './release-version';
import type { Store } from '../../store/store';
import type { TicketJob } from '../../../src/shared';

export const RELEASE_CHECK_MS = 6 * 60 * 60 * 1000, MAX_RELEASE_UNPARKS = 2;

const checking = new WeakSet<TicketJob>();
const due = (job: TicketJob, now: Date) => job.status === 'blocked' && !!job.parked?.published && job.parked.refusalStep === undefined && !!job.parked.release && (job.releaseUnparks || 0) < MAX_RELEASE_UNPARKS
    && (!job.parked.releaseCheckedAt || now.getTime() - Date.parse(job.parked.releaseCheckedAt) >= RELEASE_CHECK_MS);

/**
 * A job the harness parked on an npm release goes back to the pickup lane once a stable version at or above its
 * minimum is published; resumeParked then resumes it on a later poll. A condition already met at its first check
 * is not a future release, so it is dropped and the card stays in Block for Joe; each job unparks at most
 * MAX_RELEASE_UNPARKS times. Holds, human decisions and cards a person moved out of Block are never touched.
 * Failures are recorded and never stop the poll.
 */
export async function unparkReleasedWaits(store: Store, execute: Execute, jobs: TicketJob[], pickup: { enabled: boolean; status: string }, now: Date): Promise<string[]> {
    const moved: string[] = [];
    if (!pickup.enabled || !store.project.githubProject || store.state.paused || store.state.draining) return moved;
    for (const job of jobs.filter(candidate => due(candidate, now) && !holdReason(store.project, candidate.key))) {
        const parked = job.parked!, release = parked.release!, firstCheck = !parked.releaseBaselineAt;
        const selection = returnSelection(store,job);
        if (!selection.current() || checking.has(job)) continue;
        checking.add(job);
        try {
            const raw = JSON.parse(await execute('npm', ['view', release.package, 'versions', '--json'], { cwd: store.project.repo, timeout: 60000, readOnly: true }));
            const found = highestStableAtLeast((Array.isArray(raw) ? raw : [raw]).map(String), release.minimum);
            if (!selection.current()) continue;
            const lane = found && !firstCheck ? await returnCardToPickup(store, execute, job, pickup.status, {
                slug: 'release', label: 'Release unpark',
                body: name => `${release.package}@${found} is published on npm, which meets this ticket's wait for a stable release at or above ${release.minimum}. The Office is moving the card back to ${name} to resume from ${parked.stage}.`
            }) : null;
            if (!selection.current()) continue;
            parked.releaseCheckedAt = now.toISOString();
            if (firstCheck) parked.releaseBaselineAt = now.toISOString();
            if (found && firstCheck) {
                delete parked.release;
                store.emit('release-wait-already-met', `${job.key}: ${release.package}@${found} was already published when the ticket parked; the card stays in Block for Joe.`, 'pm', job.key);
            } else if (found) {
                parked.releaseFound = found;
                if (lane !== null) {
                    job.releaseUnparks = (job.releaseUnparks || 0) + 1;
                    delete parked.release;
                    store.emit('delivery-release-unparked', `${job.key}: ${release.package}@${found} is published; card moved back to ${lane}.`, 'pm', job.key);
                    moved.push(job.key);
                }
            }
            store.save();
        } catch (error) {
            if (!selection.current()) continue;
            parked.releaseCheckedAt = now.toISOString();
            store.emit('release-wait-unavailable', `${job.key}: release check for ${release.package} failed: ${String(error)}`, 'pm', job.key);
            store.save();
        } finally {
            checking.delete(job);
        }
    }
    return moved;
}
