import type { ActionFact } from '../incidents/action-fact';

const step = (owner: string, reason: string, action: string, missing: string, recheck: string) =>
    ({ owner, reason, action, missing, recheck });

// Only fixed, advisory language reaches the observer. An action describes work for its owner, never permission to do it.
const steps = {
    history: step('Office', 'unresolved read history', 'review history', 'The original read and downstream outcomes remain unproved.',
        'When original receipts can be matched. Check intake, adoption and publication separately for polls.'),
    recovery: step('Morgan', 'existing recovery', 'reconcile original receipts', 'The recovery has no verified outcome for this stop.',
        'When the linked recovery or its original receipts change.'),
    readback: step('Office', 'read-back required', 'read back the original write', 'The original write has no settled receipt.',
        'When a fresh read can confirm the saved target. Do not resend.'),
    inspectHours: step('Overlord', 'hours attempts spent', 'compare board history and measured hours',
        'The two missed writes require an independent check of the current absolute total.',
        'Inspect the latest drive report. Joe can approve one exact correction. Keep conflicts on hold.'),
    hours: step('Joe', 'hours attempts spent', 'inspect board history', 'The recorded and intended totals need reconciliation after both attempts.',
        'When board history accounts for the covered revision. Keep the read-back hold and do not resend.'),
    proposal: step('Harper and harness owner', 'proposal needs review', 'check coverage', 'Coverage of this exact proposal is unverified.',
        'When the matching repair and its evidence have been compared with the proposal.'),
    investigate: step('Ellis', 'cause needs investigation', 'investigate', 'The original failure lacks a verified cause.',
        'When the source receipt or a bounded comparison is available.'),
    current: step('Overlord', 'unexplained harness stop', 'diagnose the harness stop', 'The cause still needs independent diagnosis.',
        'Recheck the stop and ownership before diagnosis.'),
    planningOwned: step('Overlord', 'planning request owned by an active session', 'wait for the ticket owner',
        'An active session owns this ticket. Leave the checkout, board and job alone.',
        'Recheck ownership on each observation. Office can retire the job after confirmed completion and a clear session check.'),
    planningUnclear: step('Overlord', 'planning request ownership unclear', 'verify the ticket owner',
        'Ticket ownership is incomplete or ambiguous.', 'Wait for a fresh, complete check of the exact ticket.'),
    planningEvidence: step('Overlord', 'planning request lacks decisive evidence', 'preserve the rejected request',
        'The retained findings cannot establish a worker mistake or a harness defect.',
        'Watch for verified external completion. Do not retry or teach from the error alone.'),
    planningRestart: step('Overlord', 'unowned planning stop', 'verify the original proposal and competing work',
        'A sealed advisory-only proposal and an untouched candidate must still be confirmed.',
        'Check the recovery receipt. Only the Lead can approve the plan before implementation.'),
    planningWorker: step('Overlord', 'worker requested planning with blocking findings', 'refer the routing mistake to Harper',
        'The worker needs to resolve or report the blocking findings before requesting planning.',
        'Check the recovery receipt and await a safe resolution. Keep the job stopped.'),
    planningHarness: step('Overlord', 'harness rejected an advisory planning request', 'refer the routing defect for harness review',
        'A safe planning request was rejected. A harness repair requires independent evidence.',
        'Check the recovery receipt and the reviewed fix. Keep the job stopped.'),
    unknown: step('Office', 'insufficient subject evidence', 'verify the stopped work', 'Current evidence for this exact stop is missing.',
        'When a new observation matches the project, revision and stopped subject.'),
    conflict: step('Office', 'ambiguous action facts', 'reconcile the evidence', 'Facts do not uniquely match the open subjects.',
        'When each open subject has exactly one current matching fact.'),
    mixed: step('Office', 'mixed subject evidence', 'review the group', 'The open subjects do not all support one diagnosis.',
        'When every remaining subject has evidence for the same current failure.'),
    held: step('Office', 'recorded wait or hold', 'honor the recorded wait', 'The recorded wait has not cleared.',
        'When the Office confirms the wait or hold has cleared.'),
    operator: step('Joe', 'operator decision', 'review the stop', 'The ledger requires an operator decision.',
        'When the decision is recorded.'),
    repair: step('Office', 'bound repair', 'follow the bound repair', 'The repair has no verified outcome for this subject.',
        'When its release and recovery receipts change.'),
    owned: step('Office', 'existing work', 'check existing work', 'Another owner or open reference covers this incident.',
        'When the ownership records change.'),
    paused: step('Office', 'project paused', 'preserve the pause', 'The project is still paused.',
        'When the Office confirms the pause has lifted.'),
    ambiguous: step('Office', 'ambiguous open subject', 'reconcile open records', 'A subject appears more than once.',
        'When one open record remains for this subject.'),
    stale: step('Office', 'ownership unknown', 'refresh ownership', 'Current ownership is unverified.',
        'When the project has fresh ownership and the sources have been read.'),
    ineligible: step('Office', 'ledger ineligible', 'wait for ledger eligibility', 'The ledger does not allow diagnosis.',
        'When the incident state and research eligibility allow diagnosis.'),
};

export type ActionKind = keyof typeof steps;
export function incidentAction(kind: ActionKind, assigned?: string) {
    const step = steps[kind];
    return { ...step, owner: (kind === 'owned' || kind === 'repair') && assigned ? assigned : step.owner };
}

/** Keep the Office hold on a spent write or scheduled retry while showing who can supply the missing proof. */
export function subjectAction(kind: ActionKind, projectId: string, digest: string, fact?: ActionFact, assigned?: string) {
    const next = kind === 'readback' && fact?.basis === 'hours' ? 'hours' : kind;
    const { owner, action, missing, recheck } = incidentAction(next, assigned);
    return { projectId, digest, owner, action, missing, recheck, harper: fact?.harper ?? false };
}
