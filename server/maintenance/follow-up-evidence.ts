import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { MaintenanceRun, OfficeSnapshot, WorkClaim } from '../../src/shared';
import type { FollowUpEvidence } from '../../src/contracts/follow-up-operations';
import { sanitize } from '../office/security';
import { digest, terminationObservation } from '../store/readback-evidence';
import type { Store } from '../store/store';
import { codexHome } from '../telemetry/codex-rollout-file';
import { completeCodexRecords, findOfflineCodexSession } from '../workers/offline-codex-session';
import { currentAssignment } from '../workers/assignment-context';
import { originalMaintenanceAssignment } from './pre-tool-vendor-proof';
import { vendorReadbackFiles } from './vendor-readback-files';
import { followUpTools } from './follow-up-tools';

function requireEvidence(ok: unknown): asserts ok {
    if (!ok) throw new Error('The original maintenance assignment, termination or tool evidence could not be verified.');
}
const id = /^[\w-]{1,100}$/;
const startupInterruption = 'Interrupted assignment; reconcile saved sessions and remote effects before requesting another maintenance run.';

export function missingFollowUpReport(run: MaintenanceRun) {
    return !!run.followUpEvidence || !!run.followUpReadback ||
        run.stage === 'follow-up' && !run.steps.some(step => step.stage === 'follow-up');
}

/** Projecting an action does not establish evidence or authorize a reader. */
export function stoppedFollowUpWithoutReport(state: OfficeSnapshot, run: MaintenanceRun) {
    return state.project?.provider === 'github' && run.stage === 'follow-up' &&
        ['blocked', 'interrupted'].includes(run.status) && !run.retirement && !run.readbackRetry &&
        run.steps.every(step => step.stage === 'maintenance-readback') &&
        state.workLog?.some(worker => worker.requestId === run.id && worker.stage === 'follow-up' &&
            worker.role === 'pm' && worker.provider === 'codex' && worker.lane === 'delivery' &&
            worker.claimId && worker.sessionId && worker.endedAt && ['failed', 'interrupted'].includes(worker.status) &&
            !worker.executionStatus && !worker.completionAccepted && !worker.failure?.contractId &&
            worker.failure?.dispatched !== false);
}

/** Read the native log already sealed during terminal accounting, including for a rejected prompt.
 * Capture happens as the original claim ends. A subsequent reader needs that claim to have closed. */
