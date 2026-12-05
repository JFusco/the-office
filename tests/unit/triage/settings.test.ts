import { afterEach, expect, test } from 'vitest';
import { configureTriage } from '../../../server/triage/configure';
import { cleanupFakes, fakeGitHub } from '../delivery/support/fake-github';
import { Coordinator } from '../../../server/scheduling/coordination';
import type { command } from '../../../server/workers/process';

afterEach(cleanupFakes);

test('a local disable wins against a pending lookup and persists through restart', async () => {
    const f = fakeGitHub(101, { onDisk: true });
    let finish!: (response: string) => void;
    let readStarted!: () => void;
    const read = new Promise<void>(resolve => { readStarted = resolve; });
    const execute: typeof command = async () => {
        readStarted();
        return new Promise<string>(resolve => { finish = resolve; });
    };
    const coordinator = new Coordinator(f.store, f.engine, execute);
    coordinator.initializeTriage();
    const pending = configureTriage(coordinator, { enabled: true, assignee: 'new-owner' }, () => {});
    await read;
    expect(await configureTriage(coordinator, { enabled: false }, () => {})).toEqual({ enabled: false, assignee: 'JFusco', generation: 2 });
    finish(JSON.stringify({ data: { repository: { nameWithOwner: f.store.project.repository,
        assignableUsers: { nodes: [{ __typename: 'User', login: 'new-owner' }], pageInfo: { hasNextPage: false } } } } }));
    await expect(pending).rejects.toThrow('settings changed');
    const reopened = f.reopen(), restored = new Coordinator(reopened.store, reopened.engine, execute);
    restored.initializeTriage();
    expect(restored.state.triage).toEqual({ enabled: false, assignee: 'JFusco', generation: 2 });
    expect(restored.state.backgroundActivatedAt).toBeNull();
});
