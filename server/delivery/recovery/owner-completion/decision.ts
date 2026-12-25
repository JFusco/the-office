import { alternatePublication, closedPublication } from './alternate-publication';
import { supersededWriter } from './superseded-writer';
import { historicalValidation } from './historical-validation';
import { closingMerge } from './closing-merge';
import type { TicketJob } from '../../../../src/shared';
import { digest } from '../../../store/readback-evidence';
import { decisionReasons } from './explain-retirement';
import type { DependencyStores } from '../../pipeline/dependencies';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { clearPlanningOwner, protectedPlanning } from '../../pipeline/planning-reroute';
import { retirable } from './observe';
import { retirementHold, retirementReasons, retirementRecords } from './retirement-hold';

type Decision = 'inspect-closed-job' | 'retire-closed-job';

function confirmable(delivery: GitHubDelivery, key: string, stores: () => DependencyStores, fenced: () => boolean, resolution?: unknown) {
    const { store } = delivery;
    if (fenced() || store.state.paused || store.state.draining || store.project.provider !== 'github' ||
        typeof key !== 'string' || !/^GH-[1-9]\d*$/.test(key) || !Number.isSafeInteger(Number(key.slice(3))))
        throw Error('A running GitHub project and exact ticket are required');
    const jobs = delivery.observableJobs().filter(j => j.key === key && ['blocked', 'interrupted'].includes(j.status));
    const job = jobs[0];
    const writer = resolution === 'superseded-writer' && jobs.length === 1 ? supersededWriter(store, job) : undefined;
    const publication = resolution === 'alternate-publication' && jobs.length === 1 ? alternatePublication(delivery, job) : undefined;
    if (!writer && !publication && resolution !== undefined && (resolution !== 'historical-validation' || jobs.length !== 1 || !historicalValidation(job)))
        throw Error('Expected a parked historical validation repair');
    const waived = writer ? 'incomplete-writer' : resolution === 'historical-validation' ? 'repair-cycle' : undefined;
    if (jobs.length !== 1 || (!publication && !retirable(job)) || [...decisionReasons(store, job)].some(reason =>
        publication ? !['unsupported-stage', 'result-names-pr'].includes(reason) : reason !== waived))
        throw Error('One stopped unpublished delivery with settled work is required');
    // Only the exact unclaimed request checked above can remain queued until the atomic decision.
    const hold = writer || publication ? [...retirementReasons(delivery, job, stores, 'retain-checkout')]
        .find(r => !writer || r.code !== 'stopped-card-request')?.message : retirementHold(delivery, job, stores, 'retain-checkout');
    if (hold) throw Error(hold);
    // Alternate delivery binds the complete publication ledger instead of the unpublished-only check.
    const subject = digest([store.project.id, store.project.repository, job, publication ?? retirementRecords(store, job), ...(writer ? [writer.proof] : [])]);
    return { job, subject, writer, publication };
}

// Preview and confirm each make their own canonical read. The confirmation
// binds the observed closure, original work and every related claim and write.
// This path never publishes, resumes, moves a card or schedules cleanup.
export async function decideClosedJob(delivery: GitHubDelivery, key: string, action: Decision, confirmation: unknown,
    stores: () => DependencyStores, fenced: () => boolean, resolution?: unknown) {
    const { store, sessionBridge } = delivery;
    const { job, subject, writer, publication } = confirmable(delivery, key, stores, fenced, resolution);
    const planning = protectedPlanning(job), requireClear = planning || resolution !== undefined;
    const clear = () => clearPlanningOwner(sessionBridge?.forProject(store, key), store.project.id, key);
    if (requireClear) {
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
    const closing = resolution === undefined ? undefined : await closingMerge(delivery, number, closure,
        publication?.dispatchedAt ?? writer?.request.requestedAt ?? job.parked!.at,
        writer ? { branch: job.branch, head: writer.proof.candidate } : job);
    const evidence = closing && { resolution, closing, ...(writer ? { writer: writer.proof } : {}),
        ...(publication ? { publication: await closedPublication(delivery, publication, closing) } : {}) };
    const proof = digest(evidence ? [subject, closure, evidence] : [subject, closure]);
    if (requireClear) await sessionBridge?.refresh();
    const unchanged = () => {
        const current = confirmable(delivery, key, stores, fenced, resolution);
        if (current.job !== job || current.writer?.request !== writer?.request || current.subject !== subject || (requireClear && !clear()))
            throw Error('Work or ownership changed during inspection');
    };
    unchanged();
    if (action === 'inspect-closed-job')
        return { key, evidence, stage: job.stage, closure: { node: closure.node, closedAt: closure.closedAt, reason: closure.reason },
            parked: !!job.parked?.published, card: job.stoppedCard?.phase,
            head: job.head, retainCheckout: !!job.worktree, confirmation: proof };
    if (action !== 'retire-closed-job' || confirmation !== proof) throw Error('Inspect the current delivery and closure before confirming');
    store.transaction(() => {
        unchanged();
        const prior = structuredClone(job);
        const observedAt = store.clock.now().toISOString();
        const withdrawn = writer && structuredClone(writer.request);
        if (writer) {
            writer.request.status = 'completed';
            writer.request.detail = 'Withdrawn on confirmed external closure. No card write was sent.';
        }
        job.status = 'cancelled';
        if (planning && job.stop) job.stop = { ...job.stop, planningHold: true };
        job.updatedAt = observedAt;
        delete job.ownerCompletionWait;
        job.detail = `${key} closed as ${closure.reason.replace('_', ' ')}. Operator retired the stopped delivery. History and local work retained.`;
        job.steps.push({ stage: 'external-delivery-readback', result: {
            outcome: 'passed', summary: job.detail, commit: job.head || '', evidence: [], findings: [],
            receipts: [{ id: 'external-delivery:' + job.id, action: 'external-delivery-readback', target: url,
                verified: true, uncertain: false, detail: JSON.stringify({ prior, closure, confirmation, observedAt, evidence, withdrawn }) }],
            previewUrl: '', worktree: job.worktree, branch: job.branch, prId: 0, qaRunDir: '', paidRuns: 0, blocker: '',
        } });
        store.emit('github-delivery-retired', job.detail, 'pm', key);
    });
    return { key, closure, retired: true };
}
