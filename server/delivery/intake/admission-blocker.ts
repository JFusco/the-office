import { maintenanceIntakeOwner } from '../../maintenance/intake-owner';
import { handsOff } from '../harness/scope';
import { intakeDisposition } from '../../features/handoff/intake-disposition';
import { enrolled, featureGate } from '../../features/enrollment-gate';
import { promotionWait } from './backlog-promotion-ledger';
import { holdReason } from '../../office/project-holds';
import { deliveryIntakeBlocker } from '../harness/delivery-eligibility';
import { dependencyEligibility, validatePrerequisites } from '../pipeline/dependencies';
import type { Admission, IntakeContext, IntakeRequest } from './admission';

/** Evaluate the same local ownership and prerequisites before assignment and at final admission. */
export function admissionBlocker(context: IntakeContext, input: IntakeRequest, now: Date, linkedPR?: number): Admission | undefined {
    const { store, state } = context;
    const promotion = promotionWait(store, input.key, input.issue ?? state.listener.assigned.find(issue => issue.key === input.key),
        input.workRequested === 'automatic');
    if (promotion) return { status: 'held', detail: promotion, owner: '' };
    const disposition = intakeDisposition(store, input.key, input.featureBinding);
    if (disposition.kind !== 'proceed') return { status: 'held', detail: disposition.reason, owner: '', assessmentHold: disposition };
    return intakeControls(context, input, now, linkedPR);
}

/** Shared ticket guards, also used before Backlog is eligible for assessment. */
export function intakeControls(context: IntakeContext, input: IntakeRequest, now: Date, linkedPR?: number, promoting = false): Admission | undefined {
    const { store, state } = context;
    if (promoting && (enrolled(store, input.key) || store.state.deliveryQueue?.some(row => row.key === input.key &&
        ['queued', 'working', 'interrupted'].includes(row.status))))
        return { status: 'owned', detail: 'Existing Office work owns this ticket.', owner: '' };
    const gate = featureGate(store, input.key);
    if (!gate.allowed) return { status: 'held', detail: gate.reason, owner: '' };
    const held = holdReason(store.project, input.key) || (linkedPR ? holdReason(store.project, `GH-${linkedPR}`) : undefined);
    if (held)
        return { status: 'held', detail: held, owner: '' };
    const job = state.jobs?.find(candidate => candidate.key === input.key && candidate.status !== 'cancelled');
    if (job && !(linkedPR && job.pr === linkedPR && job.existingPR && ['queued','watching'].includes(job.status)))
        return { status: 'owned', detail: `Office delivery ${job.id} owns ${input.key} at ${job.stage}${job.pr ? ` (PR #${job.pr})` : ''}.`, owner: job.id };
    const adoption = state.adoptions?.find(a => a.issue && `GH-${a.issue}` === input.key);
    if (adoption && !(linkedPR && adoption.pr === linkedPR && adoption.status === 'adopted'))
        return { status: 'held', detail: `${input.key} tracks ${adoption.bot || 'Dependabot'} PR #${adoption.pr}; it is delivered through that PR, never as new development.`, owner: '' };
    const pilot = store.state.tickets.find(ticket => ticket.key === input.key && ticket.pilot);
    if (pilot)
        return { status: 'owned', detail: 'Existing Office delivery owns this ticket.', owner: pilot.runId };
    if (!input.workRequested)
        return { status: 'held', detail: `${input.key} is not in ${context.pickup.status}; waiting for the pickup lane or an explicit Start.`, owner: '' };
    if (input.workRequested === 'automatic' && handsOff(store)) {
        const producer = maintenanceIntakeOwner(store, input.key);
        if (producer) return { status: 'held', detail: `Maintenance run ${producer} has not handed off its issue.`, owner: producer };
    }
    const ownership = deliveryIntakeBlocker(store, input.key);
    if (ownership) return { status: 'held', detail: ownership, owner: '' };
    if (input.prerequisites.length) {
        const invalid = validatePrerequisites(input.prerequisites, { projectId: store.project.id, kind: 'issue', id: input.key.replace(/^GH-/, '') }, context.dependencyStores());
        if (invalid)
            return { status: 'held', detail: invalid, owner: '' };
        const waiting = dependencyEligibility(input.prerequisites, context.dependencyStores(), now);
        if (waiting)
            return { status: 'held', detail: waiting.reason, owner: '' };
    }
}
