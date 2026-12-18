import type { OfficeSnapshot, HumanAction } from '../../shared';
import type { OverlordCase } from '../../contracts/overlord-cases';
import { subjectLabel } from '../without-identifiers';
import type { PMQueueItem } from '../../work/pm-queue';

export const caseStates = {
    active: 'In progress', waiting: 'Waiting', 'needs-you': 'Needs you', verified: 'Verified', paused: 'Paused',
} as const;

export function caseLabel(row: OverlordCase) {
    return row.projectName + ' · ' + subjectLabel(row.key, row.kind);
}

export const caseIdentity = (row: Pick<OverlordCase, 'project' | 'id'>) => JSON.stringify([row.project, row.id]);
export const retrospectiveLink = (row: OverlordCase) => 'overlord/' + caseIdentity(row);

export function queueCase(cases: OverlordCase[], row: Pick<PMQueueItem, 'id' | 'project'>) {
    return cases.find(item => {
        if (item.project !== row.project || item.state === 'verified') return false;
        const source = item.kind === 'job' ? 'delivery' : item.kind === 'ticket' ? 'jira' : item.kind;
        return source + ':' + item.workId === row.id;
    });
}

export function outboxCase(cases: OverlordCase[], project: string | undefined, id: string) {
    return cases.find(item => item.project === project && item.state !== 'verified' && item.outboxIds.includes(id));
}

export function caseGroups(cases: OverlordCase[]) {
    const active = cases.filter(c => c.state === 'active');
    const waiting = cases.filter(c => c.state === 'waiting' || c.state === 'paused');
    const decisions = cases.filter(c => c.state === 'needs-you');
    const history = cases.filter(c => c.state === 'verified');
    return {active, waiting, decisions, history, open: active.length + waiting.length + decisions.length,
        lessons: history.filter(c => c.retrospective || c.lessons.length)};
}

/** The outbox keeps its count. A human approval is never relabelled by a concurrent investigation. */
export function handledByOverlord(cases: OverlordCase[], project:string | undefined, item: Pick<HumanAction,'id'|'status'|'ownerSteps'>) {
    return item.status === 'open' && !item.ownerSteps && !item.id.startsWith('merge-approval:') &&
        outboxCase(cases,project,item.id)?.state === 'active';
}

export function outboxSummary(snapshot:OfficeSnapshot | null, cases:OverlordCase[]) {
    const count = (snapshot?.employeeDecisions || 0) + (snapshot?.outbox.filter(a => a.status === 'open').length || 0)
        + (snapshot?.featureQuestions?.filter(round => round.projectId === snapshot.project?.id).length || 0);
    const handled = snapshot?.outbox.filter(item => handledByOverlord(cases,snapshot.project?.id,item)).length || 0;
    return {count,label:handled ? count+' open · '+handled+' with Overlord' : count+' needs you'};
}
