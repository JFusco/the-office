import { isCmsVendorStop } from '../contracts/vendor-review-readback';
import { pendingGitHubMailbox } from '../work/github-mailbox';
import { actionMatchesProject, githubFailureMatchesProject, pendingMailForProject, STAGE_ROLE, type HumanAction, type OfficeSnapshot, type Role, type TeamMessage } from '../shared';
import { isSavedPlanFollowup } from './saved-plan-followup';
import { savedImplementationFollowup } from './saved-implementation-followup';

export const recheckLabels = {
    github: 'Send and refresh GitHub inventory',
    intake: 'Send and check mailbox',
    maintenance: 'Verify original run',
    it: 'Send and run IT checks',
    slack: 'Verify original Slack delivery',
    pilot: 'Send and request pilot resume',
};
export type RecheckKind = keyof typeof recheckLabels;
type Topic = { role: Role; ticket: string; actionId: string };
const pending = (row: { status: string }) => row.status === 'queued' || row.status === 'working';
const actionRevision = (action?: HumanAction) => action?.projectedRevision && action.projectedRevision.updatedAt === action.updatedAt
    ? action.projectedRevision.value : action?.updatedAt;

/** The GitHub mailbox and the operations refresh run the same inventory read. */
export function githubCheckActivity(state: OfficeSnapshot) {
    const { project } = state;
    if (project?.provider !== 'github') return;
    const refreshes = state.coordination?.requests?.filter(row => {
        const binding = row.providerRefresh;
        return row.action === 'refresh' && row.lane === 'operations' && !row.key && !row.head && pending(row) &&
            (!binding || binding.project === project.id && binding.provider === project.provider && binding.repository === project.repository);
    });
    if (state.intake.status === 'working' && !state.github?.error && !state.github?.observedAt ||
        githubFailureMatchesProject(state) && state.github?.status === 'working' ||
        refreshes?.some(row => row.status === 'working')) return 'working';
    if (pendingMailForProject(state) || refreshes?.length) return 'queued';
}

export function originalSlackDelivery(state: OfficeSnapshot, requestId: string) {
    const rows = state.slackDeliveries ?? [];
    const matches = rows.filter(row => row.requestId === requestId);
    if (requestId && matches.length === 1 && matches[0].id && rows.filter(row => row.id === matches[0].id).length === 1)
        return matches[0];
}

/** Before duplicate admission was guarded, multiple readers could be waiting. The first
 * can run while later unbound readers wait to acknowledge the same delivery. */
function slackBusy(state: OfficeSnapshot, actionId: string, self?: TeamMessage) {
    const readers = state.messages.filter(row => row.actionId === actionId && pending(row));
    if (!readers.length) return false;
    if (!self || readers[0] !== self) return true;
    return readers.slice(1).some(row => row.status !== 'queued' || row.from !== 'human' || row.to !== 'pm' ||
        row.ticket !== self.ticket || row.recheckTarget || row.slackReplacement);
}

