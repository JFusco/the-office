import { expect, test, vi } from 'vitest';
import { readEvidence } from '../../../../server/overlord/investigation/read-evidence';
import { leads } from '../../../../server/overlord/investigation/sources';
import { stopped } from '../recovery-fixture';

test('live evidence binds to the saved project and job. No model-provided URL or write', async () => {
    const { store, blocked, commit } = stopped();
    blocked[0].work.kind = 'delivery';
    store.state.coordination = { jobs: [{ id: blocked[0].work.id, head: commit, key: 'GH-12', pr: 18 }] } as never;
    const lead = leads(store, blocked, [], () => 'unknown')[0];
    const read = vi.fn(async () => 'evidence');
    await expect(readEvidence(store, lead, 'pr', read)).resolves.toBe('evidence');
    expect(read).toHaveBeenCalledWith('gh', ['api', '--method', 'GET', 'repos/fixture/project/pulls/18'], expect.objectContaining({ readOnly: true }));
    await expect(readEvidence(store, lead, 'pr --method POST', read)).rejects.toThrow();
    expect(read).toHaveBeenCalledTimes(1);
});

test('Jira history and changes use the full candidate without exposing GitHub reads', async () => {
    const { store, blocked } = stopped();
    const commit = '9'.repeat(40);
    store.state.tickets = [{ key: 'ABC-10', runId: 'pilot', commit }] as never;
    blocked[0].work = { projectId: store.project.id, kind: 'delivery', id: 'ticket:ABC-10' };
    const lead = leads(store, blocked, [], () => 'unknown')[0];
    const read = vi.fn(async () => 'evidence');
    for (const query of ['history', 'changes'])
        await expect(readEvidence(store, lead, query, read)).resolves.toBe('evidence');
    expect(read).toHaveBeenNthCalledWith(1, 'git', ['--no-pager', 'log', '-20', '--format=%h %s', commit, '--'], expect.anything());
    expect(read).toHaveBeenNthCalledWith(2, 'git', ['--no-pager', 'show', '--no-textconv', '--no-ext-diff', '--stat', commit, '--'], expect.anything());
    await expect(readEvidence(store, lead, 'checks', read)).rejects.toThrow('No GitHub job');
    expect(read).toHaveBeenCalledTimes(2);
});
