import type { TicketJob } from '../../../../src/shared';
import { digest } from '../../../store/readback-evidence';
import { pendingQuotaWriter } from '../../attempts/quota/pending-writer';
import { incompleteDeliveryWriters } from '../../harness/delivery-authority';
import type { DependencyStores } from '../../pipeline/dependencies';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { clearPlanningOwner, protectedPlanning } from '../../pipeline/planning-reroute';
import { retirable } from './observe';
import { retirementHold, retirementRecords } from './retirement-hold';

type Decision = 'inspect-closed-job' | 'retire-closed-job';

function confirmable(delivery: GitHubDelivery, key: string, stores: () => DependencyStores, fenced: () => boolean) {
    const { store } = delivery;
    if (fenced() || store.state.paused || store.state.draining || store.project.provider !== 'github' ||
        typeof key !== 'string' || !/^GH-[1-9]\d*$/.test(key) || !Number.isSafeInteger(Number(key.slice(3))))
        throw Error('A running GitHub project and exact ticket are required');
    const jobs = delivery.observableJobs().filter(j => j.key === key && ['blocked', 'interrupted'].includes(j.status));
    const job = jobs[0];
    if (jobs.length !== 1 || !retirable(job) || !['implement', 'review', 'validate'].includes(job.stage) ||
        job.steps.some(s => s.result.prId) || job.repairCycle || job.implementationContinuation ||
        job.parked?.metadata || job.parked?.unconfirmed?.length || job.parked?.readBackQueued || job.parked?.continuationQueued ||
        job.candidateCleanup || pendingQuotaWriter(store, job) || incompleteDeliveryWriters(store, job).length)
        throw Error('One stopped unpublished delivery with settled work is required');
    const hold = retirementHold(delivery, job, stores, 'retain-checkout');
    if (hold) throw Error(hold);
    return job;
}

function snapshot(delivery: GitHubDelivery, job: TicketJob) {
    const { store } = delivery;
    return digest([store.project.id, store.project.repository, job, retirementRecords(store, job)]);
}

// Preview and confirm each make their own canonical read. The confirmation
// binds the observed closure, original work and every related claim and write.
// This path never publishes, resumes, moves a card or schedules cleanup.
export async function decideClosedJob(delivery: GitHubDelivery, key: string, action: Decision, confirmation: unknown,
    stores: () => DependencyStores, fenced: () => boolean) {
    const { store, sessionBridge } = delivery;
    const job = confirmable(delivery, key, stores, fenced);
    const subject = snapshot(delivery, job);
    const planning = protectedPlanning(job);
    const clear = () => clearPlanningOwner(sessionBridge?.forProject(store, key), store.project.id, key);
    if (planning) {
        await sessionBridge?.refresh();
        if (!clear()) throw Error('Planning ownership is not clear');
    }
    const number = Number(key.slice(3));
    const url = 'https://github.com/' + store.project.repository + '/issues/' + number;
    const issue = await delivery.api('issues/' + number);
    if (issue?.number !== number || issue.html_url !== url || issue.pull_request || issue.state !== 'closed' ||
        !['completed', 'not_planned'].includes(issue.state_reason) || typeof issue.closed_at !== 'string' ||
        !Number.isFinite(Date.parse(issue.closed_at)) || !issue.node_id || typeof issue.node_id !== 'string')
        throw Error('Expected the exact closed issue and its closure reason');
    const closure = { issue: url, node: issue.node_id, closedAt: issue.closed_at, reason: issue.state_reason };
    const proof = digest([subject, closure]);
    if (planning) await sessionBridge?.refresh();
    const unchanged = () => {
        if (confirmable(delivery, key, stores, fenced) !== job || snapshot(delivery, job) !== subject || (planning && !clear()))
            throw Error('Work or ownership changed during inspection');
    };
    unchanged();
    if (action === 'inspect-closed-job')
        return { key, stage: job.stage, closure: { node: closure.node, closedAt: closure.closedAt, reason: closure.reason },
            parked: !!job.parked?.published, card: job.stoppedCard?.phase,
            head: job.head, retainCheckout: !!job.worktree, confirmation: proof };
    if (action !== 'retire-closed-job' || confirmation !== proof) throw Error('Inspect the current delivery and closure before confirming');
    store.transaction(() => {
        unchanged();
        const prior = structuredClone(job);
        const observedAt = store.clock.now().toISOString();
        job.status = 'cancelled';
        if (planning && job.stop) job.stop = { ...job.stop, planningHold: true };
        job.updatedAt = observedAt;
        delete job.ownerCompletionWait;
        job.detail = `${key} closed as ${closure.reason.replace('_', ' ')}. Operator retired the stopped delivery. History and local work retained.`;
        job.steps.push({ stage: 'external-delivery-readback', result: {
            outcome: 'passed', summary: job.detail, commit: job.head || '', evidence: [], findings: [],
            receipts: [{ id: 'external-delivery:' + job.id, action: 'external-delivery-readback', target: url,
                verified: true, uncertain: false, detail: JSON.stringify({ prior, closure, confirmation, observedAt }) }],
            previewUrl: '', worktree: job.worktree, branch: job.branch, prId: 0, qaRunDir: '', paidRuns: 0, blocker: '',
        } });
        store.emit('github-delivery-retired', job.detail, 'pm', key);
    });
    return { key, closure, retired: true };
}
