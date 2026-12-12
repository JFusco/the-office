import { chmodSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { base, branch, providerFixture } from './trial-provider-fixture';

test('an existing branch or changed push destination blocks dispatch', async () => {
    const f = await providerFixture('push');
    const key = 'git/matching-refs/heads/' + branch;
    f.data[key] = [{ ref: 'refs/heads/' + branch }];
    await expect(f.qualify()).rejects.toThrow();
    f.data[key] = [];
    const main = f.data['git/ref/heads/main'];
    main.object.sha = 'invalid';
    await expect(f.qualify()).rejects.toThrow();
    main.object.sha = base;
    const { beforeDigest } = await f.trial.preview(f.id, f.action);
    main.object.sha = 'e'.repeat(40);
    await expect(f.trial.qualify(f.id, f.action, beforeDigest)).rejects.toThrow();
    expect(f.store.getEffect(f.id)).toBeUndefined();
    main.object.sha = base;
    f.state.remote = 'https://github.com/another/repository';
    await expect(f.qualify()).rejects.toThrow();
    expect(f.writes).toEqual([]);

    const preflight = await providerFixture('push');
    preflight.state.onToken = () => { preflight.data['git/ref/heads/main'].object.sha = 'e'.repeat(40); };
    await expect(preflight.qualify()).rejects.toThrow();
    expect(preflight.store.getEffect(preflight.id)).toMatchObject({ status: 'rejected', dispatchedAt: '' });
    expect(preflight.writes).toHaveLength(0);
});

test('the approved executable hook and final admission are required before Git starts', async () => {
    const f = await providerFixture('push');
    chmodSync(join(f.store.dataRoot, 'hooks/pre-push'), 0o600);
    await expect(f.qualify()).rejects.toThrow();
    expect(f.writes).toEqual([]);
    for (const hold of [true, false]) {
        const push = await providerFixture('push');
        let hookReads = 0;
        push.state.onGitRead = args => {
            expect(push.store.getEffect(push.id)).toMatchObject({ status: 'prepared', dispatchedAt: '' });
            if (args[0] === 'rev-parse' && ++hookReads === 2 && hold) push.state.enabled = false;
        };
        if (hold) {
            await expect(push.qualify()).rejects.toThrow();
            expect(push.store.getEffect(push.id)).toMatchObject({ status: 'rejected', dispatchedAt: '' });
            expect(push.writes).toHaveLength(0);
        } else {
            await expect(push.qualify()).resolves.toMatchObject({ status: 'verified' });
            expect(push.writes).toHaveLength(1);
        }
        expect(hookReads).toBe(2);
    }
});

test('a matching commit cannot replace a unique new-ref event by this bot', async () => {
    const f = await providerFixture('push');
    f.state.lose = true;
    await expect(f.qualify()).rejects.toThrow();
    const key = 'activity?ref=' + encodeURIComponent(f.activity.ref) + '&per_page=100';
    for (const rows of [[], [f.activity, f.activity], ...[
        { actor: { ...f.actor, id: 1 } }, { before: '1'.repeat(40) }, { ref: 'refs/heads/main' },
        { activity_type: 'force_push' }, { after: 'f'.repeat(40) }, { timestamp: '2026-11-20T12:00:00Z' },
    ].map(change => [{ ...f.activity, ...change }])]) {
        f.data[key] = [rows];
        await expect(f.trial.reconcile(f.id)).rejects.toThrow();
    }
    expect(f.writes).toHaveLength(1);
});
