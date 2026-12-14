import { afterEach, expect, test, vi } from 'vitest';
import { OPERATOR_LOGIN } from '../../../server/github/identity/office-authors';
import { changeDigest } from '../../../server/github/identity/write-boundary';
import { correctHours } from '../../../server/time/hours-correction';
import { hoursCorrectionId } from '../../../server/time/hours-history';
import { assessHours, proofStillCurrent, readHoursBoard, type HoursHold } from '../../../server/time/hours-proof';
import type { EffectIntent } from '../../../src/contracts/work';
import { hoursFixture } from './hours-fixture';

const cases: ReturnType<typeof hoursFixture>[] = [];
afterEach(() => cases.splice(0).forEach(x => x.store.close()));
function setup() {
    const x = hoursFixture(); cases.push(x); return x;
}

test('an assessment only reads, survives another ordinary read and binds the exact field observation and source measurements', async () => {
    const x = setup();
    const before = JSON.stringify(x.store.state);
    const assess = () => assessHours(x.store, x.entryId, x.execute);
    const proof = (await assess())!;
    expect(proof).toMatchObject({
        projectId: x.store.project.id, repository: x.store.project.repository, key: 'GH-123', entryId: x.entryId, publicationId: 'retry',
        boardId: 'BOARD', itemId: 'ITEM', fieldId: 'FIELD', fieldUpdatedAt: x.board.updatedAt, previousValue: 0.25,
        attemptedValue: 0.5, intendedValue: 0.5, seconds: 1800, baseline: 0, sourceIds: ['original'],
        fingerprint: expect.stringMatching(/^[a-f0-9]{64}$/),
    });
    expect(JSON.stringify(x.store.state)).toEqual(before);
    x.retry.readbackAt = '2026-12-01T15:50:00Z';
    expect(await assess()).toEqual(proof);
    expect(proofStillCurrent(x.store, JSON.parse(JSON.stringify(proof)))).toBe(true);
    expect(proofStillCurrent(x.store, { ...proof, intendedValue: 0.75 })).toBe(false);
    x.board.updatedAt = '2026-12-01T14:00:04Z';
    expect((await assess())!.fingerprint).not.toEqual(proof.fingerprint);
    x.store.state.workLog![0].elapsedMs++;
    expect(proofStillCurrent(x.store, proof)).toBe(false);
    x.board.value = 0.5;
    expect(await readHoursBoard(x.store, proof, x.execute)).toEqual({ value: 0.5, updatedAt: x.board.updatedAt });
    expect(await assess()).toBeNull();
});

test('new confirmed work during an asynchronous read invalidates that proposal and becomes part of a fresh one', async () => {
    const x = setup(), holds: HoursHold[] = [];
    expect(await assessHours(x.store, x.entryId, async (...args) => {
        x.addWork();
        return x.execute(...args);
    }, reason => holds.push(reason))).toBeNull();
    expect(holds).toEqual(['ledger-conflict']);
    expect(await assessHours(x.store, x.entryId, x.execute)).toMatchObject({ previousValue: 0.25, attemptedValue: 0.5, intendedValue: 0.75 });
});

test('the prior verified write may dispatch within the same second as the provider timestamp', async () => {
    const x = setup();
    x.previous.createdAt = '2026-12-01T14:00:00.700Z';
    x.board.updatedAt = '2026-12-01T14:00:00Z';
    expect(await assessHours(x.store, x.entryId, x.execute)).toMatchObject({ fieldUpdatedAt: x.board.updatedAt });
});

