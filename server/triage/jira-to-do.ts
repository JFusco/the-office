import { enumerateIntakeBoard } from '../cec/intake-board';
import { enumerateIntakeList, type IntakeMatch } from '../cec/intake-enumeration';
import { jira } from '../cec/parking/jira-transport';
import { applyIntakeObservation } from '../cec/intake-observation';
import { eligibility } from '../cec/workflow';
import { enrolled } from '../features/enrollment-gate';
import { jiraBinding } from '../office/project-bindings';
import type { Coordinator } from '../scheduling/coordination';
import type { Ticket } from '../../src/shared';

export async function readJiraTriageMatch(execute: Coordinator['execute'], binding: ReturnType<typeof jiraBinding>, match: IntakeMatch & { key: string }) {
    const [live] = await enumerateIntakeList(execute, binding, match) ?? await enumerateIntakeBoard(execute, binding, match);
    if (!live || !/^[1-9][0-9]*$/.test(live.issueId ?? '') || match.issueId && live.issueId !== match.issueId) return;
    const exact = await jira(execute, binding, ['get', live.key, '--fields', 'status,assignee,issuetype,summary'], true);
    const saved = Array.isArray(exact) && exact.length === 1 ? exact[0] : undefined;
    if (saved?.key === live.key && saved.id === live.issueId && saved.assignee?.accountId === match.assignee &&
        saved.status?.name === match.status.name && saved.status.id === match.status.id &&
        saved.issuetype?.subtask === false && saved.issuetype.name === live.type && live.type !== 'Epic') return live;
}

export async function triageJira(coordinator: Coordinator) {
    const { store, state, execute, engine } = coordinator;
    const settings = state.triage;
    if (!settings?.enabled || store.state.draining || store.state.paused) return;
    const binding = jiraBinding(store.project);
    const status = binding.statuses.intake.find(value => value.name === 'To Do');
    if (!status) throw new Error('Jira triage has no verified To Do status');
    const read = async (match: IntakeMatch) => await enumerateIntakeList(execute, binding, match) ??
        await enumerateIntakeBoard(execute, binding, match);
    const intake = await read({ assignee: settings.assignee, status });
    const current = () => store.state.coordination?.triage === settings && settings.enabled && !store.state.paused && !store.state.draining;
    let queued = 0, owned = 0, waiting = 0;
    for (const issue of intake) {
        if (!current()) break;
        if (store.state.deliveryQueue?.some(request => request.key === issue.key) ||
            store.state.tickets.some(ticket => ticket.key === issue.key && ticket.pilot)) {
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
                const queue = store.state.deliveryQueue ??= [];
                const existing = store.state.tickets.find(ticket => ticket.key === live.key);
                if (!current() || existing?.pilot || queue.some(request => request.key === live.key)) return;
                const at = store.clock.now().toISOString();
                const ticket: Ticket = existing ?? { ...live, stage: 'mailbox', activity: 'waiting', blocker: '', runId: '',
                    attempt: 0, commit: '', branch: '', worktree: '', previewUrl: '', prId: 0, results: {}, findings: [],
                    evidence: [], pilot: false, observedAt: at };
                if (existing) applyIntakeObservation(ticket, live as Ticket, at);
                else store.state.tickets.push(ticket);
                if (enrolled(store, live.key)) { waiting++; return; }
                engine.requestDelivery(live.key, 'start-pilot', status.name, {
                    automatic: true, triage: { generation: settings.generation, assignee: settings.assignee, statusId: status.id },
                });
                queued++;
            });
        } catch {
            waiting++;
        }
    }
    if (queued || waiting)
        store.emit('triage-batch', `${intake.length} eligible · ${queued} queued · ${owned} already underway · ${waiting} waiting`, 'pm');
}
