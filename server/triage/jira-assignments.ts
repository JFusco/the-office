import type { AssignedIssue } from '../../src/shared';
import { jiraBinding } from '../office/project-bindings';
import { jiraResponse } from '../cec/parking/jira-transport';
import type { Coordinator } from '../scheduling/coordination';

/** Keep ongoing work visible under its saved owner even when a different human is selected for new tickets. */
export async function readJiraAssignments(coordinator: Coordinator): Promise<AssignedIssue[]> {
    const { store, state, execute } = coordinator, jira = jiraBinding(store.project);
    const owners = new Set([jira.account, state.triage?.assignee, ...store.state.deliveryQueue?.map(request => request.triage?.assignee) ?? []].filter(Boolean));
    const scope = `project = ${jira.projectKey} AND assignee IN (${[...owners].map(owner => JSON.stringify(owner)).join(',')}) AND resolution = Unresolved`;
    const result: AssignedIssue[] = [];
    let last = 0;
    for (let index = 0; index < 20; index++) {
        const cursor = last ? ` AND key > "${jira.projectKey}-${last}"` : '';
        const page = await jiraResponse(execute, jira, ['query', '--jql', scope + cursor + ' ORDER BY key ASC',
            '--fields', 'summary,status,assignee,updated,issuetype,priority', '--first', '100'], true);
        const rows = page.data?.issues;
        if (!Array.isArray(rows) || rows.length > 100) throw new Error('Jira assignment page is incomplete');
        if (!rows.length) return result;
        for (const issue of rows) {
            const sequence = Number(new RegExp(`^${jira.projectKey}-([1-9][0-9]*)$`).exec(issue?.key)?.[1]);
            if (!Number.isSafeInteger(sequence) || sequence <= last || !owners.has(issue.assignee?.accountId) ||
                !issue.status?.id || !issue.status?.name || typeof issue.issuetype?.subtask !== 'boolean')
                throw new Error('Jira assignment page did not prove ordered ticket identities');
            last = sequence;
            if (issue.issuetype.subtask) continue;
            result.push({ key: issue.key, summary: issue.summary, url: `${jira.site}/browse/${issue.key}`,
                assignee: issue.assignee.accountId, status: issue.status.name, statusId: issue.status.id,
                updated: issue.updated, type: issue.issuetype.name, subtask: false, priority: issue.priority?.name });
        }
    }
    throw new Error('Jira assignment inventory exceeded the bounded read');
}
