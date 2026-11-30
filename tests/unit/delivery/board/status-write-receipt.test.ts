import { afterEach, expect, test } from 'vitest';
import { verifyStatusWrite, writeStatusWithReceipt } from '../../../../server/delivery/board/status-write-receipt';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';

afterEach(cleanupFakes);

const target = { project: 'project', item: 'issue-card', field: 'status', option: 'review' };
const mutationId = 'review-move-fixture';

test('binds the Status revision in the same mutation and compares it to a separate read', async () => {
    const f = fakeGitHub(5);
    const receipt = await writeStatusWithReceipt(f.store, f.execute, target, mutationId);
    expect(f.state.mutations).toHaveLength(1);
    expect(JSON.parse(f.state.mutations[0].args[0])).toEqual({ ...target, mutation: mutationId });
    expect(receipt).toEqual({ mutation: mutationId, item: 'issue-card', field: 'status', option: 'review',
        revision: JSON.stringify(['value-issue-card', f.state.cards[0].editedAt]) });
    await expect(verifyStatusWrite(f.store, f.execute, target, receipt)).resolves.toBe(true);
    f.state.cards[0].editedAt = '2026-12-01T00:00:00Z';
    await expect(verifyStatusWrite(f.store, f.execute, target, receipt)).resolves.toBe(false);
    expect(f.state.mutations).toHaveLength(1);
});

test.each(['wrong item', 'wrong field', 'wrong option', 'invalid timestamp', 'ambiguous field'] as const)('refuses a mutation response with %s', async reason => {
    const f = fakeGitHub(5);
    await expect(writeStatusWithReceipt(f.store, async (program, args, options) => {
        const raw = await f.execute(program, args, options), response = JSON.parse(raw);
        const item = response.data.updateProjectV2ItemFieldValue.projectV2Item;
        const [value] = item.fieldValues.nodes;
        if (reason === 'wrong item') item.id = 'another-item';
        if (reason === 'wrong field') value.field.id = 'another-field';
        if (reason === 'wrong option') value.optionId = 'ready';
        if (reason === 'invalid timestamp') value.updatedAt = null;
        if (reason === 'ambiguous field') item.fieldValues.nodes.push({ ...value });
        return JSON.stringify(response);
    }, target, mutationId)).rejects.toThrow();
    expect(f.state.mutations).toHaveLength(1);
});
