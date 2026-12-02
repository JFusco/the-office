import type { TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { originalWriterPull } from './original-writer';
import { pendingCoveredBinding } from './pending-binding';

const recognized = new WeakMap<TicketJob, string>();

/** Recognition can preserve a stopped candidate. It never authorizes closeout. */
export function protectedAlertOriginal(store: Store, job: TicketJob): boolean {
    if (pendingCoveredBinding(store, job)) return true;
    if (job.stage !== 'implement' || !['blocked', 'interrupted'].includes(job.status) || job.pr || job.existingPR)
        return false;
    const records = store.state.coordination?.alertIssues?.filter(
        (r) => r.issue > 0 && 'GH-' + r.issue === job.key && r.id === 'dependabot-alert-' + r.alert && r.status !== 'resolved'
    );
    if (records?.length !== 1) return false;
    const [record] = records;
    const stopped = job.stop?.at || (job.parked?.published && job.parked.at);
    if (!stopped) return false;
    const workers = store.state.workLog?.filter((w) => w.requestId === job.id && w.stage === 'github-implement');
    if (workers?.length !== 1) return false;
    const worker = workers[0],
        key = JSON.stringify([
            store.project.id,
            record.id,
            job.id,
            stopped,
            worker.id,
            worker.sessionId,
            job.candidateBase,
            job.branch,
            job.worktree
        ]);
    if (recognized.get(job) === key) return true;
    try {
        const pr = originalWriterPull(store, job, worker);
        if (
            !store.state.coordination?.jobs?.some(
                (owner) =>
                    owner !== job &&
                    owner.pr === pr &&
                    owner.prUrl === 'https://github.com/' + store.project.repository + '/pull/' + pr
            )
        )
            return false;
        recognized.set(job, key);
        return true;
    } catch {
        return false;
    }
}
