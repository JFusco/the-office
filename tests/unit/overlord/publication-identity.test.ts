import { chmodSync } from 'node:fs';
import { expect, test } from 'vitest';
import { approvedBot } from '../../../server/overlord/automated-publication';
import { publicationIdentity, publicationRoutes } from '../../../server/overlord/publication-identity';
import { repairAction } from '../../../server/overlord/repair-action';
import { APP } from '../github/identity/support/route-fixture';
import { publicationFixture } from './publication-fixture';

test('only the approved bot and unchanged private checkpoint can supply a publication identity', async () => {
    const { input, execute, token, config, save, file } = await publicationFixture('issue');
    const { data, repositoryId, hook, store, action } = input;
    expect(approvedBot(data, repositoryId, hook)).toEqual(APP);
    const identity = publicationIdentity(store, data, repositoryId, hook, execute);
    identity.check(repairAction(action));
    expect(publicationRoutes(store, data, APP, input)).toEqual(new Set(['issue']));
    identity.check(repairAction(action));
    config.botId = 5;
    save();
    expect(publicationRoutes(store, data, APP, input).size).toBe(0);
    expect(() => identity.check(repairAction(action))).toThrow();
    expect(() => approvedBot(data, repositoryId, 'invalid')).toThrow();
    chmodSync(file, 0o644);
    expect(() => approvedBot(data, repositoryId, hook)).toThrow();
    expect(token).not.toHaveBeenCalled();
});

test('a different Store cannot inherit the checkpoint approval', async () => {
    const { input, execute, remote } = await publicationFixture('merge');
    expect(publicationRoutes(remote.store, input.data, APP, input).size).toBe(0);
    expect(() => publicationIdentity(remote.store, input.data, input.repositoryId, input.hook, execute)).toThrow();
});

test('a changed push hook removes push qualification without reading a credential', async () => {
    const { input, token } = await publicationFixture('push');
    expect(publicationRoutes(input.store, input.data, APP, input)).toEqual(new Set(['push']));
    expect(publicationRoutes(input.store, input.data, APP, { ...input, hook: '0'.repeat(64) }).size).toBe(0);
    expect(token).not.toHaveBeenCalled();
});
