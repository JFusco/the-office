import { expect, test } from 'vitest';
import { historicalLinkEdit } from '../../../../../server/delivery/intake/dependency-bots/historical-link-edit';
import { changeDigest } from '../../../../../server/github/identity/write-boundary';
import { digest } from '../../../../../server/store/readback-evidence';
import type { Store } from '../../../../../server/store/store';
import type { EffectIntent } from '../../../../../src/shared';

const old = 'a'.repeat(40), current = 'b'.repeat(40);
const binding = { adoption: 'record', number: 17, issue: 18, node: 'node', current, branch: 'renovate/package' };
const repository = 'owner/repo', url = 'https://github.com/owner/repo/pull/17';
const bot = { __typename: 'Bot', login: 'pin-courier', databaseId: 351979519 };
const operator = { __typename: 'User', login: 'JFusco', databaseId: 12 };
const time = (s: number) => new Date(Date.UTC(2026, 1, 2, 3, 4, s)).toISOString();
const page = <T>(nodes: T[]) => ({ nodes, totalCount: nodes.length, pageInfo: { hasNextPage: false } });
function fixture() {
    const edits = page([
        { id: 'replacement', editedAt: time(6), deletedAt: null, diff: 'new', editor: bot },
        { id: 'write', editedAt: time(4), deletedAt: null, diff: 'Closes #18\n\nold', editor: { ...operator } },
        { id: 'original', editedAt: time(2), deletedAt: null, diff: 'old', editor: bot },
    ]);
    const events = page([
        { __typename: 'HeadRefForcePushedEvent', id: 'first', createdAt: time(1), beforeCommit: { oid: 'c'.repeat(40) }, afterCommit: { oid: old } },
        { __typename: 'HeadRefForcePushedEvent', id: 'last', createdAt: time(5), beforeCommit: { oid: old }, afterCommit: { oid: current } },
    ]);
    const pr = { id: 'node', number: 17, url, state: 'OPEN', headRefOid: current, headRefName: binding.branch, baseRefName: 'main',
        body: 'new', lastEditedAt: time(6), includesCreatedEdit: true, userContentEdits: edits, timelineItems: events };
    const key = 'pr-body:17:' + old + ':body-' + digest({ id: 'node', body: 'old', editedAt: time(2), editor: bot });
    const op = { id: 'harness:record:' + key, operation: 'github-pr-body', payload: { issue: 18 }, target: url };
    const effect = { ...op, attemptId: 'record', work: { projectId: 'project', kind: 'delivery', id: 'record' },
        authorization: 'office-harness', expectedState: { key }, status: 'uncertain', receipt: null, error: 'timeout',
        dispatchedAt: time(3), writer: { principal: 'operator', login: operator.login, repository, projectId: 'project', operation: 'pr-edit',
            grant: { kind: 'operator' }, binding: { adapter: op.operation, target: url, expectedDigest: changeDigest(op) } } } as EffectIntent;
    const store = { project: { id: 'project', target: 'main', repository, repo: '/fixture' },
        getEffect: (id: string) => id === effect.id ? effect : undefined } as Store;
    const execute = async () => JSON.stringify({ data: { viewer: operator, repository: { nameWithOwner: repository, pullRequest: pr } } });
    return { effect, edits, events, pr, read: () => historicalLinkEdit(store, execute, effect, binding) };
}

test('an exact overwritten edit proves only the historical write and does not retain the description', async () => {
    const result = await fixture().read();
    expect(result).toMatchObject({ kind: 'historical-body-edit', editId: 'write', historicalHead: old });
    expect(result).not.toHaveProperty('head');
    expect(result).not.toHaveProperty('issue');
    expect(JSON.stringify(result)).not.toContain('Closes');
});

test('the bot may overwrite text before the next force push', async () => {
    const { events, read } = fixture();
    events.nodes[1].createdAt = time(7);
    expect(await read()).toMatchObject({ kind: 'historical-body-edit', historicalHead: old });
});

test.each(['human-overwrite', 'identical-overwrite', 'unordered', 'tied', 'edit-tie', 'return', 'actor', 'writer', 'target',
    'digest', 'text', 'deleted', 'page', 'missing', 'unbound', 'late', 'stale-dispatch', 'overlap', 'new-head', 'branch', 'edited'])(
    'ambiguous %s evidence never settles a write', async reason => {
        const { effect, edits, events, pr, read } = fixture();
        if (reason === 'human-overwrite') edits.nodes[0].editor = { ...operator };
        if (reason === 'identical-overwrite') pr.body = edits.nodes[0].diff = edits.nodes[1].diff;
        if (reason === 'unordered') events.nodes.reverse();
        if (reason === 'tied') events.nodes[1].createdAt = time(6);
        if (reason === 'edit-tie') pr.lastEditedAt = edits.nodes[0].editedAt = time(4);
        if (reason === 'return') {
            events.nodes.push({ ...events.nodes[0], id: 'return', createdAt: time(8) });
            events.totalCount++;
        }
        if (reason === 'actor') edits.nodes[1].editor.databaseId++;
        if (reason === 'writer') effect.writer!.login = 'someone-else';
        if (reason === 'target') effect.target += '0';
        if (reason === 'digest') edits.nodes[2].diff += ' ';
        if (reason === 'text') edits.nodes[1].diff += ' ';
        if (reason === 'deleted') Object.assign(edits.nodes[1], { deletedAt: time(9) });
        if (reason === 'page') edits.pageInfo.hasNextPage = true;
        if (reason === 'missing') events.totalCount++;
        if (reason === 'unbound') events.nodes[1].beforeCommit.oid = current;
        if (reason === 'late') effect.dispatchedAt = time(8);
        if (reason === 'stale-dispatch') {
            edits.nodes[1].editedAt = time(64);
            events.nodes[1].createdAt = time(65);
            pr.lastEditedAt = edits.nodes[0].editedAt = time(66);
        }
        if (reason === 'overlap') events.nodes[1].createdAt = time(4);
        if (reason === 'new-head') pr.headRefOid = old;
        if (reason === 'branch') pr.headRefName = 'foreign';
        if (reason === 'edited') pr.body += 'changed';
        expect(await read()).toBeUndefined();
    });
