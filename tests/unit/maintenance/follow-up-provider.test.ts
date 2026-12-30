import { expect, test, vi } from 'vitest';
import { followUpReceipt, followUpWrite, readFollowUpObject } from '../../../server/maintenance/follow-up-provider';
import type { command } from '../../../server/workers/process';
import { project, commandFor, comment, card } from './follow-up-fixture';

const stamp = '2026-10-01T10:00:00Z';
const time = { started: Date.parse(stamp), ended: Date.parse(stamp) + 1000 };
const write = followUpWrite(project, commandFor(17))!;
const receipt = comment(17, stamp);
const saved = followUpReceipt(project, write, time, JSON.stringify(receipt))!;

test.each(['repository', 'issue', 'url', 'id', 'account', 'login', 'body', 'edited', 'outside window'])(
    'an exact comment GET cannot verify a changed %s', async field => {
        const row = structuredClone(receipt);
        if (field === 'repository') row.issue_url = row.issue_url.replace(project.repository, 'other/repo');
        if (field === 'issue') row.issue_url += '1';
        if (field === 'url') row.html_url += '1';
        if (field === 'id') row.id++;
        if (field === 'account') row.user.id++;
        if (field === 'login') row.user.login = 'foreign';
        if (field === 'body') row.body += ' ';
        if (field === 'edited') row.updated_at = '2026-10-01T10:00:01Z';
        if (field === 'outside window') row.created_at = row.updated_at = '2026-10-01T09:00:00Z';
        const read = vi.fn<typeof command>(async () => JSON.stringify(row));
        expect(await readFollowUpObject(project, read, write, time, saved).catch(() => false)).toBe(false);
        expect(read).toHaveBeenCalledExactlyOnceWith('gh', ['api', '--hostname', 'github.com', '--method', 'GET',
            'repos/Synthetic/Example/issues/comments/1017'], expect.objectContaining({ readOnly: true, probeGitHubQuota: false }));
    });

test('a command for a foreign or dynamic target never supplies a provider endpoint', () => {
    for (const cmd of [commandFor(17).replace(project.repository, 'other/repo'), commandFor(17) + ' && echo extra',
        commandFor(17).replace('17/comments', '$issue/comments'), commandFor('board') + ' -f item=other',
        commandFor(17).replace('17/comments', '9999999999999999999/comments')]) expect(followUpWrite(project, cmd)).toBeUndefined();
});

test.each(['board', 'field', 'option', 'repository', 'item', 'issue', 'revision', 'partial error', 'empty response'])(
    'a board observation needs the original card, option and revision (%s)', async field => {
        const update = followUpWrite(project, commandFor('board'))!;
        const item = card(stamp);
        const response = { data: { updateProjectV2ItemFieldValue: { clientMutationId: '19', projectV2Item: item } } };
        const original = followUpReceipt(project, update, time, JSON.stringify(response))!;
        if (field === 'board') item.project.url += '1';
        if (field === 'field') item.fieldValueByName.field.id += '1';
        if (field === 'option') item.fieldValueByName.optionId += '1';
        if (field === 'repository') item.content.repository.nameWithOwner = 'other/repo';
        if (field === 'item') item.id += '1';
        if (field === 'issue') item.content.number++;
        if (field === 'revision') item.fieldValueByName.id += '1';
        const read = vi.fn<typeof command>(async () => JSON.stringify(field === 'empty response' ? {} :
            { data: { node: item }, ...(field === 'partial error' ? { errors: [{ message: 'partial' }] } : {}) }));
        expect(await readFollowUpObject(project, read, update, time, original).catch(() => false)).toBe(false);
        const [bin, args, opts] = read.mock.calls[0];
        expect([bin, ...args]).toEqual(['gh', 'api', '--hostname', 'github.com', 'graphql', '--input', '-']);
        expect(opts).toMatchObject({ readOnly: true, probeGitHubQuota: false });
        const input = JSON.parse(String(opts?.input));
        expect(input.variables).toEqual({ item: 'itemId' });
        expect(input.query).toContain('node(id:$item)');
        expect(input.query).not.toMatch(/mutation|updateProject|items\(/);
    });
