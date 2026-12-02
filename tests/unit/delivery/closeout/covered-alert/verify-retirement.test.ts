import { afterEach, expect, test } from 'vitest';
import { resolve } from 'node:path';
import { cleanupFakes } from '../../support/fake-github';
import { verifyRetirement } from '../../../../../server/delivery/closeout/covered-alert/verify-retirement';
import { providerFixture } from './provider-fixture';
afterEach(cleanupFakes);
test('reconciliation re-reads persisted identity, PM, outbox and provider receipts without dispatch', async () => {
    const f = providerFixture();
    f.assess();
    await f.poll();
    const { store } = f.reopen();
    const read = () => verifyRetirement(resolve(f.root, 'office.sqlite'), f.store.project, f.job.id, f.execute);
    expect(await read()).toMatchObject({ pm: 'delivery:' + f.job.id, outbox: 'ticket-job:' + f.job.id, closed: 302 });
    const binding = store.state.coordination!.alertIssues![0].covered!;
    const assessment = binding.retired!.assessment!;
    delete binding.retired!.assessment;
    store.save();
    await expect(read()).rejects.toThrow(/assessment differs/);
    binding.retired!.assessment = { ...assessment, assessor: 'different-assessor' };
    store.save();
    await expect(read()).rejects.toThrow(/assessment differs/);
    binding.retired!.assessment = assessment;
    const issueNode = binding.issueNode;
    binding.issueNode = 'I_different';
    store.save();
    await expect(read()).rejects.toThrow(/persisted closeout/);
    binding.issueNode = issueNode;
    store.save();
    for (const key of ['close-comment', 'close']) {
        const effect = store.getEffect('harness:' + f.record.id + ':' + key)!;
        store.putEffect({ ...effect, target: store.project.repository + '#999' });
        await expect(read()).rejects.toThrow(/verified original close Effect/);
        store.putEffect(effect);
    }
    expect(await read()).toMatchObject({ comment: 301, closed: 302 });
    f.issue.state = 'open';
    await expect(read()).rejects.toThrow();
    expect(f.writes).toEqual(['note', 'close']);
});
