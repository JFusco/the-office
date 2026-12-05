import type { TicketJob, WorkTime } from '../../../../src/shared';
import { digest } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import { inspectWorkflowLog } from './inspect';

/** Only the scheduler claim recorded on the first PM assignment can own this input. No shell call inherits it. */
export function auditLogInput(store: Store, job: TicketJob, writer: WorkTime) {
    if (!job.ciDiagnosticInput && !job.ciDiagnosticAssignment) return;
    const assignment = job.ciDiagnosticAssignment, reference = job.ciDiagnosticInput;
    if (!assignment || !reference || assignment.version !== 1 || reference.version !== 1 ||
        assignment.at !== job.ciRecoveryAttemptAt || assignment.claim !== writer.claimId || assignment.inputSha256 !== digest(reference))
        throw new Error('Original workflow-log assignment identity changed');
    const { reason, drift, captureLaunch } = inspectWorkflowLog(store, job);
    const excerptEvidenceMissing = assignment.disposition === 'excerpts' && reason !== 'observed';
    return { assignment: structuredClone(assignment), reference: structuredClone(reference), observed: reason,
        ...(drift ? { drift } : {}), ...(excerptEvidenceMissing ? { excerptEvidenceMissing } : {}),
        ...(captureLaunch && assignment.disposition === 'gap' && assignment.reason === reason ? { captureLaunch } : {}) };
}
