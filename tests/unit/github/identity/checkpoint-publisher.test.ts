import { expect, test } from 'vitest';
import { join } from 'node:path';
import { Store } from '../../../../server/store/store';
import { bindGitHubIdentity, privateIdentity } from '../../../../server/github/identity/identity-runtime';
import { bindCheckpointPublisher, checkpointPublisher, checkpointRoutes } from '../../../../server/github/identity/checkpoint-publisher';
import { promoteRoute } from '../../../../server/github/identity/route-activation';
import { project } from '../../../../server/overlord/read-checkpoint';
import { actions, trialFixture } from '../../overlord/trial-fixture';

test('a project id, ordinary runtime or other database cannot claim the standalone inventory', () => {
    const f = trialFixture(), { store, issuer, config, dir } = f.access;
    expect(checkpointPublisher(store, 'push')).toBe(false);
    bindGitHubIdentity(store, { config: () => config, tokens: () => issuer });
    expect(checkpointPublisher(store, 'push')).toBe(false);
    const other = new Store(join(dir, 'other.sqlite'), project, dir);
    try { expect(() => bindCheckpointPublisher(other, dir, () => config, issuer)).toThrow(); }
    finally { other.close(); }
    store.project = { ...project };
    expect(() => bindCheckpointPublisher(store, dir, () => config, issuer)).toThrow();
});

test('generic fixture rebinding restores the shared publisher refusal even on the same database and proof', async () => {
    const f = trialFixture(), { store, issuer, config } = f.access;
    const trial = f.runtime(), action = actions[0];
    const runtime = privateIdentity(store);
    for (const key of ['config', 'tokens', 'operatorLogin'] as const)
        expect(Reflect.set(runtime, key, () => undefined)).toBe(false);
    expect(Reflect.set(checkpointRoutes, 0, 'comment')).toBe(false);
    expect(checkpointPublisher(store, 'issue-create')).toBe(true);
    expect(checkpointPublisher(store, 'comment')).toBe(false);
    const { beforeDigest } = await trial.preview('proof', action);
    await trial.qualify('proof', action, beforeDigest);
    bindGitHubIdentity(store, { config: () => config, tokens: () => issuer });
    expect(checkpointPublisher(store, 'issue-create')).toBe(false);
    expect(() => trial.promote('proof')).toThrow();
    expect(promoteRoute(store, config, 'issue-create', { mode: 'office-app', proofEffectIds: ['proof'] }))
        .toMatchObject({ ok: false, reason: expect.stringContaining('without the checked claim') });
});
