import { z } from 'zod';
import type { Store } from '../../store/store';
import type { command } from '../../workers/process';
import { GitHubOperations } from '../../github/github-operations';
import { githubNodeId } from './policy';

export const cmsIssueOwner = z.object({
    login: z.string().regex(/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?(?![\s\S])/),
    id: z.number().int().positive(),
    node_id: githubNodeId,
    type: z.literal('User'),
});

export async function readCmsIssueOwner(store: Store, selection: { issueNumber: number; issueNode: string }, execute: typeof command) {
    // The exact issue reader performs only a GET here. Bind its host independently of shell configuration.
    const reader = new GitHubOperations(store, async (program, args, options) => {
        const stdoutLimit = 256 * 1024;
        const response = await execute(program, [...args, '--hostname', 'github.com'], { ...options, probeGitHubQuota: false, stdoutLimit });
        if (Buffer.byteLength(response) > stdoutLimit) throw new Error('Oversized CMS issue response');
        return response;
    });
    const issue = await reader.issue(selection.issueNumber);
    if (issue.state !== 'open' || issue.node_id !== selection.issueNode || !Array.isArray(issue.assignees) || issue.assignees.length !== 1) return;
    const owner = cmsIssueOwner.safeParse(issue.assignees[0]);
    if (owner.success) return owner.data;
}