test('later misses require the exact provider revision of the preceding verified correction', async () => {
    const { store, previous, entryId, board, execute } = setup(), holds: HoursHold[] = [];
    const command = vi.fn(execute);
    const assess = () => assessHours(store, entryId, command, reason => holds.push(reason));
    const ordinaryProof = (await assess())!;
    const publicationId = 'earlier-retry', operation = 'github-hours-correction';
    const id = previous.id = hoursCorrectionId(store, publicationId);
    previous.previousValue = 0.125;
    const payload = {
        ...ordinaryProof, publicationId, covered: previous.covered, seconds: 900,
        previousValue: 0.125, attemptedValue: 0.25, intendedValue: 0.25, fieldUpdatedAt: '2026-12-01T13:00:03Z',
    };
    const effect: EffectIntent = {
        id, operation, target: previous.key, attemptId: publicationId,
        work: { projectId: previous.projectId, kind: 'reconciliation', id: `time:${previous.key}` },
        authorization: `approved-hours:${payload.fingerprint}`, payload,
        expectedState: { value: payload.previousValue, updatedAt: payload.fieldUpdatedAt },
        createdAt: previous.createdAt, dispatchedAt: previous.createdAt, verifiedAt: board.updatedAt,
        status: 'verified', receipt: { value: 0.25, updatedAt: '2026-12-01T14:00:03Z' }, error: '', elapsedMs: 3000,
    };
    effect.writer = {
        login: OPERATOR_LOGIN, principal: 'operator', operation: 'board-field', projectId: previous.projectId,
        repository: payload.repository, grant: { kind: 'operator' },
        binding: { adapter: operation, target: previous.key, board: payload.boardId, field: payload.fieldId, expectedDigest: changeDigest(effect) },
    };

    command.mockClear();
    expect(await assess()).toBeNull();
    expect(holds.splice(0)).toEqual(['ledger-conflict']);
    expect(command).not.toHaveBeenCalled();
    store.putEffect(effect);
    const proof = (await assess())!;
    expect(proof).toMatchObject({ previousValue: 0.25, fieldUpdatedAt: '2026-12-01T14:00:03Z' });

    board.updatedAt = '2026-12-01T14:00:04Z';
    expect(await assess()).toBeNull();
    expect(holds.splice(0)).toEqual(['field-changed']);
    expect((await correctHours(store, proof, () => true, command)).status).toBe('held');
    expect(command.mock.calls.every(([, , options]) => options?.readOnly)).toBe(true);
    expect(store.getEffect(hoursCorrectionId(store, proof.publicationId))).toBeUndefined();

    board.updatedAt = '2026-12-01T14:00:03Z';
    command.mockClear();
    store.putEffect({ ...effect, receipt: { value: 0.5, updatedAt: board.updatedAt } });
    expect(await assess()).toBeNull();
    expect(holds).toEqual(['ledger-conflict']);
    expect(command).not.toHaveBeenCalled();
});

type Data = ReturnType<ReturnType<typeof hoursFixture>['response']>;
test.each([
    ['another writer', data => { data.viewer.login = 'unknown'; }],
    ['changed permission', data => { data.user.projectV2.viewerCanUpdate = false; }],
    ['closed project', data => { data.user.projectV2.closed = true; }],
    ['different board', data => { data.user.projectV2.id = 'other'; }],
    ['moved card', data => { data.node.project.id = 'other'; }],
    ['archived card', data => { data.node.isArchived = true; }],
    ['different item', data => { data.node.id = 'other'; }],
    ['different issue', data => { data.node.content.number = 100; }],
    ['different repository', data => { data.node.content.repository.nameWithOwner = 'other/repo'; }],
    ['renamed field', data => { data.user.projectV2.fields.nodes[0].name = 'Est. Cost (USD)'; }],
    ['different field type', data => { data.user.projectV2.fields.nodes[0].dataType = 'TEXT'; }],
    ['duplicate field', data => { const rows = data.user.projectV2.fields.nodes; rows.push(rows[0]); }],
    ['incomplete fields', data => { data.user.projectV2.fields.pageInfo.hasNextPage = true; }],
    ['incomplete values', data => { data.node.fieldValues.pageInfo.hasNextPage = true; }],
    ['missing value', data => { data.node.fieldValues.nodes = []; }],
    ['duplicate value', data => { const rows = data.node.fieldValues.nodes; rows.push(rows[0]); }],
    ['changed value', data => { data.node.fieldValues.nodes[0].number = 0.26; }],
    ['missing timestamp', data => { data.node.fieldValues.nodes[0].updatedAt = ''; }],
    ['before verified write', data => { data.node.fieldValues.nodes[0].updatedAt = '2026-12-01T13:59:00Z'; }],
    ['outside verified write window', data => { data.node.fieldValues.nodes[0].updatedAt = '2026-12-01T14:03:00Z'; }],
    ['edited back after attempted write', data => { data.node.fieldValues.nodes[0].updatedAt = '2026-12-01T14:31:00Z'; }],
] as [string, (data: Data) => void][])('retains the hold for %s', async (_, change) => {
    const x = setup(), data = x.response(), holds: HoursHold[] = [];
    change(data);
    expect(await assessHours(x.store, x.entryId, async () => JSON.stringify({ data }), reason => holds.push(reason))).toBeNull();
    expect(holds).toHaveLength(1);
});

test('provider errors cannot produce a proposal even with a partial data object', async () => {
    const x = setup();
    await expect(assessHours(x.store, x.entryId, async () => JSON.stringify({ data: x.response(), errors: [{ message: 'denied' }] })))
        .rejects.toThrow('denied');
});