/** Only the named subject can offer a check. A ticket mentioned on another action grants no authority. */
export function conversationRecheck(state: OfficeSnapshot, { role, ticket, actionId }: Topic, self?: TeamMessage) {
    const { project, coordination } = state;
    if (!project || state.draining) return;
    const items = state.outbox.filter(row => row.id === actionId && actionMatchesProject(row, project));
    const action = items[0];
    if (actionId && (items.length !== 1 || action.status !== 'open' || action.ticket !== ticket || action.role !== role)) return;
    const tickets = state.tickets.filter(row => row.key === ticket);
    if (ticket && tickets.length !== 1) return;
    const requests = coordination?.requests?.filter(pending) ?? [];
    const route = (kind: RecheckKind, version: unknown[]) => {
        const occupied = kind === 'slack' ? slackBusy(state, actionId, self) :
            state.messages.some(row => row !== self && pending(row) && row.from === 'human' && row.recheck && (kind === 'it' ? row.to === 'it' :
                kind === 'pilot' ? !!ticket && row.ticket === ticket && row.to !== 'it' &&
                    (!row.actionId || row.actionId === `ticket:${ticket}:${tickets[0].stage}`) : row.actionId === actionId));
        if (occupied) return;
        const revision = JSON.stringify([project.id, project.provider, role, ticket, actionId, actionRevision(action), kind, ...version]);
        const bound = self?.recheckTarget?.revision ?? self?.recheckTarget?.requestedRevision;
        if (bound !== undefined && bound !== revision) return;
        return { kind, revision };
    };
    if (role === 'it') {
        if (actionId && !actionId.startsWith('question:') || requests.some(row => row.action === 'check-it')) return;
        return route('it', []);
    }
    if (role === 'pm' && actionId.startsWith('message:')) {
        const delivery = originalSlackDelivery(state, actionId.slice(8));
        if (delivery?.status !== 'uncertain' || delivery.supersession) return;
        return route('slack', [delivery.id, delivery.updatedAt]);
    }
    if (!ticket && role === 'pm') {
        const githubReady = project.provider === 'github' && githubFailureMatchesProject(state) && !githubCheckActivity(state);
        if (actionId === 'github' && githubReady && coordination && state.github?.status === 'blocked' && state.github.error)
            return route('github', [project.repository, state.github.observedAt]);
        if (actionId === 'intake' && state.intake.status === 'blocked' && state.intake.error && !pendingMailForProject(state) &&
            (project.provider !== 'github' || githubReady && pendingGitHubMailbox(state)))
            return route('intake', project.provider === 'github'
                ? [project.repository, state.intake.lastChecked] : [state.intake.lastChecked]);
        if (actionId.startsWith('maintenance:') && project.provider === 'github') {
            const runs = state.maintenance?.runs.filter(row => row.id === actionId.slice(12));
            if (runs?.length !== 1) return;
            const run = runs[0], vendor = action.maintenanceReadback === 'original-vendor';
            if (!vendor && isCmsVendorStop(project, run) && !state.workLog?.some(row =>
                row.requestId === run.id && row.stage === 'vendor-review')) return;
            if (!run.id || run.retirement || run.vendorReadback || !['blocked', 'interrupted'].includes(run.status) ||
                !vendor && run.readbackRetry || run.reconciliation && pending(run.reconciliation) ||
                requests.some(row => row.key === run.id || !!run.checkpointId && row.key === run.checkpointId)) return;
            if (state.workLog?.some(row => (row.requestId === run.id || row.requestId === run.checkpointId) &&
                ['running', 'stopping'].includes(row.status))) return;
            const workers = state.workLog?.filter(row => row.requestId === run.id && row.stage !== 'maintenance-readback') ?? [];
            const last = workers.at(-1);
            const ordinary = !vendor && !(run.stage === 'issue-handoff' && run.issueHandoff) &&
                !['source-scan', 'source-scan-failed'].includes(run.stage);
            if (ordinary && (!last?.endedAt || !last.sessionId || !last.claimId || last.lane !== 'delivery' ||
                !['failed', 'blocked', 'interrupted', 'completed'].includes(last.status))) return;
            return route('maintenance', [run.stage, run.status, run.endedAt, run.steps.length, run.steps.at(-1)?.at, vendor,
                ...(ordinary ? [last?.id, last?.status, last?.endedAt] : [])]);
        }
        return;
    }
    const pilot = tickets[0];
    if (project.provider !== 'azure' || !pilot?.pilot || !pilot.runId || pilot.activity !== 'blocked' || !pilot.blocker ||
        pilot.stage === 'complete' || pilot.stage === 'mailbox' || pilot.implementationContinuationHold ||
        isSavedPlanFollowup(pilot) || savedImplementationFollowup(state, `ticket:${ticket}:${pilot.stage}`) ||
        pilot.parked?.published && !pilot.parked.resumeRequestedAt ||
        state.pilotResumes && !Object.hasOwn(state.pilotResumes, ticket) ||
        state.deliveryQueue?.some(row => row.key === ticket && (pending(row) || row.status === 'blocked' &&
            row.officeQAHandoff && !row.officeQAHandoff.consumedAt && row.officeQAHandoff.commit === pilot.commit &&
            (!row.pilotRunId || row.pilotRunId === pilot.runId)))) return;
    const stop = `ticket:${ticket}:${pilot.stage}`;
    const stops = state.outbox.filter(item => item.id === stop);
    if (stops.length !== 1 || stops[0].ticket !== ticket || stops[0].role !== STAGE_ROLE[pilot.stage] || stops[0].status !== 'open') return;
    if (actionId ? actionId !== stop : role !== 'pm') return;
    return route('pilot', [actionRevision(stops[0]), pilot.runId, pilot.stage, pilot.attempt, pilot.commit, pilot.updated,
        pilot.parked?.marker, pilot.parked?.published, pilot.parked?.resumeRequestedAt, state.pilotResumes?.[ticket] ?? '']);
}
