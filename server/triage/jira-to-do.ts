import { jiraTriageSource } from './settings';
import { MISSING_INTAKE } from '../jira-azure/reconcile-mailbox';
import { intakeDisposition } from '../features/handoff/intake-disposition';
import { deliveryIntakeBlocker } from '../delivery/harness/delivery-eligibility';
import { dependencyEligibility, validatePrerequisites } from '../delivery/pipeline/dependencies';
import { enumerateIntakeList, type IntakeMatch } from '../jira-azure/intake-enumeration';
import { jira, jiraIssueRows } from '../jira-azure/parking/jira-issue';
import { applyIntakeObservation } from '../jira-azure/intake-observation';
import { eligibility } from '../jira-azure/workflow';
import { enrolled } from '../features/enrollment-gate';
import { jiraBinding } from '../office/project-bindings';
import type { Coordinator } from '../scheduling/coordination';
import type { Ticket } from '../../src/shared';

function jiraId(value: unknown) {
    const id = typeof value === 'number' && Number.isSafeInteger(value) ? String(value) : value;
    return typeof id === 'string' && /^[1-9][0-9]*$/.test(id) ? id : undefined;
}

export async function readJiraTriageMatch(execute: Coordinator['execute'], binding: ReturnType<typeof jiraBinding>, match: IntakeMatch & { key: string }) {
    const { status } = jiraTriageSource(binding);
    if (!status || status.id !== match.status.id || status.name !== match.status.name) return;
    const [live] = await enumerateIntakeList(execute, binding, match) ?? [];
    if (!live || !jiraId(live.issueId) || match.issueId && live.issueId !== match.issueId) return;
    const exact = await jira(execute, binding, ['get', live.key, '--fields', 'status,assignee,issuetype,summary'], true);
    const rows = jiraIssueRows(exact), [saved] = rows;
    const fields = saved?.fields ?? saved;
    if (rows.length === 1 && saved?.key === live.key && jiraId(saved.id) === live.issueId && fields?.assignee?.accountId === match.assignee &&
        fields.status?.name === match.status.name && jiraId(fields.status.id) === match.status.id &&
        fields.issuetype?.subtask === false && fields.issuetype.name === live.type && live.type !== 'Epic')
        return typeof fields.summary === 'string' && fields.summary.trim() ? { ...live, summary: fields.summary } : live;
}

