import type { DirectoryConnection, DirectoryReads } from '../../../../server/conversations/slack/directory-connection';

export const person = { 'User ID': 'U123', 'Real Name': 'Person Fixture', 'Display Name': 'PF', Username: 'person',
    Email: 'person@example.invalid', 'Organization Name': 'Fixture', Bot: 'No', Restricted: 'No', 'Workspace ID': 'T123' };
export const workspaces = { ok: true, teams: [{ name: 'Fixture', id: 'T123' }], response_metadata: { next_cursor: '' } };
export const listing = (ids: string[]) => ({
    results: ['# Search Results for: ', '', '## Users (' + ids.length + ' results)',
        ...ids.map((id, i) => ['### Result ' + (i + 1) + ' of ' + ids.length, 'Name: Example', 'User ID: ' + id, '', '---'].join('\n'))].join('\n'),
    pagination_info: 'End of results - No more pages available.\n',
});
export const profile = (fields: Record<string, string>) => ({ result: Object.entries(fields).map(([k, v]) => k + ': ' + v).join('\n') });
export function directory(profiles: Record<string, string>[] = [person]): DirectoryReads {
    return {
        workspaces: async () => workspaces,
        search: async () => listing(profiles.map(p => p['User ID'])),
        profile: async id => profile(profiles.find(p => p['User ID'] === id)!),
    };
}
export const connected: DirectoryConnection = async (_, run) => run(directory());

export function provider(email: string | null = person.Email) {
    return async (program: string, args: string[]) => JSON.stringify(program === 'gh' ? { login: 'assignee', email } :
        { data: [{ key: args[3], assignee: { accountId: 'assignee', emailAddress: email } }] });
}
