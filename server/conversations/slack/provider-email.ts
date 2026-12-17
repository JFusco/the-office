import { z } from 'zod';
import type { MergeNotice, OfficeProject } from '../../../src/shared';
import type { HarnessControl } from '../../delivery/harness/harness-work';
import { twgConnection } from '../../jira-azure/twg-connection';
import { jiraIssueRows } from '../../jira-azure/parking/jira-issue';
import { jiraBinding } from '../../office/project-bindings';
import { CommandFailure, type command } from '../../workers/process';

const address = z.string().trim().regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/).nullish();
const github = z.object({ login: z.string(), email: address });
const user = z.object({ accountId: z.string(), emailAddress: address }).nullish();
const issue = z.object({ key: z.string(), assignee: user, reporter: user });
const jira = z.object({
    ok: z.literal(true).optional(),
    error: z.literal(false).nullish(),
    data: z.unknown().transform(jiraIssueRows).pipe(z.array(issue).length(1)),
});

/** Never treat the address saved on a queued notice as current evidence. */
export async function providerEmail(project: OfficeProject, notice: Pick<MergeNotice, 'identity' | 'key'>,
    execute: typeof command, control: HarnessControl) {
    const options = { ...control, timeout: 60000, readOnly: true };
    if (project.provider === 'github') {
        const raw = await runIdentityCommand(execute, 'gh', ['api', 'users/' + encodeURIComponent(notice.identity)], { ...options, cwd: project.repo });
        const account = github.safeParse(parse(raw));
        if (!account.success || account.data.login.toLowerCase() !== notice.identity.toLowerCase())
            throw new Error('GitHub recipient identity changed or is incomplete.');
        return account.data.email || '';
    }
    const raw = await runIdentityCommand(execute, 'twg', ['jira', 'workitem', 'get', notice.key, '--fields', 'assignee,reporter',
        ...twgConnection(jiraBinding(project)), '-o', 'json', '--output-summary', 'none'], options);
    const response = jira.safeParse(parse(raw));
    if (!response.success || response.data.data[0].key !== notice.key) throw new Error('Incomplete Jira notice identity.');
    const [ticket] = response.data.data;
    const people = [ticket.assignee, ticket.reporter].filter(p => p?.accountId === notice.identity);
    const emails = new Set(people.map(p => p?.emailAddress?.toLowerCase() || ''));
    if (emails.size !== 1) throw new Error('Jira recipient identity changed or is conflicting.');
    return [...emails][0];
}

async function runIdentityCommand(execute: typeof command, ...args: Parameters<typeof command>) {
    try {
        return await execute(...args);
    } catch (error) {
        if (error instanceof CommandFailure) {
            const reason = error.code ?? error.category;
            throw new CommandFailure(`Provider identity read failed (${reason}).`, error.category, error.dispatched, error.code);
        }
        throw new Error('Provider identity command could not run.');
    }
}

function parse(raw: string): unknown {
    try { return JSON.parse(raw); } catch { throw new Error('Invalid provider identity response.'); }
}
