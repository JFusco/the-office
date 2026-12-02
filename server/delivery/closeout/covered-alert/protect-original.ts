import type { TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { originalWriter } from './original-writer';

const recognized = new WeakMap<TicketJob, string>();

/** Recognition can preserve a stopped candidate. It never authorizes closeout. */
export function protectedAlertOriginal(store: Store, job: TicketJob): boolean {
    if (job.stage !== 'implement' || !['blocked', 'interrupted'].includes(job.status) || !job.stop || job.pr || job.existingPR)
        return false;
    const records = store.state.coordination?.alertIssues?.filter(
        (r) => r.issue > 0 && 'GH-' + r.issue === job.key && r.id === 'dependabot-alert-' + r.alert && r.status !== 'resolved'
    );
    if (records?.length !== 1) return false;
    const [record] = records;
    const workers = store.state.workLog?.filter((w) => w.requestId === job.id && w.stage === 'github-implement');
    if (workers?.length !== 1) return false;
    const worker = workers[0],
        key = JSON.stringify([
            store.project.id,
            record.id,
            job.id,
            job.stop.at,
            worker.id,
            worker.sessionId,
            job.candidateBase,
            job.branch,
            job.worktree
        ]);
    const covered = record.covered;
    if (
        (covered?.job === job.id &&
            covered.project === store.project.id &&
            covered.repository === store.project.repository &&
            covered.issue === record.issue &&
            covered.alert === record.alert &&
            covered.stop === job.stop.at &&
            covered.worker === worker.id &&
            covered.session === worker.sessionId) ||
        recognized.get(job) === key
    )
        return true;
    try {
        const proof = originalWriter(store, job);
        if (
            !store.state.coordination?.jobs?.some(
                (owner) =>
                    owner !== job &&
                    owner.pr === proof.pr &&
                    owner.prUrl === 'https://github.com/' + store.project.repository + '/pull/' + proof.pr
            )
        )
            return false;
        recognized.set(job, key);
        return true;
    } catch {
        return false;
    }
}
