import { afterEach, expect, test } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { Store } from '../../../../server/store/store';
import { projectById } from '../../../../server/office/projects';
import { assertDraftLane, draftLaneReceipt } from '../../../../server/delivery/stopped-card/lane-receipt';
import type { Execute } from '../../../../server/delivery/publication/original-git';
import type { EffectIntent, TicketJob } from '../../../../src/shared';
import type { StoppedCard } from '../../../../src/contracts/stopped-card';

const roots: string[] = [], stores: Store[] = [];
afterEach(() => { stores.splice(0).forEach(s => s.close()); roots.splice(0).forEach(r => rmSync(r, { recursive: true, force: true })); });
const route = { project: 'board-1', field: 'status-1', item: 'item-1', source: 'opt-review', block: 'opt-block' };
const updatedAt = '2026-01-01T00:00:00Z', revision = JSON.stringify(['value-1', updatedAt]);

function fixture(phase: StoppedCard['phase'] = 'commented', receipt: unknown = { item: route.item, option: route.block, revision }) {
    const root = mkdtempSync(resolve(tmpdir(), 'office-lane-receipt-'));
    roots.push(root);
    const store = new Store(':memory:', projectById('brain'), root);
    stores.push(store);
    const job = { id: 'job-1', stoppedCard: { id: 'card-1', stop: 'stop-1', stage: 'review', reason: 'Fixture stop',
        repository: store.project.repository, phase, route } } as TicketJob;
    const move: EffectIntent = { id: 'harness:job-1:stopped-card:card-1:block', work: { projectId: store.project.id, kind: 'delivery', id: job.id },
        attemptId: job.id, operation: 'github-project-status', target: route.project + ':' + route.item, authorization: 'office-harness',
        payload: { project: route.project, item: route.item, field: route.field, option: route.block }, expectedState: { key: 'stopped-card:card-1:block' },
        status: 'verified', createdAt: updatedAt, dispatchedAt: updatedAt, verifiedAt: updatedAt, receipt, error: '', elapsedMs: 1 };
    store.putEffect(move);
    return { store, job };
}

const board = (optionId: string, at = updatedAt): Execute => (async () => JSON.stringify({ data: { node: { id: route.item, fieldValues: {
    nodes: [{ id: 'value-1', updatedAt: at, optionId, field: { id: route.field } }], pageInfo: { hasNextPage: false } } } } })) as Execute;

test('returns the verified Block receipt for a commented stopped card', () => {
    const { store, job } = fixture();
    expect(draftLaneReceipt(store, job, false)).toEqual({ route, option: route.block, revision });
});

test('refuses a card in another phase', () => {
    const { store, job } = fixture('moved');
    expect(() => draftLaneReceipt(store, job, false)).toThrow('The stopped card or its original return changed');
});

test('refuses an absent or different verified receipt', () => {
    const missing = fixture('commented', null);
    expect(() => draftLaneReceipt(missing.store, missing.job, false)).toThrow('A verified original lane receipt is required');
    const other = fixture('commented', { item: route.item, option: route.source, revision });
    expect(() => draftLaneReceipt(other.store, other.job, false)).toThrow('A verified original lane receipt is required');
});

test('assertDraftLane passes on the receipt lane and refuses a changed option or revision', async () => {
    const { store, job } = fixture();
    await expect(assertDraftLane(store, job, board(route.block), false)).resolves.toBeUndefined();
    await expect(assertDraftLane(store, job, board(route.source), false)).rejects.toThrow('A person changed the stopped issue card');
    await expect(assertDraftLane(store, job, board(route.block, '2026-01-02T00:00:00Z'), false))
        .rejects.toThrow('A person changed the stopped issue card');
});
