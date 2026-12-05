import { jiraCollection } from './jira-collection';
import type { JiraBinding } from '../../office/project-bindings-config';
import { jira, type Execute } from './jira-transport';
export { jira, type Execute } from './jira-transport';

export interface LiveIssue { key: string; status: string; assignee: string; updated: string }

export function jiraIssueRows(data: any): any[] {
    if (Array.isArray(data)) return data;
    if (!data || typeof data !== 'object') return [];
    if ('items' in data) return Array.isArray(data.items) ? data.items : [];
    return [data];
}

/** Live status, assignee and update time for one or more issues in a single read. */
export async function readIssues(execute: Execute, binding: JiraBinding, keys: string[]): Promise<LiveIssue[]> {
    if (!keys.length) return [];
    const data = await jira(execute, binding, ['get', ...keys], true);
    const issues = jiraIssueRows(data);
    return issues.map(issue => ({ key: String(issue.key || ''), status: String(issue.status?.name || ''), assignee: String(issue.assignee?.accountId || ''), updated: String(issue.updated || '') }));
}

export async function readIssue(execute: Execute, binding: JiraBinding, key: string): Promise<LiveIssue> {
    const issue = (await readIssues(execute, binding, [key])).find(item => item.key === key);
    if (!issue) throw new Error(`Jira did not return ${key}`);
    return issue;
}

/** The Office account's comment carrying `marker`, read across every page; null only after a complete read. */
export async function findComment(execute: Execute, binding: JiraBinding, key: string, marker: string): Promise<{ id: string } | null> {
    const nodes = await jiraCollection(execute, binding, ['comment', 'query', '--issue-id', key], 'comments');
    const saved = nodes.find(comment => comment.id && comment.author?.accountId === binding.account && JSON.stringify(comment.body ?? '').includes(marker));
    return saved ? { id: String(saved.id) } : null;
}
