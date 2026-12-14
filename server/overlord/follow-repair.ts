import type { ReviewRecord, ReviewStep } from './review-record';
import type { Incident, IncidentEvent, IncidentFix, ResumeSwitch, SubjectFix } from '../../src/contracts/incidents';
import { authorizeRepair, diagnosisOnly, type RepairAdmission } from './authorize-repair';
import { matchesDisplayFix } from './display-authority';
import { recordedEvent } from './follow-office';
import { observeRecovery } from './observe-recovery';
import { repairCase, type bindEvent, type startEvent } from './repair-case';
import type { RepairAction } from './repair-action';
import { reviewedRepair, type Approval, type Candidate } from './reviewed-repair';
import { web } from './trial-github';

export type Stage = 'diagnose' | 'prepare' | 'deliver' | 'release' | 'observe' | 'held' | 'done';
export type Diagnosis = { route: 'learning' | 'sensitive' | 'display' | 'insufficient'; summary: string };
type Operation = RepairAction['kind'];
export interface Follow {
    id: string; key: string; source: string; instance: string; policy: string; stage: Stage; reason: string;
    verified: Partial<Record<Operation, string>>; issue?: number; pr?: number; diagnosis?: Diagnosis;
    reviews?: Partial<Record<ReviewStep, ReviewRecord>>;
    candidate?: Candidate; review?: Approval; merge?: string; fixEvent?: string;
    independent?: NonNullable<IncidentFix['deployed']>['release'];
    launch?: 'reserved' | 'returned'; manifestDigest?: string;
    binding?: ReturnType<typeof startEvent> | NonNullable<ReturnType<typeof bindEvent>>;
    pending?: { action: RepairAction; intent: string }; outcomes?: { subject: string; status: string }[];
}
export interface FollowIO {
    save(row: Follow): void;
    inspect(): Promise<RepairAdmission | null>;
    drift(): string | undefined;
    diagnose(): Promise<Diagnosis>;
    prepare(branch: string): Promise<{ candidate: Candidate; review: Approval }>;
    approved(): boolean;
    publication(step: Operation, input: RepairAdmission): RepairAction;
    publish(action: RepairAction, intent: string, recovery: boolean): Promise<string>;
    refused(action: RepairAction, intent: string): boolean;
    event(event: object, reserve: () => void): Promise<void>;
    inspectRelease(): Promise<{ incident: Incident; control: ResumeSwitch; events: IncidentEvent[] }>;
    idle(): Promise<boolean>;
    deploy(): Promise<boolean>;
}

/** A recurrence can bind the same commit again. The Office attributes each resume to its fix event. */
export function boundFix(row: Follow, incident: Incident) {
    const fix = incident.fixes?.at(-1);
    return row.id === incident.id && row.merge && row.fixEvent && fix?.event === row.fixEvent &&
        fix.commit === row.merge && matchesDisplayFix(row, incident) ? fix : undefined;
}

