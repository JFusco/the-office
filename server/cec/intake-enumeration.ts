import { jiraResponse, type Execute } from './parking/jira-transport';
import { projectListScope } from './intake-scope';
import type { JiraBinding } from '../office/project-bindings-config';
import type { Ticket } from '../../src/shared';

const PAGE = 100, MAX_PAGES = 20;
export type Intake = { issueId?: string } & Pick<Ticket, 'key' | 'summary' | 'type' | 'status' | 'statusId' | 'assignee' | 'subtask' | 'boardMember' | 'url' | 'updated' | 'priority'>;
export type IntakeMatch = { assignee: string; status: { name: string; id: string }; key?: string; issueId?: string };
const text = (value: unknown) => typeof value === 'string' ? value : '';

/**
 * Every eligible parent ticket in the configured project list, read by the harness itself. Null when the
 * intake source is the board, which the harness does not enumerate.
 *
 * TWG marks a further page with a cursor and marks the last page with nothing at all, so the end of a
 * read cannot be told from a marker. The list is read in key order instead, each page asking for keys
 * after the last one, until a page comes back empty: an explicit end. A page whose keys repeat, fail to
 * advance, or belong to another project, an item assigned to someone else, or an empty page after one
 * that said more would follow, means the read is not the list that was asked for, and the whole read is
 * refused. The tickets are returned in the list's own pickup order, highest priority first and oldest
 * first within a priority, as Jira orders them.
 */
export async function enumerateIntakeList(execute: Execute, binding: JiraBinding, match?: IntakeMatch): Promise<Intake[] | null> {
    const list = projectListScope(binding);
    if (!list) return null;
    const statuses = (match ? [match.status] : binding.statuses.intake).map(status => JSON.stringify(status.name)).join(', ');
    const assignee = match?.assignee ?? binding.account;
    const selected = match ? `project = ${binding.projectKey} AND assignee = ${JSON.stringify(assignee)}` : list.jql;
    const keyClause = match?.key ? ` AND key = ${JSON.stringify(match.key)}` : '';
    const scope = `${selected} AND status IN (${statuses}) AND issuetype NOT IN subTaskIssueTypes()${keyClause}`;
    const read = (jql: string, fields: string) => jiraResponse(execute, binding, ['query', '--jql', jql, '--fields', fields, '--first', String(PAGE)], true);
    const tickets: Intake[] = [];
    let last = 0, more = false;
    for (let page = 0; page < MAX_PAGES; page++) {
        const response = await read(`${scope}${last ? ` AND key > "${binding.projectKey}-${last}"` : ''} ORDER BY key ASC`, match ? 'summary,status,issuetype,assignee,updated,priority' : 'summary,status,issuetype,assignee,updated');
        const issues = response?.data?.issues;
        if (!Array.isArray(issues) || issues.length > PAGE) throw new Error('Jira intake list page was incomplete');
        if (!issues.length) {
            // The page before said more followed: an empty answer now is a key Jira no longer resolves here, not the end.
            if (more) throw new Error('Jira intake list ended after a page that said more followed');
            return !match && tickets.length > 1 ? inPickupOrder(tickets, (await read(`${scope} ORDER BY priority DESC, created ASC`, 'summary'))?.data?.issues) : tickets;
        }
        more = response.pageInfo?.hasNextPage === true;
        for (const issue of issues) {
            const ticketKey = new RegExp(`^${binding.projectKey}-([1-9][0-9]*)$`).exec(text(issue?.key)), number = Number(ticketKey?.[1]);
            if (!ticketKey || number <= last) throw new Error('Jira intake list did not advance in key order');
            const status = issue.status, type = issue.issuetype, assignee = text(issue.assignee?.accountId);
            if (assignee !== (match?.assignee ?? binding.account) || !text(status?.name) || !text(status?.id) || !text(type?.name) || typeof type.subtask !== 'boolean' || !text(issue.summary))
                throw new Error(`Jira intake list returned ${issue.key} without the fields that decide eligibility, or assigned to someone else`);
            if (match && (match.key && issue.key !== match.key || status.name !== match.status.name ||
                status.id !== match.status.id || type.subtask)) throw new Error('Jira returned a ticket outside the exact triage match');
            last = number;
            tickets.push({ key: issue.key, ...(match && { issueId: text(issue.id), ...(Object.hasOwn(issue, 'priority') && { priority: text(issue.priority?.name) || undefined }) }), summary: issue.summary, type: type.name, status: status.name, statusId: status.id, assignee, subtask: type.subtask,
                boardMember: true, url: `${binding.site}/browse/${issue.key}`, updated: text(issue.updated) });
        }
    }
    throw new Error('Jira intake list exceeded the bounded read');
}

/**
 * The complete set in Jira's own pickup order. The ordered read only supplies positions; a ticket it does
 * not return (beyond its first page) keeps its place after the ones it does, in key order.
 */
function inPickupOrder(tickets: Intake[], ordered: unknown): Intake[] {
    if (!Array.isArray(ordered)) throw new Error('Jira intake list order was incomplete');
    const position = new Map(ordered.map((issue, index) => [text(issue?.key), index]));
    return tickets.map((ticket, index) => ({ ticket, at: position.get(ticket.key) ?? ordered.length + index })).sort((a, b) => a.at - b.at).map(entry => entry.ticket);
}
