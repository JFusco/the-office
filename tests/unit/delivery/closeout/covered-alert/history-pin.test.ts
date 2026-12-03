import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { assertHistoryIdentity, compareFixedAlert, compareHistoryTarget, pinHistory } from '../../../../../server/delivery/closeout/covered-alert/history-pin';
import { providerFixture } from './provider-fixture';

afterEach(cleanupFakes);

test('a pin binds the tracked manifest, advisory, requirement, episode and exact commit type', async () => {
    const f = providerFixture(), { store, record, execute } = f;
    const pin = await pinHistory(store, execute, record);
    expect(pin).toMatchObject({
        oid: f.state.targetTip,
        tracking: { id: record.id, issue: record.issue, alert: record.alert, package: record.package },
        episode: { manifest: 'pnpm-lock.yaml', advisory: 'GHSA-fixture', range: '< 2.0.0', requirement: '1.0.0', fixedAt: f.alert.fixed_at },
    });
    f.alert.dependency.version_requirement = '1.1.0';
    await expect(compareFixedAlert(store, execute, record, pin)).rejects.toThrow(/fixed observation changed/);
    f.history.targetType = 'tag';
    await expect(compareHistoryTarget(store, execute, pin)).rejects.toThrow(/current target commit/);
    f.history.targetType = 'commit';
    f.history.targetRef = 'refs/heads/other';
    await expect(compareHistoryTarget(store, execute, pin)).rejects.toThrow(/current target commit/);
    expect(() => assertHistoryIdentity(store, { ...record, issue: 999 }, pin)).toThrow(/tracked alert changed/);
});

test.each(['../main', 'main.lock', 'main@{1}', ' main', 'main/'])('invalid target %s is rejected before any provider read', async target => {
    const f = providerFixture();
    const store = Object.create(f.store, { project: { value: { ...f.store.project, target } } }) as typeof f.store;
    const execute = async () => { throw new Error('unexpected provider read'); };
    await expect(pinHistory(store, execute, f.record)).rejects.toThrow(/configured repository or target ref/);
});