/** Caller holds the private checkpoint lock. Save before any action whose reply could be lost. */
export async function followRepair(row: Follow, io: FollowIO) {
    const update = (stage: Stage, reason: string) => {
        row.stage = stage;
        row.reason = reason;
        io.save(structuredClone(row));
        return { stage, reason, incident: row.id };
    };
    const hold = (reason: string) => update('held', reason);
    if (row.stage === 'done' || row.stage === 'held') return update(row.stage, row.reason);
    const confirm = (request: NonNullable<Follow['binding']>, next: 'release' | 'observe') => {
        if (request.kind === 'fix-bound') {
            row.merge = request.reference;
            row.fixEvent = request.eventId;
        }
        delete row.binding;
        return update(request.kind === 'fix-bound' ? next : 'prepare', 'Confirmed the original incident event.');
    };
    const accept = (action: RepairAction, intent: string, record: string) => {
        if (action.kind === 'issue' || action.kind === 'draft') {
            const prefix = web + (action.kind === 'issue' ? '/issues/' : '/pull/');
            const number = Number(record.slice(prefix.length));
            if (record !== prefix + number || !Number.isSafeInteger(number) || number < 1) throw Error('Missing provider identity');
            if (action.kind === 'issue') row.issue = number;
            else row.pr = number;
        }
        row.verified[action.kind] = intent;
        delete row.pending;
        return update('deliver', 'Verified the original App operation. Refresh ownership and the next step.');
    };
    const publish = async ({ action, intent }: NonNullable<Follow['pending']>, recovery: boolean) => {
        const refuse = () => {
            delete row.pending;
            return hold('The original App request was refused before dispatch.');
        };
        if (io.refused(action, intent)) return refuse();
        let record: string;
        try { record = await io.publish(action, intent, recovery); }
        catch (error) {
            if (io.refused(action, intent)) return refuse();
            throw error;
        }
        return accept(action, intent, record);
    };
    if (row.pending) return publish(row.pending, true);
    if (row.binding) {
        const { incident, events } = await io.inspectRelease();
        const request = row.binding, fix = incident.fixes?.at(-1);
        const matches = request.kind === 'repair-started'
            ? incident.repair?.event === request.eventId && incident.repair.issue.number === request.issue
            : request.kind === 'fix-bound' && fix?.event === request.eventId && fix.commit === request.reference;
        if (incident.id !== row.id || !matches || !recordedEvent(row.id, request, events))
            return update(row.stage, 'Inspect the original incident event. Never repeat the request.');
        return confirm(request, 'observe');
    }
    if (row.merge) {
        const { incident, control, events } = await io.inspectRelease();
        if (!boundFix(row, incident)) return hold('Reconcile the original binding.');
        const report = observeRecovery(incident, row.merge, control, events);
        row.outcomes = report.subjects.map(s => ({ subject: s.subject, status: s.outcome?.outcome ?? s.standing?.standing ?? 'unknown' }));
        if (report.state === 'verified') return update('done', 'The Office verified the fix.');
        if (['escalate','withdrawn','stalled','unbound'].includes(report.state)) return hold('Inspect recovery. ' + report.state);
        if (report.state !== 'awaiting release' || !control.enabled || control.invalid)
            return update('observe', 'Await Office recovery evidence. ' + report.state);
        if (row.launch) return update('observe', 'Check the original deployment journal and release. Never repeat the launch.');
        if (incident.state !== 'shipped' || !io.approved() || !await io.idle()) return update('release', 'Await an eligible idle source release.');
        row.launch = 'reserved';
        update('release', 'Controller launch reserved. Reconcile the release after interruption.');
        return await io.deploy() ? { stage: row.stage, reason: row.reason, incident: row.id }
            : hold('Inspect the controller journal before proceeding.');
    }
    const input = await io.inspect();
    if (!input || input.claim !== row.key || input.incident.id !== row.id || repairCase(input.incident).key !== row.key) {
        const drift = io.drift();
        if (drift && !row.verified.merge) return hold(drift);
        return update(row.stage, 'Waiting for the exact episode, current ownership and trusted source.');
    }
    const step = authorizeRepair(input);
    const diagnoseOnly = !row.diagnosis && diagnosisOnly(input, step);
    if (step.step === 'wait' && !diagnoseOnly && !row.verified.merge &&
        (step.reason === 'main changed' || step.reason === 'changed or expired repair')) return hold(step.reason);
    if (step.step === 'wait' && !diagnoseOnly || step.step === 'read-back') return update(row.stage, step.step === 'wait' ? step.reason : 'Reconcile the original action.');
    if (step.step === 'operator') return hold(step.reason);
    if (!row.diagnosis) {
        if (step.step !== 'issue' && !diagnoseOnly) return hold('Verify competing work before diagnosis.');
        const diagnosis = await io.diagnose();
        row.diagnosis = diagnosis;
        if (diagnoseOnly || diagnosis.route !== 'display' || !io.approved()) return hold('Review the recorded diagnosis. ' + diagnosis.route);
        return update('prepare', 'Bounded display repair proposed. Check publication authority again.');
    }
    if (row.diagnosis.route !== 'display' || !io.approved()) return hold('Unapproved repair scope.');
    if (step.step === 'start' || step.step === 'bind') {
        await io.event(step.event, () => {
            if (row.binding) throw Error('Incident event already reserved');
            row.binding = structuredClone(step.event);
            update(step.step === 'bind' ? 'release' : 'prepare', 'Verify the original incident event after a lost response.');
        });
        if (!row.binding) throw Error('Incident event was not reserved');
        return confirm(step.event, 'release');
    }
    if (step.step === 'observe') return hold('No original binding request for the recorded fix.');
    if (step.step === 'reproduce') {
        const { candidate, review } = await io.prepare(step.branch);
        if (!reviewedRepair(candidate, review, row.key, row.source, step.branch)) return hold('Review missing, stale or outside the permitted scope.');
        row.candidate = candidate;
        row.review = review;
        return update('deliver', 'Reviewed candidate ready for fresh publication checks.');
    }
    if (step.step === 'wait') return update(row.stage, step.reason);
    const action = io.publication(step.step, input);
    if (action.kind !== step.step || !step.intent) throw Error('Wrong publication step');
    row.pending = { action, intent: step.intent };
    update('deliver', 'Reconcile the original App receipt before progressing.');
    return publish(row.pending, false);
}

/** An Office subject needs an explicit route bound to the exact saved digest. Never infer a ticket from text. */
export function scopedBindings(incident: Incident, routes: SubjectFix[]) {
    return repairCase(incident).subjects.map(s => routes.find(r => r.subject === s.subject && r.digest === s.digest) ??
        { ...s, disposition: 'no-route' as const, reason: 'No approved exact resume route for this stopped subject.' });
}
