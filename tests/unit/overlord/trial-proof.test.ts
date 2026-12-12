import { expect, test } from 'vitest';
import { trialAction, trialBefore, trialReceipt } from '../../../server/overlord/trial-proof';
import { APP, SYNTHETIC_TOKEN } from '../github/identity/support/route-fixture';
import { actions, preState, receipt } from './trial-fixture';

test('raw GitHub response fields and credential-shaped inputs cannot enter a trial receipt or approved action', () => {
    for (const action of actions) {
        expect(() => trialReceipt(action, { ...receipt(action), response: SYNTHETIC_TOKEN })).toThrow();
        expect(() => trialReceipt(action, { record: 'https://github.com/Other/repo/issues/1' })).toThrow();
        expect(() => trialBefore(APP, action, { ...preState(action), repositoryId: APP.repositoryId + 1 })).toThrow();
    }
    expect(() => trialAction('id', { kind: 'issue', title: 'A proposal', body: SYNTHETIC_TOKEN, labels: ['bug'] })).toThrow();
    expect(() => trialAction(SYNTHETIC_TOKEN, actions[0])).toThrow();
});

test('merge proof requires the exact PR, head, base and successful run identity', () => {
    const merge = actions[4];
    for (const patch of [{ pr: 12 }, { head: 'f'.repeat(40) }, { base: 'a'.repeat(40) }, { attempt: 0 },
        { draft: true }, { qualityRun: undefined }, { unexpected: 'value' }])
        expect(() => trialBefore(APP, merge, { ...preState(merge), ...patch })).toThrow();
});
