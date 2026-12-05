import type { JiraBinding } from '../office/project-bindings-config';
import type { Execute } from './parking/jira-transport';
import { jiraCredential } from './parking/jira-credential';
import { jiraAccount } from './parking/jira-account';
import { jiraRest } from './parking/jira-rest';
import type { Intake, IntakeMatch } from './intake-enumeration';

/** Fixture-only reader. Verify the exact Jira binding, endpoints, pagination and membership against the provider before enabling it. */
export async function enumerateIntakeBoard(execute: Execute, binding: JiraBinding, match?: IntakeMatch): Promise<Intake[]> {
    const credential = await jiraCredential(execute, binding.credentialAccount);
    if (await jiraAccount(execute, binding, credential) !== binding.account)
        throw new Error('Jira board reader does not match the configured credential account');
    const get = async (prefix: 'agile/1.0' | 'software/1.0', path: string) => JSON.parse(await jiraRest(
        execute, binding, credential, { method: 'GET', prefix, path: `board/${binding.board}${path}` }));
    const board = await get('agile/1.0', '/configuration');
    if (Number(board?.id) !== binding.board || !board?.filter?.id) throw new Error('Jira board configuration could not be verified');

    const assignee = match?.assignee ?? binding.account;
    const statuses = match ? [match.status] : binding.statuses.intake;
    const jql = `project = ${binding.projectKey} AND assignee = ${JSON.stringify(assignee)} AND status IN (${statuses.map(status => JSON.stringify(status.id)).join(',')}) AND issuetype NOT IN subTaskIssueTypes()` +
        (match?.key ? ` AND key = ${JSON.stringify(match.key)}` : '') + ' ORDER BY priority DESC, created ASC';
    const matches = new Map<string, Intake>();
    for (const scope of ['issue', 'backlog']) {
        let token = '';
        const cursors = new Set<string>(), keys = new Set<string>();
        do {
            const query = new URLSearchParams({ jql, maxResults: '100', fields: 'summary,status,issuetype,assignee,updated,priority',
                ...(token ? { nextPageToken: token } : {}), ...(match?.issueId ? { reconcileIssues: match.issueId } : {}) });
            const page = await get('software/1.0', `/${scope}?${query}`);
            if (!Array.isArray(page?.issues) || page.issues.length > 100 ||
                (page.nextPageToken !== undefined && typeof page.nextPageToken !== 'string') ||
                page.isLast !== true && !page.nextPageToken || page.isLast === true && page.nextPageToken)
                throw new Error('Jira board pagination is incomplete');
            for (const issue of page.issues) {
                const fields = issue?.fields, status = fields?.status, type = fields?.issuetype;
                if (!new RegExp(`^${binding.projectKey}-[1-9][0-9]*$`).test(issue?.key) ||
                    !/^[1-9][0-9]*$/.test(issue?.id) || keys.has(issue.key) ||
                    match?.key && issue.key !== match.key || match?.issueId && issue.id !== match.issueId ||
                    !fields?.summary || !type?.name || type.subtask !== false || fields.assignee?.accountId !== assignee ||
                    !statuses.some(value => value.name === status?.name && value.id === status?.id))
                    throw new Error('Jira board returned incomplete or conflicting issue evidence');
                keys.add(issue.key);
                const row = { key: issue.key, issueId: issue.id, summary: fields.summary, status: status.name, statusId: status.id,
                    type: type.name, subtask: false, assignee, boardMember: true, updated: fields.updated ?? '',
                    ...(Object.hasOwn(fields, 'priority') && { priority: fields.priority?.name }), url: `${binding.site}/browse/${issue.key}` };
                const prior = matches.get(issue.key);
                if (prior && JSON.stringify(row) !== JSON.stringify(prior)) throw new Error('Jira board and backlog disagree about an issue');
                matches.set(issue.key, row);
            }
            token = page.nextPageToken || '';
            if (token && (cursors.has(token) || cursors.size >= 20)) throw new Error('Jira board pagination did not advance');
            cursors.add(token);
        } while (token);
    }
    return [...matches.values()];
}
