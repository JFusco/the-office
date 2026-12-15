import { expect, test } from 'vitest';
import { readProfile, searchIds, workspaceId } from '../../../../server/conversations/slack/directory-evidence';
import { listing, person, profile, workspaces } from './directory-fixture';

test('workspace identity requires one exact name in a complete response', () => {
    expect(workspaceId(workspaces, ' fixture ')).toBe('T123');
    expect(workspaceId({ ...workspaces, teams: [...workspaces.teams, { name: 'Other', id: 'T999' }] }, 'Fixture')).toBe('T123');
    for (const changes of [{ ok: false }, { teams: [...workspaces.teams, ...workspaces.teams] },
        { teams: [...workspaces.teams, { name: 'Other', id: 'T123' }] },
        { response_metadata: { next_cursor: 'more' } }, { teams: [{ name: 'Fixture', id: 'C123' }] }])
        expect(() => workspaceId({ ...workspaces, ...changes }, 'Fixture')).toThrow();
});
test('search pages must account for every unique ID in order', () => {
    const pair = listing(['U1', 'U2']);
    expect(searchIds(pair)).toEqual(['U1', 'U2']);
    for (const response of [
        { ...pair, results: pair.results.replace('User ID: U2\n\n---', '\n---\nUser ID: U2') },
        { ...pair, results: pair.results.replace('User ID: U1', 'User ID: U1\n  User ID: U3') },
        { ...pair, results: pair.results.replace('User ID: U2', '').replace('User ID: U1', 'User ID: U1\nUser ID: U2') },
        { ...pair, results: 'User ID: U1\n' + pair.results.replace('User ID: U1', '') },
        listing(['U1', 'U1']), listing(['T1']), { ...pair, pagination_info: 'More' },
        { ...pair, results: pair.results.replace('2 of 2', '1 of 2') }, { ...pair, results: pair.results + '\nUser ID: U3' },
        { ...pair, results: pair.results.replace('2 results', '3 results') }, { results: '' }])
        expect(() => searchIds(response)).toThrow();
});
test('detailed native profile without workspace stays unbound and conflicting or injected fields stop the read', () => {
    const { 'Workspace ID': _, ...native } = person;
    const response = profile({ ...native, Pronouns: '', Title: '', Phone: '', Status: ' ', Timezone: 'America/New_York', Admin: 'No', Owner: 'No' });
    expect(readProfile(response, 'U123')).toMatchObject({ workspace: '', eligible: true });
    expect(() => readProfile(response, 'U9')).toThrow();
    for (const extra of ['Email: example', 'Team ID: T888', 'Unknown: yes', 'Real Name: Another', 'unexpected'])
        expect(() => readProfile({ result: profile(person).result + '\n' + extra }, 'U123')).toThrow();
});
