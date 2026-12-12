import { expect, test } from 'vitest';
import { privateIdentity } from '../../../server/github/identity/identity-runtime';
import { currentPrincipal } from '../../../server/github/identity/write-credential-scope';
import { repairAction } from '../../../server/overlord/repair-action';
import { repairWriter } from '../../../server/overlord/repair-activation';
import { APP, SYNTHETIC_TOKEN } from '../github/identity/support/route-fixture';
import { actions, preState, receipt, trialFixture } from './trial-fixture';

test('the five routes qualify and activate individually on a standalone checkpoint across restart', async () => {
    const f = trialFixture(), trial = f.runtime();
    for (const action of actions) {
        const id = 'trial-' + action.kind, route = repairAction(action);
        const preview = await trial.preview(id, action);
        const result = await trial.qualify(id, action, preview.beforeDigest);
        expect(result).toMatchObject({ id, status: 'verified', operation: route.route.operation, receipt: receipt(action),
            activation: 'never-activated', qualification: { actor: { id: APP.botId, login: APP.botLogin } } });
        const row = f.access.store.getEffect(id)!;
        expect(row.expectedState).toMatchObject({ before: preState(action) });
        expect(row.writer).toMatchObject({ principal: 'app', repositoryId: APP.repositoryId, grant: { kind: 'trial' },
            binding: { beforeDigest: preview.beforeDigest, expectedDigest: preview.expectedDigest } });
        expect(JSON.stringify(row)).not.toContain(SYNTHETIC_TOKEN);
        expect(trial.promote(id)).toMatchObject({ activation: 'active', activationId: id });
        expect(trial.promote(id)).toEqual(trial.inspect(id));
        await expect(trial.qualify(id, action, preview.beforeDigest)).rejects.toThrow();
    }
    expect(f.provider.dispatch).toHaveBeenCalledTimes(5);
    expect(f.principals).toEqual(Array(15).fill('app:' + APP.installationId));
    f.reopen();
    const { store } = f.access;
    for (const action of actions) {
        const config = privateIdentity(store).config()!;
        expect(repairWriter(store, APP, config, repairAction(action), 'next').grant).toEqual({
            kind: 'activation', activationEffectId: 'trial-' + action.kind,
        });
    }
});

test('an attempted write can only reconcile with the original App after restart, including while paused', async () => {
    const f = trialFixture(), trial = f.runtime(), action = actions[0], id = 'sent';
    const { beforeDigest } = await trial.preview(id, action);
    f.provider.dispatch.mockImplementationOnce(async () => {
        f.principals.push(currentPrincipal());
        throw new Error(SYNTHETIC_TOKEN);
    });
    await expect(trial.qualify(id, action, beforeDigest)).rejects.toThrow();
    expect(trial.inspect(id).status).toBe('uncertain');
    expect(JSON.stringify(f.access.store.getEffect(id))).not.toContain(SYNTHETIC_TOKEN);
    const restored = f.reopen();
    await expect(restored.qualify(id, action, beforeDigest)).rejects.toThrow();
    await expect(restored.qualify('other', action, beforeDigest)).rejects.toThrow();
    f.releases.enabled = false;
    expect(() => restored.revoke(id)).toThrow();
    expect(restored.inspect(id).status).toBe('uncertain');
    await expect(restored.reconcile(id)).resolves.toMatchObject({ status: 'verified', receipt: receipt(action) });
    await restored.reconcile(id);
    expect(f.provider.dispatch).toHaveBeenCalledTimes(1);
    expect(f.provider.readBack).toHaveBeenCalledTimes(1);
    expect(f.principals).toEqual(Array(3).fill('app:' + APP.installationId));
    expect(f.token).toHaveBeenCalledTimes(2);
    expect(() => restored.promote(id)).toThrow();
});

test('preview needs no claim, lost ownership rejects before sending and a changed pre-state fails closed', async () => {
    const f = trialFixture(), trial = f.runtime(), action = actions[4];
    f.releases.current = false;
    const { beforeDigest } = await trial.preview('a', action);
    await expect(trial.qualify('a', action, beforeDigest)).rejects.toThrow();
    f.releases.current = true;
    f.provider.preState.mockResolvedValueOnce({ ...preState(action), qualityRun: 999 });
    await expect(trial.qualify('a', action, beforeDigest)).rejects.toThrow();
    expect(f.token).not.toHaveBeenCalled();
    f.provider.credentialCheck.mockImplementationOnce(async () => { f.releases.current = false; });
    await expect(trial.qualify('a', action, beforeDigest)).rejects.toThrow();
    expect(f.access.store.getEffect('a')).toMatchObject({ status: 'rejected', dispatchedAt: '' });
    expect(f.provider.dispatch).not.toHaveBeenCalled();
});

test('a changed actor or intent prevents settlement and never repeats the operation', async () => {
    const f = trialFixture(), trial = f.runtime(), action = actions[3], id = 'ready';
    const { beforeDigest } = await trial.preview(id, action);
    const read = f.provider.readBack.getMockImplementation()!;
    f.provider.readBack.mockImplementationOnce(async (...args) => {
        const answer = await read(...args);
        answer.qualification!.actor.id = APP.botId + 1;
        return answer;
    });
    await expect(trial.qualify(id, action, beforeDigest)).rejects.toThrow();
    expect(trial.inspect(id)).toMatchObject({ status: 'uncertain', qualification: null });
    f.provider.readBack.mockImplementationOnce(async (...args) => {
        const answer = await read(...args);
        f.access.store.updateEffect(id, 'uncertain', row => { row.attemptId = 'other'; });
        return answer;
    });
    await expect(trial.reconcile(id)).rejects.toThrow();
    expect(f.access.store.getEffect(id)?.status).toBe('uncertain');
    expect(f.provider.dispatch).toHaveBeenCalledTimes(1);
});
