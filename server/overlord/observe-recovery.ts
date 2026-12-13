import type { Incident, IncidentEvent, ResumeSwitch } from '../../src/contracts/incidents';
import { isDisplayRecovery } from '../incidents/display-check';
import { verifiedDisplayOutcome } from '../incidents/repair/display-recheck';
import { assessResumes } from '../incidents/repair/assess-resumes';
import { admittedId } from '../incidents/repair/resume-arrivals';
import { resumeIdentity } from '../incidents/repair/resume-binding';
import { recoveryBreakdown } from '../incidents/repair/recovery-breakdown';

/** Reporting only. The Office owns admission, deployment recognition and the evidence for each result. */
export function observeRecovery(incident: Incident, merge: string,
    control: ResumeSwitch, events: readonly IncidentEvent[]) {
    const fix = incident.fixes?.at(-1);
    if (!fix || fix.commit !== merge || !fix.onMain || incident.state === 'fixing')
        return { state: 'unbound', subjects: [], automaticRecoveries: 0 };
    if (incident.state === 'verified' && isDisplayRecovery(incident) && !verifiedDisplayOutcome(incident, events))
        return { state: 'stalled', subjects: [], automaticRecoveries: 0 };
    const admitted = new Set(events.filter(e => e.incident === incident.id && e.kind === 'resume-admitted').map(e => e.id));
    const resumes = assessResumes(incident, control, undefined, subject =>
        admitted.has(admittedId(incident.id, resumeIdentity(incident.id, subject, fix.event))));
    const report = recoveryBreakdown(incident, resumes, events);
    const state = incident.state === 'recurred' || report.subjects.some(s => s.recurred) ? 'escalate' :
        !fix.deployed ? (fix.withdrawn ? 'withdrawn' : 'awaiting release') :
        incident.state === 'verified' ? 'verified' :
        !control.enabled || control.invalid ? 'paused' :
        report.subjects.some(s => s.outcome?.outcome === 'stalled') ? 'stalled' : 'observing';
    return { ...report, state };
}
