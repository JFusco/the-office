import { expect, test } from 'vitest';
import { groupCandidates } from '../../../../server/incidents/candidates';
import { planSync } from '../../../../server/incidents/plan-sync';
import { recoveryBreakdown } from '../../../../server/incidents/repair/recovery-breakdown';
import { admittedId } from '../../../../server/incidents/repair/resume-arrivals';
import { resumeIdentity } from '../../../../server/incidents/repair/resume-binding';
import { repairSubject } from '../../../../server/incidents/subject-digest';
import type { IncidentEvent } from '../../../../src/contracts/incidents';
import { AT, candidate } from '../incident-fixture';

test('a new repair uses its own original stops and an unconfirmed write remains read-back only', () => {
    const [incident] = planSync([], groupCandidates([candidate({ unsettledEffect: true })]), AT).incidents;
    incident.state = 'fixing';
    incident.repair = { event: 'new', startedAt: AT.toISOString(), subjects: incident.subjects.map(repairSubject),
        issue: { repository: 'owner/repo', number: 1, url: 'https://example.test/1' } };
    incident.fixes = [{ event: 'old', boundAt: AT.toISOString(), bindings: [], commit: 'old', onMain: true, pullRequest: null }];
    const before = structuredClone(incident);
    const view = recoveryBreakdown(incident, null, []);
    expect(view).toMatchObject({ fix: null, automaticRecoveries: 0, subjects: [{ original: { details: { stage: 'review' } },
        nextAction: 'Read back the unresolved write', outcome: null, recovered: false }] });
    expect(incident).toEqual(before);
});

test('a recorded checkpoint retry outcome leaves the actor unknown even after admission', () => {
    const [incident] = planSync([], groupCandidates([candidate({ kind: 'checkpoint', id: 'cp-1', stage: 'checkpoint' })]), AT).incidents;
    const bound = repairSubject(incident.subjects[0]), event = 'checkpoint-fix', at = AT.toISOString(), commit = 'b'.repeat(40);
    incident.state = 'deployed';
    incident.fixes = [{ event, boundAt: at, commit, onMain: true, pullRequest: null,
        deployed: { event: 'mark', at, release: { commit, hash: 'c'.repeat(64), operation: 'deploy', activatedAt: at } },
        bindings: [{ ...bound, disposition: 'route', route: { action: 'reconcile-native-checkpoint', payload: { key: 'cp-1' }, expectedStage: 'checkpoint' }, boundary: { kind: 'record-settled' } }],
        outcomes: [{ subject: bound.subject, outcome: 'moved-by-hand', detail: 'Checkpoint retry queued', event: 'retry', at }],
    }];
    const admission: IncidentEvent = { id: admittedId(incident.id, resumeIdentity(incident.id, bound.subject, event)),
        incident: incident.id, kind: 'resume-admitted', at, body: { subject: bound.subject } };
    for (const subjects of [incident.subjects, []]) {
        expect(recoveryBreakdown({ ...incident, subjects }, null, [admission])).toMatchObject({
            automaticRecoveries: 0, subjects: [{ actor: 'unknown', outcome: { outcome: 'moved-by-hand' }, recovered: false }],
        });
    }
});
