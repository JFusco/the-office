import type { AssignedIssue } from '../../src/shared';
import { jiraBinding } from '../office/project-bindings';
import { jiraResponse } from '../jira-azure/parking/jira-transport';
import type { Coordinator } from '../scheduling/coordination';

export function jiraAssignmentOwners(store: Coordinator['store']) {
    return new Set([jiraBinding(store.project).account, store.state.coordination?.triage?.assignee,
        ...(store.state.deliveryQueue ?? []).map(request => request.triage?.assignee)].filter((owner): owner is string => !!owner));
}

/** Keep ongoing work visible under its saved owner even when a different human is selected for new tickets. */
export async function readJiraAssignments(coordinator: Coordinator): Promise<AssignedIssue[]> {
    const { store, execute } = coordinator, jira = jiraBinding(store.project);
    const owners = jiraAssignmentOwners(store);
    const scope = `project = ${jira.projectKey} AND assignee IN (${[...owners].map(owner => JSON.stringify(owner)).join(',')}) AND resolution = Unresolved`;
    const result: AssignedIssue[] = [];
    let last = 0, more = false;
    for (let index = 0; index < 20; index++) {
        const cursor = last ? ` AND key > "${jira.projectKey}-${last}"` : '';
        const page = await jiraResponse(execute, jira, ['query', '--jql', scope + cursor + ' ORDER BY key ASC',
            '--fields', 'summary,status,assignee,updated,issuetype,priority', '--first', '100'], true);
        const rows = page.data?.issues;
        const marker = page.pageInfo?.hasNextPage;
        if (!Array.isArray(rows) || rows.length > 100 || marker !== undefined && typeof marker !== 'boolean')
            throw new Error('Jira assignment page is incomplete');
        if (!rows.length) {
            if (more || page.pageInfo?.hasNextPage === true) throw new Error('Jira assignment page ended before its continuation');
            return result;
        }
        more = page.pageInfo?.hasNextPage === true;
        for (const issue of rows) {
            const sequence = Number(new RegExp(`^${jira.projectKey}-([1-9][0-9]*)$`).exec(issue?.key)?.[1]);
            if (!Number.isSafeInteger(sequence) || sequence <= last || !owners.has(issue.assignee?.accountId) ||
                !issue.status?.id || !issue.status?.name || typeof issue.issuetype?.subtask !== 'boolean')
                throw new Error('Jira assignment page did not prove ordered ticket identities');
            last = sequence;
            if (issue.issuetype.subtask) continue;
            result.push({ key: issue.key, summary: issue.summary, url: `${jira.site}/browse/${issue.key}`,
                assignee: issue.assignee.accountId, status: issue.status.name, statusId: issue.status.id,
                updated: issue.updated, type: issue.issuetype.name, subtask: false, ...(Object.hasOwn(issue, 'priority') && { priority: issue.priority?.name }) });
        }
    }
    throw new Error('Jira assignment inventory exceeded the bounded read');
}