export function originalFollowUp(store: Store, run: MaintenanceRun, capture = false) {
    const scope = { projectId: store.project.id, kind: 'maintenance', id: run.id };
    const project = structuredClone(store.project);
    const assignments = () => store.db.prepare('SELECT id,status,body FROM work_claims WHERE work_key=? ORDER BY id')
        .all(`${project.id}:maintenance:${run.id}`) as { id: string; status: string; body: string }[];
    const workers = () => (store.state.workLog ?? []).filter(w => w.requestId === run.id && w.stage !== 'maintenance-readback');
    const rows = assignments(), originals = structuredClone(workers());
    const [worker] = originals, [row] = rows;
    requireEvidence(project.provider === 'github' && run.stage === 'follow-up' && !run.retirement &&
        run.steps.every(step => step.stage === 'maintenance-readback') && ['blocked', 'interrupted'].includes(run.status) &&
        originals.length === 1 && rows.length === 1 && worker.claimId && row.id === worker.claimId &&
        id.test(worker.id) && id.test(worker.sessionId) && worker.provider === 'codex' && worker.role === 'pm' &&
        worker.lane === 'delivery' && worker.stage === 'follow-up' && ['failed', 'interrupted'].includes(worker.status) &&
        !worker.executionStatus && !worker.completionAccepted && !!worker.endedAt && !worker.failure?.contractId &&
        worker.failure?.dispatched !== false);
    const claim = JSON.parse(row.body) as WorkClaim;
    requireEvidence(claim.id === worker.claimId && claim.lane === 'delivery' && claim.stage === worker.stage &&
        isDeepStrictEqual(claim.work, scope) && claim.status === row.status &&
        (capture ? claim.status === 'running' && isDeepStrictEqual(currentAssignment()?.claim, claim)
            : ['completed', 'interrupted'].includes(claim.status) && Date.parse(claim.endedAt) >= Date.parse(worker.endedAt)) &&
        Date.parse(claim.claimedAt) <= Date.parse(worker.startedAt) && Date.parse(run.startedAt) <= Date.parse(worker.startedAt) &&
        Date.parse(worker.startedAt) <= Date.parse(worker.endedAt) && Date.parse(worker.endedAt) <= Date.parse(run.endedAt));
    const files = vendorReadbackFiles();
    const { dir, json } = originalMaintenanceAssignment(store, run, worker, claim, files, false);
    for (const name of ['result.json', 'execution-completion.json', 'output-error.json', 'provider-completion.json'])
        files.absent(store.dataRoot, resolve(dir, name));
    // A worker checkpoint can contain additional, unaccepted claims. Keep it in the evidence
    // boundary, but never use its contents as either a receipt or an accepted report.
    const draft = resolve(dir, 'completed-output.json');
    const hasDraft = existsSync(draft);
    if (hasDraft) files.capture(store.dataRoot, draft);
    else files.absent(store.dataRoot, draft);
    const error = json('error.json').value;
    requireEvidence(error.provider === worker.provider && error.session === worker.sessionId &&
        typeof error.error === 'string' && error.error.trim());
    const lastStep = run.steps.at(-1);
    // Startup recovery replaces the display error after the failed worker has retained its own rejection.
    const recovered = !lastStep && run.status === 'interrupted' && claim.status === 'interrupted' &&
        run.error === startupInterruption && worker.status === 'failed' && worker.failure?.dispatched === true &&
        !!worker.failure.detail && error.error.startsWith('Error: ') &&
        error.error.slice('Error: '.length, 'Error: '.length + 1000) === worker.failure.detail;
    const readbackBlocked = lastStep && run.error === (lastStep.result.blocker || 'Original effects remain uncertain');
    requireEvidence(error.error === sanitize(run.error) || recovered || readbackBlocked);
    const root = resolve(codexHome(), 'sessions');
    const path = findOfflineCodexSession(root, worker);
    const native = files.capture(root, path);
    requireEvidence(worker.accounting?.evidenceId === 'codex:' + worker.sessionId && worker.accounting.provenance === 'live' &&
        worker.accounting.sourceSha256 === native.sha256 && worker.accounting.sourcePath === path);
    const { calls: tools, unboundCalls } = followUpTools(project, worker, completeCodexRecords(native.bytes));
    const evidence: FollowUpEvidence = {
        projectId: project.id, repository: project.repository, runId: run.id, workerId: worker.id,
        claimId: worker.claimId, sessionId: worker.sessionId, nativeSha256: native.sha256,
        assignmentSha256: digest([project.githubProject?.url, run.startedAt, run.endedAt, run.error, worker.startedAt, worker.endedAt,
            worker.processId, worker.failure, claim.claimedAt, claim.owner, files.snapshots.map(f => f.sha256)]),
        calls: tools.map(row => row.call),
    };
    requireEvidence(!run.followUpEvidence || isDeepStrictEqual(run.followUpEvidence, evidence));
    function check() {
        requireEvidence(isDeepStrictEqual(store.project, project) && isDeepStrictEqual(assignments(), rows) &&
            isDeepStrictEqual(workers(), originals) && store.state.workLog?.filter(other =>
                other.id === worker.id || other.sessionId === worker.sessionId || other.claimId === worker.claimId).length === 1 &&
            !store.state.workLog.some(w => w.requestId === run.id && ['running', 'stopping'].includes(w.status)) &&
            findOfflineCodexSession(root, worker) === path);
        terminationObservation(store, worker);
        files.assertCurrent();
    }
    check();
    return { evidence, tools, unboundCalls, check, hasDraft };
}

/** The sealed native log survives even when the service stops before it can project this inventory. */
export function captureFollowUpFailure(store: Store, run: MaintenanceRun) {
    if (!missingFollowUpReport(run) || run.followUpEvidence) return;
    try { run.followUpEvidence = originalFollowUp(store, run, true).evidence; }
    catch { /* Missing evidence is never proof of no writes. The reader will require the complete binding again. */ }
}
