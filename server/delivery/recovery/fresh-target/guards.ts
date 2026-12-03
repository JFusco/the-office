import { resolve } from 'node:path';
import { original } from '../attributed-writer/original';
import type { TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import type { SessionBridge } from '../../../workers/session-bridge';
import { currentAssignment } from '../../../workers/assignment-context';
import { repairFreeze } from '../../../incidents/repair/repair-freeze';
import { freezeReads } from '../../../incidents/repair/freeze-reads';
import { assessDeliveryEligibility } from '../../harness/delivery-authority';
import { retainedEffects } from '../retained-candidate/effects';
import { digest } from '../../../store/readback-evidence';
import { retainedBytes, retainedWriter } from '../superseded-base/retained-writer';
import { historicalChecks } from '../superseded-base/historical-checks';
import { refreshRequirements } from '../stale-draft/stage';
import { harnessChecks } from '../../harness/validate-stage';

export type FreshSessionBridge = Pick<SessionBridge, 'refresh' | 'forProject'>;

export function clearSessions(store: Store, job: TicketJob, bridge?: FreshSessionBridge) {
    const view = bridge?.forProject(store, job.key, job.id);
    if (!view?.complete || !view.fresh || view.project !== store.project.id || view.key !== job.key || view.ownership.status !== 'clear')
        throw new Error('Current complete session inventory must confirm clear ownership');
}

export function localAuthority(store: Store, job: TicketJob, allowedEffect?: string) {
    const c = store.state.coordination, claim = currentAssignment()?.claim;
    const overlap = c?.jobs?.some(other => other !== job && !['completed', 'cancelled'].includes(other.status) &&
        (other.key === job.key || other.pr === job.pr || other.branch === job.branch || other.worktree === job.worktree));
    const requests = c?.requests?.filter(r => r.key === job.key) || [];
    const now = store.clock.now();
    const eligibility = assessDeliveryEligibility(store, job);
    if (!eligibility.eligible) throw new Error(eligibility.blockers.join('. '));
    if (job.parked || job.prMetadataRepair || job.stoppedBaseUpdate || job.unsentDraftRecovery || job.staleDraftRefresh ||
        job.publishedTargets?.length || job.repairCycle || job.mergeAttempt || job.mergeIntentId || job.mergeApprovalRequired ||
        job.dependsOnPR || job.prerequisites?.length)
        throw new Error('The original delivery has another recovery, prerequisite or merge owner');
    if (!c?.enabled || c.jobs?.find(j => j.id === job.id) !== job || overlap || store.state.paused || store.state.draining ||
        requests.some(r => ['queued', 'working'].includes(r.status) && r.id !== claim?.work.id) ||
        store.activeClaims().some(v => v.id !== claim?.id && (v.work.id === job.id || requests.some(r => r.id === v.work.id))) ||
        store.state.workLog?.some(w => w.requestId === job.id && ['running', 'stopping'].includes(w.status)) ||
        repairFreeze(store.state, { kind: 'delivery', id: job.id }, now, freezeReads(store, now)) ||
        retainedEffects(store, job, job.head).some(e => e.id !== allowedEffect && ['prepared', 'dispatching', 'uncertain'].includes(e.status)))
        throw new Error('Original delivery has competing work, an unsettled Effect, or a hold');
}

export function originalEvidence(store: Store, job: TicketJob, workerId: string, published: string) {
    const worker = store.state.workLog?.find(w => w.id === workerId);
    if (!worker) throw new Error('Original worker is missing');
    for (const [name,expected] of Object.entries(original.files)) {
        const file = retainedBytes(store.dataRoot,resolve(store.dataRoot,'sessions',worker.id,name));
        if (file.file.sha256 !== expected) throw new Error('Original worker evidence changed: ' + name);
    }
    const subject = { ...job, head: published };
    const { writer, transport } = retainedWriter(store, subject, worker, published);
    const checks = historicalChecks(store, subject, worker, writer);
    if (!writer?.result || writer.accepted !== published || !transport || !checks.fingerprint ||
        !['sealed-report', 'terminal-execution'].includes(checks.level)) throw new Error('Original sealed worker or checks changed');
    return { worker: digest([worker, transport, writer]), checks: checks.fingerprint };
}

export function requiredChecks(store: Store, job: TicketJob) {
    const checks = [...new Set([...(harnessChecks(store.project, job.worktree) || []).map(c => c.command.join(' ')), ...(job.approach?.checks || [])])];
    if (!checks.length || checks.some(c => !/^[\w./:-]+(?: [\w./:-]+)*$/.test(c))) throw new Error('Exact executable repository checks are required');
    return checks;
}

/** Legacy jobs gain an empty prerequisites array when the store reopens. */
export function freshRequirements(store: Store, job: TicketJob) {
    return refreshRequirements(store, { ...job, prerequisites: job.prerequisites ?? [] });
}
