import { groupCandidates } from '../../../server/incidents/candidates';
import { OFFICE_REPOSITORY } from '../../../server/incidents/office-repository';
import { planSync } from '../../../server/incidents/plan-sync';
import { digest, repairCase, startEvent } from '../../../server/overlord/repair-case';
import type { RepairAdmission } from '../../../server/overlord/authorize-repair';
import type { Candidate, Approval } from '../../../server/overlord/reviewed-repair';
import type { IncidentSubject } from '../../../src/contracts/incidents';
import { AT, candidate, later } from '../incidents/incident-fixture';

export function admission(subject?: Partial<IncidentSubject>): RepairAdmission {
    const stop = candidate(subject);
    stop.cause.kind = 'failed';
    const [incident] = planSync([], groupCandidates([stop]), AT).incidents;
    incident.research.eligible = true;
    const { key: claim } = repairCase(incident);
    const source = 'a'.repeat(40), issueLabels = ['bug', 'area:ui'];
    return { incident, revision: incident.revision, claim, owns: true, held: false, fresh: true, verified: new Map(),
        paused: false, unsettled: false, source, now: later(1), issueLabels, availableLabels: new Set(issueLabels),
        search: { repository: OFFICE_REPOSITORY, claim, complete: true, main: source, issue: null,
            branch: null, pull: null, competingOwner: null }, publication: new Set(['issue','push','draft','ready','merge']) };
}

export function fixing(a = admission()) {
    const issue = { number: 38, labels: a.issueLabels };
    a.search.issue = issue;
    const event = startEvent(a.incident, issue.number);
    a.incident.repair = { event: event.eventId, startedAt: AT.toISOString(),
        subjects: repairCase(a.incident).subjects, issue: { repository: OFFICE_REPOSITORY, number: 38,
            url: 'https://github.com/' + OFFICE_REPOSITORY + '/issues/38' } };
    a.incident.state = 'fixing';
    a.incident.revision = ++a.revision;
    return a;
}

export function proof(a = fixing()) {
    const { claim, source: base } = a;
    const head = 'b'.repeat(40), tree = 'c'.repeat(40), testDigest = digest('fixture');
    const branch = 'codex/38-repair-' + claim.slice(0, 12), test = 'tests/unit/ui/status.test.ts';
    const candidate: Candidate = { claim, base, branch, head, tree, isolated: true, writer: 'writer', test, testDigest,
        files: [ { path: 'src/health/status.ts', mode: '100644', change: 'modify' },
            { path: test, mode: '100644', change: 'add' } ],
        red: { commit: base, testDigest, failure: 'assertion', cause: claim, isolated: true },
        green: { commit: head, testDigest, passed: true, isolated: true } };
    const review: Approval = { fingerprint: digest(candidate), reviewer: 'reviewer', fresh: true, readOnly: true,
        verdict: 'approved', impact: 'display-only', receipt: digest('verdict') };
    return { candidate, review, claim, base, head, tree, branch };
}
