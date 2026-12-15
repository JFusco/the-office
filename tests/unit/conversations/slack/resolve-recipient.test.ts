import { expect, test } from 'vitest';
import { resolveRecipient } from '../../../../server/conversations/slack/resolve-recipient';
import { directory, listing, person } from './directory-fixture';

const request = { identity: 'acct', email: person.Email, mappings: '', workspace: 'Fixture', bindings: [] };
const other = { ...person, 'User ID': 'U456', 'Real Name': 'Another Person', Username: 'other', 'Display Name': 'Other', Email: 'other@example.invalid' };
const result = { targetId: 'U123', targetName: person['Real Name'], workspaceId: 'T123' };
test('first contact, exact provider email or explicit Slack name and email', async () => {
    for (const input of [request, ...['Person Fixture', 'person', 'PF', person.Email].map(name => ({ ...request, email: '', mappings: 'acct = ' + name }))])
        await expect(resolveRecipient(input, directory([other, person]))).resolves.toEqual(result);
});
test('direct workspace proof still requires consistent confirmed same-user history', async () => {
    const conflicting = { targetId: 'U123', workspaceId: 'T999', confirmedAt: '2026-12-01T10:00Z' };
    const matching = { ...conflicting, workspaceId: 'T123' };
    await expect(resolveRecipient({ ...request, bindings: [conflicting] }, directory())).rejects.toThrow('conflicting');
    await expect(resolveRecipient({ ...request, bindings: [matching, conflicting] }, directory())).rejects.toThrow('conflicting');
    const irrelevant = [{ ...conflicting, targetId: 'U456' }, { ...conflicting, confirmedAt: '' }];
    await expect(resolveRecipient({ ...request, bindings: [...irrelevant, matching] }, directory())).resolves.toEqual(result);
});
test('separate provider and mapping searches cannot select different accounts', async () => {
    const reads = directory([person, other]);
    const queries: string[] = [];
    reads.search = async query => { queries.push(query); return listing([query === person.Email ? 'U123' : 'U456']); };
    await expect(resolveRecipient({ ...request, mappings: 'acct = Other' }, reads)).rejects.toThrow('conflicts');
    expect(queries).toEqual(['Other', person.Email]);
});
test('missing, ambiguous or malformed evidence never selects a substitute', async () => {
    for (const mappings of ['acct = Unlisted', 'acct = ', 'acct = person\nacct = Other', 'acct = PF = person'])
        await expect(resolveRecipient({ ...request, mappings }, directory())).rejects.toThrow();
    await expect(resolveRecipient({ ...request, email: '' }, directory())).rejects.toThrow();
    await expect(resolveRecipient(request, directory([person, { ...other, Email: person.Email }]))).rejects.toThrow();
    await expect(resolveRecipient({ ...request, mappings: 'acct = PF' }, directory([person, { ...other, 'Display Name': 'PF' }]))).rejects.toThrow();
    await expect(resolveRecipient(request, directory([other]))).rejects.toThrow();
});
test('reject unsafe profiles and incomplete membership evidence', async () => {
    for (const [key, value] of [['Restricted', 'Yes'], ['Bot', 'Yes'], ['Bot', ''], ['External', 'Yes'], ['Shared', 'Yes'],
        ['Deleted', 'Yes'], ['Active', 'No'], ['Email Verified', 'No'], ['Organization Name', 'Other'], ['Workspace ID', 'T999']])
        await expect(resolveRecipient(request, directory([{ ...person, [key]: value }]))).rejects.toThrow();
});
test('only a same-user confirmed binding can fill the workspace gap after email and organization match', async () => {
    const { 'Workspace ID': _, ...native } = person;
    const binding = { targetId: 'U123', workspaceId: 'T123', confirmedAt: '2026-12-01T10:00Z' };
    const bound = { ...request, bindings: [binding] };
    await expect(resolveRecipient(bound, directory([native]))).resolves.toEqual({ ...result, needsBinding: true });
    for (const bindings of [[], [{ ...binding, targetId: 'U456' }], [{ ...binding, confirmedAt: '' }], [binding, { ...binding, workspaceId: 'T9' }]])
        await expect(resolveRecipient({ ...request, bindings }, directory([native]))).rejects.toThrow();
    await expect(resolveRecipient({ ...bound, mappings: 'acct = PF', email: '' }, directory([native]))).rejects.toThrow();
    await expect(resolveRecipient(bound, directory([{ ...native, 'Organization Name': 'Other' }]))).rejects.toThrow();
    await expect(resolveRecipient(bound, directory([{ ...person, 'Workspace ID': 'T9' }]))).rejects.toThrow();
});
