import { expect, test } from 'vitest';
import { projectById } from '../../../../server/office/projects';
import { providerEmail } from '../../../../server/conversations/slack/provider-email';
import { person, provider } from './directory-fixture';

const control = { signal: new AbortController().signal, onSpawn: () => {} };
const notice = { identity: 'assignee', key: 'CEC-100' };
test.each(['brain', 'cec'])('requires a current provider identity and tolerates missing mail for a mapping on %s', async project => {
    const read = (body: object) => providerEmail(projectById(project), notice, async () => JSON.stringify(body), control);
    expect(await providerEmail(projectById(project), notice, provider(), control)).toBe(person.Email);
    expect(await providerEmail(projectById(project), notice, provider(null), control)).toBe('');
    await expect(read({ login: 'elsewhere', data: [{ key: notice.key, assignee: { accountId: 'elsewhere' } }] })).rejects.toThrow();
    await expect(read({ login: notice.identity, email: 'invalid', data: [{ key: 'other', reporter: { accountId: notice.identity } }] })).rejects.toThrow();
});
test('conflicting addresses for the same Jira account cannot establish identity', async () => {
    const accountId = notice.identity;
    await expect(providerEmail(projectById('cec'), notice, async () => JSON.stringify({ data: [{
        key: notice.key, assignee: { accountId, emailAddress: person.Email }, reporter: { accountId, emailAddress: 'different@example.invalid' },
    }] }), control)).rejects.toThrow('conflicting');
});

test('Jira refresh requires one matching issue in each supported response shape', async () => {
    const issue = { key: notice.key, assignee: { accountId: notice.identity, emailAddress: person.Email } };
    const read = (body: object) => providerEmail(projectById('cec'), notice, async () => JSON.stringify(body), control);
    for (const data of [[issue], issue, { items: [issue] }]) {
        await expect(read({ data })).resolves.toBe(person.Email);
        await expect(read({ ok: true, data })).resolves.toBe(person.Email);
        await expect(read({ ok: false, data })).rejects.toThrow('Incomplete Jira notice identity');
    }
    for (const data of [[], [issue, issue], { items: [] }, { items: [issue, issue] }, { items: issue },
        { ...issue, key: 'other' }, { items: [{ ...issue, assignee: { ...issue.assignee, accountId: 'other' } }] }])
        await expect(read({ data })).rejects.toThrow();
});
