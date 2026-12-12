import { expect, test } from 'vitest';
import { privateIdentity } from '../../../server/github/identity/identity-runtime';
import { routeState } from '../../../server/github/identity/route-activation';
import { repairAction } from '../../../server/overlord/repair-action';
import { repairWriter } from '../../../server/overlord/repair-activation';
import { project } from '../../../server/overlord/read-checkpoint';
import { APP } from '../github/identity/support/route-fixture';
import { actions, trialFixture } from './trial-fixture';

test('revocation holds publication and a new generation requires a different supervised change and predecessor', async () => {
    const f = trialFixture(), trial = f.runtime(), first = actions[1];
    if (first.kind !== 'push') throw Error('Missing push fixture');
    const repository = f.access.config.repositories[project.id];
    const firstHook = repository.pushHooks![0], nextHook = 'e'.repeat(64);
    const { beforeDigest } = await trial.preview('first', first);
    await trial.qualify('first', first, beforeDigest);
    trial.promote('first');
    f.releases.enabled = false;
    expect(trial.revoke('first').activation).toBe('revoked');
    expect(() => trial.promote('first')).toThrow();
    const revoked = f.access.store.getEffect('first');
    expect(() => repairWriter(f.access.store, APP, privateIdentity(f.access.store).config()!, repairAction(first), 'next')).toThrow();
    f.releases.enabled = true;
    repository.pushHooks = [nextHook];
    const restored = f.reopen(), { store } = f.access;
    await expect(restored.preview('second', first)).rejects.toThrow();
    const next = { ...first, branch: 'codex/24-later-approved-change', head: 'f'.repeat(40) };
    const after = await restored.preview('second', next);
    expect(after.revokes).toBe('first');
    await expect(restored.qualify('second', next, after.beforeDigest)).rejects.toThrow();
    await restored.qualify('second', next, after.beforeDigest, after.revokes);
    const second = store.getEffect('second')!;
    expect(second.expectedState).toMatchObject({ pushHook: nextHook });
    store.putEffect({ ...second, expectedState: { ...second.expectedState as object, pushHook: firstHook } });
    expect(() => restored.promote('second')).toThrow();
    expect(routeState(store, 'push').kind).toBe('revoked');
    store.putEffect(second);
    expect(restored.promote('second').activation).toBe('active');
    expect(() => restored.revoke('first')).toThrow();
    expect(store.getEffect('first')).toEqual(revoked);
    expect(store.getEffect('second')?.activation?.predecessor).toBe('first');
    f.reopen();
    const live = f.access.store;
    expect(repairWriter(live, APP, privateIdentity(live).config()!, repairAction(next), 'next').grant)
        .toEqual({ kind: 'activation', activationEffectId: 'second' });
});

test('rechecking a damaged trial aborts promotion and preserves ordinary App qualification', async () => {
    const f = trialFixture(), trial = f.runtime(), action = actions[1], { store } = f.access;
    const { beforeDigest } = await trial.preview('proof', action);
    await trial.qualify('proof', action, beforeDigest);
    store.updateEffect('proof', 'verified', row => { row.qualification!.transition = 'push:' + 'f'.repeat(40); });
    expect(() => trial.promote('proof')).toThrow();
    expect(routeState(store, 'push').kind).toBe('never-activated');
});

test('a previously prepared intent still needs the exact approved action and pre-state', async () => {
    const f = trialFixture(), trial = f.runtime(), action = actions[3];
    const { beforeDigest } = await trial.preview('ready', action);
    f.provider.credentialCheck.mockRejectedValueOnce(new Error('preflight halted'));
    await expect(trial.qualify('ready', action, beforeDigest)).rejects.toThrow();
    const row = f.access.store.getEffect('ready')!;
    expect(row.dispatchedAt).toBe('');
    // Crash fixture at the durable prepare boundary, before credential validation or a dispatch claim.
    f.access.store.putEffect({ ...row, status: 'prepared', error: '' });
    const reopened = f.reopen();
    await expect(reopened.qualify('ready', actions[4], beforeDigest)).rejects.toThrow();
    await expect(reopened.qualify('ready', action, '0'.repeat(64))).rejects.toThrow();
    await expect(reopened.qualify('ready', action, beforeDigest)).resolves.toMatchObject({ status: 'verified' });
    expect(f.provider.dispatch).toHaveBeenCalledTimes(1);
});

test('replacing the configured account or repository never changes a saved trial route', async () => {
    const f = trialFixture(), trial = f.runtime(), action = actions[2];
    const { beforeDigest } = await trial.preview('pr', action);
    f.access.bot.repositoryId++;
    expect(() => f.runtime()).toThrow();
    await expect(trial.qualify('pr', action, beforeDigest)).rejects.toThrow();
    expect(f.token).not.toHaveBeenCalled();
});
