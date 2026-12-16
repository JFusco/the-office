import { expect, test } from 'vitest';
import { followProduction } from '../../../../server/jira-azure/production/follow-production';
import { promotionLedger } from '../../../../server/jira-azure/production/promotion-intent';
import { promotionEffects, promotions } from './promotion-fixture';

test('overlapping polls with opposite ticket order admit one creation on the original authorization', async () => {
    const { store, first, second, poll, writes } = promotions();
    const initial = poll();
    store.state.tickets.reverse();
    await Promise.all([initial, poll()]);
    expect(writes).toHaveLength(1);
    expect(promotionEffects(store)).toMatchObject([{
        work: { id: first.key }, authorization: first.runId, status: 'verified', receipt: { id: 301 },
    }]);
    expect([first.production?.pr, second.production?.pr]).toEqual([301, 301]);
    expect(store.state.events.filter(e => ['promotion-pr-opened', 'promotion-pr-joined'].includes(e.kind))).toHaveLength(1);
});

test('a prepared creation has a single dispatch claim even when a reordered poll finishes preflight first', async () => {
    const { store, first, io, poll, writes } = promotions();
    const read = io.read;
    let reads = 0, finish!: () => void, prepared!: () => void;
    const ready = new Promise<void>(resolve => { prepared = resolve; });
    io.read = async <T>(args: string[]) => {
        if (args[2] === 'list' && ++reads === 2) {
            prepared();
            await new Promise<void>(resolve => { finish = resolve; });
            return [] as T;
        }
        return read<T>(args);
    };
    const earlier = poll();
    await ready;
    expect(promotionEffects(store)).toMatchObject([{ status: 'prepared' }]);
    store.state.tickets.reverse();
    await poll();
    finish();
    await earlier;
    expect(writes).toHaveLength(1);
    expect(promotionEffects(store)).toMatchObject([{ status: 'verified', work: { id: first.key }, authorization: first.runId }]);
});

test('a refusal is unsent and the three refusals stay spent across ticket reordering', async () => {
    const { store, writes, poll } = promotions();
    store.state.paused = true;
    for (let n = 0; n < 3; n++) { await poll(); store.state.tickets.reverse(); }
    store.state.paused = false;
    await poll();
    expect(promotionEffects(store).map(e => [e.status, e.dispatchedAt])).toEqual(Array(3).fill(['rejected', '']));
    expect(writes).toEqual([]);
});

test('a new promotion requires a later candidate and a confirmed closed PR, even if the open list is empty', async () => {
    const { store, poll, writes, rows, add } = promotions();
    await poll();
    const original = rows.shift()!;
    const later = add('QA-13', 'c');
    await poll();
    expect(writes).toHaveLength(1);
    expect(later.production?.pr).toBeUndefined();
    rows.push({ ...original, status: 'completed' });
    await poll();
    expect(writes).toHaveLength(2);
    expect(later.production?.pr).toBe(302);
    expect(promotionEffects(store).map(e => e.receipt)).toEqual([{ id: 301 }, { id: 302 }]);
});

test('an uncertain writer is exclusive to its repository and exact source and target', async () => {
    const { store, poll, azure, provider, io, writes } = promotions();
    provider.send = async () => { throw new Error('Lost response'); };
    await poll();
    await followProduction(store, { ...azure, repositoryId: 'another-repository' }, io);
    await followProduction(store, { ...azure, production: { ...azure.production!, branch: 'release' } }, io);
    await poll();
    expect(writes.map(args => [args[args.indexOf('--repository') + 1], args[args.indexOf('--target-branch') + 1]]))
        .toEqual([[azure.repositoryId, 'production'], ['another-repository', 'production'], [azure.repositoryId, 'release']]);
    expect(new Set(promotionEffects(store).map(effect => effect.id)).size).toBe(3);
});

test.each([
    ['https://EXAMPLE.invalid/office', 'https://example.invalid/office'],
    ['https://example.invalid/office/', 'https://example.invalid/office'],
])('one original intent survives a change from %s to %s', async (historical, current) => {
    const { store, azure, provider, io, writes, rows, row, first } = promotions();
    const originalBinding = { ...azure, organization: historical }, binding = { ...azure, organization: current };
    expect(promotionLedger(store, binding).next([first]).intent.id)
        .toBe(promotionLedger(store, originalBinding).next([first]).intent.id);
    provider.send = async () => { throw new Error('Lost response'); };
    await followProduction(store, originalBinding, io);
    const [sent] = promotionEffects(store);
    const expectedState = sent.expectedState as Record<string, unknown>;
    store.putEffect({ ...sent, expectedState: { ...expectedState, organization: historical } });

    await followProduction(store, binding, io);
    expect(writes).toHaveLength(1);
    expect(promotionEffects(store)).toMatchObject([{ id: sent.id, status: 'uncertain' }]);
    rows.push(row(601, writes[0]));
    await followProduction(store, binding, io);
    expect(promotionEffects(store)).toMatchObject([{ id: sent.id, status: 'verified', receipt: { id: 601 } }]);
    expect(writes).toHaveLength(1);
});

test('a ticket whose comparison was delayed cannot reopen the same staging revision', async () => {
    const { store, poll, writes, rows, add, first, second, io } = promotions();
    second.commit = first.commit;
    second.results['staging-qa']!.commit = first.commit;
    const read = io.read;
    let stagingReads = 0;
    io.read = async <T>(args: string[]) => {
        if (args.includes('baseVersion=staging') && ++stagingReads === 2) throw new Error('Temporary comparison failure');
        return read<T>(args);
    };
    await poll();
    expect(promotionEffects(store)).toMatchObject([{ payload: { members: [{ key: first.key, commit: first.commit }] } }]);
    expect(second.production?.note).toContain('Temporary comparison failure');
    rows[0].status = 'abandoned';
    await poll();
    await poll();
    expect(stagingReads).toBe(4);
    expect(writes).toHaveLength(1);
    expect(second.production?.pr).toBeUndefined();

    const later = add('QA-13', 'c');
    await poll();
    expect(writes).toHaveLength(2);
    expect(later.production?.pr).toBe(302);
    expect(second.production?.pr).toBeUndefined();
});

test('a lost write retains its scope across GUID spellings and still matches the provider receipt', async () => {
    const { store, azure, provider, io, writes, rows, row, first } = promotions();
    const repositoryId = 'e3d42afd-6fcd-48e6-aeab-c4016eac40a7';
    const lower = { ...azure, repositoryId }, upper = { ...azure, repositoryId: repositoryId.toUpperCase() };
    expect(promotionLedger(store, lower).next([first]).intent.id).toBe(promotionLedger(store, upper).next([first]).intent.id);
    provider.send = async () => { throw new Error('Lost response'); };
    await followProduction(store, upper, io);
    const [sent] = promotionEffects(store);
    store.putEffect({ ...sent, expectedState: { ...sent.expectedState as object, repositoryId: upper.repositoryId } });
    await followProduction(store, lower, io);
    expect(writes).toHaveLength(1);
    expect(promotionEffects(store)).toMatchObject([{ id: sent.id, status: 'uncertain' }]);
    expect(promotionLedger(store, { ...lower, repositoryId: 'e3d42afd-6fcd-48e6-aeab-c4016eac40a8' }).sent).toHaveLength(0);
    rows.push({ ...row(771, writes[0]), repository: { id: repositoryId } });
    await followProduction(store, upper, io);
    expect(promotionEffects(store)).toMatchObject([{ id: sent.id, status: 'verified', receipt: { id: 771 } }]);
    expect(writes).toHaveLength(1);
});
