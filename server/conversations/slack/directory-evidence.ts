import { z } from 'zod';

const teams = z.object({
    ok: z.literal(true),
    teams: z.array(z.object({ name: z.string(), id: z.string().regex(/^T[A-Z0-9]+$/) })),
    response_metadata: z.object({ next_cursor: z.literal('') }),
});
export const normalize = (value: string) => value.trim().toLowerCase();
export function workspaceId(response: unknown, workspace: string) {
    const list = teams.safeParse(response);
    if (!list.success) throw new Error('Incomplete Slack workspace list.');
    const name = normalize(workspace);
    const matches = list.data.teams.filter(team => normalize(team.name) === name);
    if (!name || matches.length !== 1) throw new Error('Missing or ambiguous Slack workspace.');
    const { id } = matches[0];
    if (list.data.teams.some(team => team.id === id && normalize(team.name) !== name))
        throw new Error('Conflicting Slack workspace names for the configured workspace.');
    return id;
}

const search = z.object({ results: z.string(), pagination_info: z.string() });
/** Validate counts, order and IDs before checking *every* returned profile. */
export function searchIds(response: unknown): string[] {
    const parsed = search.safeParse(response);
    const invalid = new Error('Incomplete or unsupported Slack search results.');
    if (!parsed.success || parsed.data.pagination_info.trim() !== 'End of results - No more pages available.') throw invalid;
    const lines = parsed.data.results.replaceAll('\r\n', '\n').split('\n');
    const headers = lines.filter(line => line.startsWith('## '));
    const count = Number(headers[0]?.match(/^## Users \((\d+) results?\)$/)?.[1]);
    if (headers.length !== 1 || !Number.isInteger(count) || count > 20) throw invalid;
    const ids: string[] = [];
    let record = 0, inUsers = false, inRecord = false;
    for (const line of lines) {
        if (line === headers[0]) inUsers = true;
        if (line.startsWith('### ')) {
            if (!inUsers || ids.length !== record || line !== '### Result ' + (record + 1) + ' of ' + count) throw invalid;
            record++;
            inRecord = true;
        } else if (line.trim() === '---') {
            inRecord = false;
        } else if (/^User\s+ID\b/i.test(line.trimStart())) {
            if (!inRecord || !line.startsWith('User ID:')) throw invalid;
            const id = line.slice('User ID:'.length).trim();
            if (record !== ids.length + 1 || !/^U[A-Z0-9]+$/.test(id) || ids.includes(id)) throw invalid;
            ids.push(id);
        }
    }
    if (record !== count || ids.length !== count) throw invalid;
    return ids;
}

const profile = z.object({ result: z.string() });
/** Detailed native profiles are labelled text. Reject duplicate, novel or malformed fields. */
const labels = new Set(['User ID', 'Username', 'Display Name', 'Real Name', 'Pronouns', 'Title', 'Email',
    'Organization Name', 'Phone', 'Status', 'Timezone', 'Admin', 'Owner', 'Bot', 'Restricted', 'Workspace ID',
    'Team ID', 'Active', 'Deleted', 'External', 'Shared', 'Email Verified']);
export function readProfile(response: unknown, id: string) {
    const parsed = profile.safeParse(response);
    const invalid = new Error('Incomplete or conflicting Slack profile.');
    if (!parsed.success) throw invalid;
    const fields = new Map<string, string>();
    for (const line of parsed.data.result.trim().split(/\r?\n/)) {
        const key = line.slice(0, line.indexOf(':'));
        if (!line.includes(':') || !labels.has(key) || fields.has(key)) throw invalid;
        fields.set(key, line.slice(key.length + 1).trim());
    }
    const value = (key: string, fallback = '') => fields.get(key) ?? fallback;
    const names = ['Real Name', 'Display Name', 'Username'].map(key => value(key)).filter(Boolean);
    if (value('User ID') !== id || !/^U[A-Z0-9]+$/.test(id) || !names.length || !value('Organization Name')) throw invalid;
    const workspace = value('Workspace ID', value('Team ID'));
    if (value('Team ID', workspace) !== workspace || (fields.has('Workspace ID') || fields.has('Team ID')) && !/^T[A-Z0-9]+$/.test(workspace)) throw invalid;
    const eligible = value('Bot') === 'No' && value('Restricted') === 'No' && value('Active', 'Yes') === 'Yes' &&
        ['Deleted', 'External', 'Shared'].every(key => value(key, 'No') === 'No');
    return { id, names, email: normalize(value('Email')), organization: normalize(value('Organization Name')),
        workspace, eligible, emailVerified: value('Email Verified', 'Yes') === 'Yes' };
}