export async function triageJira(coordinator: Coordinator) {
    const { store, state, execute, engine } = coordinator;
    const settings = state.triage;
    if (!settings?.enabled || store.state.draining || store.state.paused) return;
    const binding = jiraBinding(store.project);
    const { status, reason } = jiraTriageSource(binding);
    if (!status) {
        if (state.triageUnavailable !== reason) store.transaction(() => { state.triageUnavailable = reason; });
        return;
    }
    const intake = await enumerateIntakeList(execute, binding, { assignee: settings.assignee, status }) ?? [];
    const current = () => store.state.coordination?.triage === settings && settings.enabled && !store.state.paused && !store.state.draining;
    const matches = new Map(intake.map(issue => [issue.key, issue]));
    for (const [key, episode] of Object.entries(state.jiraTriageEpisodes ?? {})) {
        if (!current()) return;
        const match = matches.get(key);
        if (match?.issueId === episode.issueId && match.assignee === episode.assignee && match.statusId === episode.statusId) continue;
        try {
            const observed = await jira(execute, binding, ['get', key, '--fields', 'status,assignee,issuetype,resolution'], true);
            const rows = jiraIssueRows(observed), [live] = rows;
            const fields = live?.fields ?? live;
            if (rows.length !== 1 || live?.key !== key || jiraId(live.id) !== episode.issueId) continue;
            const observedStatusId = jiraId(fields?.status?.id), assignee = fields?.assignee?.accountId;
            const left = !!observedStatusId && observedStatusId !== episode.statusId || fields?.assignee === null ||
                typeof assignee === 'string' && assignee.trim() !== '' && assignee !== episode.assignee ||
                fields?.issuetype?.subtask === true || fields?.issuetype?.name === 'Epic' || !!jiraId(fields?.resolution?.id);
            if (!left) continue;
            store.transaction(() => {
                if (current() && state.jiraTriageEpisodes?.[key] === episode) delete state.jiraTriageEpisodes[key];
            });
        } catch { continue; }
    }
    const owns = (key: string) => !!state.jiraTriageEpisodes?.[key] ||
        store.state.deliveryQueue?.some(request => request.key === key && ['queued', 'working', 'interrupted'].includes(request.status)) ||
        store.state.tickets.some(ticket => ticket.key === key && ticket.pilot);
    const reviewFor = (key: string) => state.listener.reviews.slice().reverse().find(review => review.key === key);
    const reviewBlocks = (key: string) => {
        const review = reviewFor(key);
        if (review?.prerequisiteError || review && ['queued', 'working', 'blocked', 'interrupted', 'owned'].includes(review.status)) return true;
        if (deliveryIntakeBlocker(store, key)) return true;
        const prerequisites = review?.prerequisites;
        if (!prerequisites?.length) return false;
        const stores = coordinator.dependencyStores();
        return !!(validatePrerequisites(prerequisites, { projectId: store.project.id, kind: 'issue', id: key }, stores) ||
            dependencyEligibility(prerequisites, stores, store.clock.now()));
    };
    let queued = 0, owned = 0, waiting = 0;
    for (const issue of intake) {
        if (!current()) break;
        if (owns(issue.key)) {
            owned++;
            continue;
        }
        if (issue.type === 'Epic' || eligibility(store.project, issue, status.name, settings.assignee, status.id)) {
            waiting++;
            continue;
        }
        try {
            const live = await readJiraTriageMatch(execute, binding, { assignee: settings.assignee, status, key: issue.key, issueId: issue.issueId });
            if (!current()) break;
            if (!live || eligibility(store.project, live, status.name, settings.assignee, status.id)) {
                waiting++;
                continue;
            }
            store.transaction(() => {
                if (!current() || owns(live.key)) return;
                const existing = store.state.tickets.find(ticket => ticket.key === live.key);
                if (reviewBlocks(live.key)) { waiting++; return; }
                const at = store.clock.now().toISOString();
                const ticket: Ticket = existing ?? { ...live, stage: 'mailbox', activity: 'waiting', blocker: '', runId: '',
                    attempt: 0, commit: '', branch: '', worktree: '', previewUrl: '', prId: 0, results: {}, findings: [],
                    evidence: [], pilot: false, observedAt: at };
                if (existing) applyIntakeObservation(ticket, live as Ticket, at);
                else store.state.tickets.push(ticket);
                if (ticket.stage === 'mailbox' && ticket.blocker === MISSING_INTAKE)
                    Object.assign(ticket, { activity: 'waiting', blocker: '' });
                if (ticket.blocker || enrolled(store, live.key) || intakeDisposition(store, live.key).kind !== 'proceed') { waiting++; return; }
                const prerequisites = reviewFor(live.key)?.prerequisites;
                if (prerequisites?.length) ticket.prerequisites = structuredClone(prerequisites);
                const request = engine.requestDelivery(live.key, 'start-pilot', status.name, {
                    automatic: true, triage: { generation: settings.generation, assignee: settings.assignee, statusId: status.id },
                });
                (state.jiraTriageEpisodes ??= {})[live.key] = { issueId: live.issueId!, assignee: settings.assignee, statusId: status.id, requestId: request.id };
                queued++;
            });
        } catch {
            waiting++;
        }
    }
    if (queued || waiting)
        store.emit('triage-batch', `${intake.length} eligible · ${queued} queued · ${owned} already underway · ${waiting} waiting`, 'pm');
}
