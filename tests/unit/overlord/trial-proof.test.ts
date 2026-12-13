import { expect, test } from 'vitest';
import { canonicalDigest } from '../../../server/github/identity/route-entry';
import { trialAction, trialBefore, trialReceipt, trialState } from '../../../server/overlord/trial-proof';
import { APP, SYNTHETIC_TOKEN } from '../github/identity/support/route-fixture';
import { actions, preState, receipt, trialFixture } from './trial-fixture';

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
        { draft: true }, { qualityRun: undefined }, { testedTree: undefined }, { testedCommit: undefined },
        { testedCommit: 'a'.repeat(40) }, { testedCommit: 'b'.repeat(40) }, { unexpected: 'value' }])
        expect(() => trialBefore(APP, merge, { ...preState(merge), ...patch })).toThrow();
});

test('a historical supervised merge retains its original proof without qualifying as a new preview', async () => {
    const f = trialFixture(), trial = f.runtime(), action = actions[4];
    await trial.qualify('legacy', action, (await trial.preview('legacy', action)).beforeDigest);
    const row = structuredClone(f.access.store.getEffect('legacy')!);
    const { before } = row.expectedState as { before: Record<string, unknown> };
    delete before.testedCommit;
    delete before.testedTree;
    expect(() => trialBefore(APP, action, before)).toThrow();
    expect(() => trialState(APP, row, action)).toThrow();
    row.writer!.binding.beforeDigest = canonicalDigest(before);
    expect(() => trialState(APP, row, action)).not.toThrow();
    before.testedCommit = 'd'.repeat(40);
    row.writer!.binding.beforeDigest = canonicalDigest(before);
    expect(() => trialState(APP, row, action)).toThrow();
});
