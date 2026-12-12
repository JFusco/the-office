import { expect, test } from 'vitest';
import { appCredential, operatorRollbackCredential } from '../../../server/github/identity/child-credentials';
import { withWriteCredential } from '../../../server/github/identity/write-credential-scope';
import { APP, SYNTHETIC_TOKEN } from '../github/identity/support/route-fixture';
import { actions, providerFixture, repo } from './trial-provider-fixture';

test('operator reads require the stored operator and the configured repository ID', async () => {
    const f = await providerFixture('ready');
    f.data.user.login = 'another';
    await expect(f.qualify()).rejects.toThrow();
    f.data.user.login = 'JFusco';
    f.data['repos/' + repo].id++;
    await expect(f.qualify()).rejects.toThrow();
    expect(f.writes).toEqual([]);
});

test('no ambient, operator, wrong-installation, changed or unchecked send can reach a subprocess', async () => {
    const { action, provider, writes } = await providerFixture('merge');
    await provider.preState(action);
    await expect(provider.dispatch(action)).rejects.toThrow();
    for (const credential of [operatorRollbackCredential(), appCredential(APP.installationId + 1, SYNTHETIC_TOKEN)]) {
        await withWriteCredential(credential, async () => {
            await expect(provider.credentialCheck(action)).rejects.toThrow();
            await expect(provider.dispatch(action)).rejects.toThrow();
        });
    }
    await withWriteCredential(appCredential(APP.installationId, SYNTHETIC_TOKEN), async () => {
        await expect(provider.dispatch(action)).rejects.toThrow();
        await provider.credentialCheck(action);
        await expect(provider.dispatch(actions.ready)).rejects.toThrow();
        await expect(provider.dispatch(action)).rejects.toThrow();
    });
    expect(writes).toEqual([]);
});
