import { harperHandoff } from '../knowledge/blocker-followups';
import { canFileGithubIssue } from '../github/github-context';
import type { Store } from '../store/store';
import type { Role, TeamMessage } from '../../src/shared';

/**
 * Whether a conversation follow-up runs read-only (reader profile, read-only sandbox). The worker runs it this way, and
 * the pump reads the same answer back from the reply: a read-only run's receipts are reads, never writes to reconcile.
 * A Jira/Azure ticket that does not exist stops the follow-up before it runs, so the message's ticket key decides.
 */
export function followupReadOnly(store: Store, role: Role, message: TeamMessage, brief = ''): boolean {
    if (brief || harperHandoff(store, message) || role === 'it' || role === 'knowledge' || role === 'cto') return true;
    if (store.project.provider === 'github') return !canFileGithubIssue(role, message, brief);
    return role !== 'pm' || !message.ticket;
}
