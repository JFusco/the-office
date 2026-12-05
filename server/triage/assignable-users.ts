import { jiraBinding } from '../office/project-bindings';
import { jiraAccount } from '../jira-azure/parking/jira-account';
import { jiraCredential } from '../jira-azure/parking/jira-credential';
import { jiraRest } from '../jira-azure/parking/jira-rest';
import { assignableUsers } from '../github/identity/assignable-users';
import type { Store } from '../store/store';
import type { command } from '../workers/process';

export async function triageAssignableUsers(store: Store, execute: typeof command, check: () => void, accountId?: string) {
    if (store.project.provider === 'github') {
        const { logins, selected } = await assignableUsers(store, execute, check);
        return { selected: store.state.coordination?.triage?.assignee ?? selected, users: logins.map(value => ({ value, label: value })) };
    }
    const binding = jiraBinding(store.project);
    const credential = await jiraCredential(execute, binding.credentialAccount);
    if (await jiraAccount(execute, binding, credential) !== binding.account) throw new Error('Jira credential does not match the configured account');
    const parameter = new URLSearchParams({ project: binding.projectKey, maxResults: '1000', ...(accountId ? { accountId } : {}) });
    const data: unknown = JSON.parse(await jiraRest(execute, binding, credential, { method: 'GET', path: 'user/assignable/search?' + parameter }));
    if (!Array.isArray(data) || data.length >= 1000) throw new Error('Jira assignable-user search is incomplete');
    const users = data.filter(user => user?.active === true && user.accountType === 'atlassian' &&
        typeof user.accountId === 'string' && user.accountId && typeof user.displayName === 'string')
        .map(user => ({ value: user.accountId as string, label: user.displayName as string }));
    return { selected: store.state.coordination?.triage?.assignee ?? binding.account, users };
}
