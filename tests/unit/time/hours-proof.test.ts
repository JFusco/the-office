import { afterEach, expect, test } from 'vitest';
import { OPERATOR_LOGIN } from '../../../server/github/identity/office-authors';
import { changeDigest } from '../../../server/github/identity/write-boundary';
import { hoursCorrectionId, hoursHistory } from '../../../server/time/hours-history';
import { proofStillCurrent, readHoursBoard } from '../../../server/time/hours-proof';
import type { EffectIntent } from '../../../src/contracts/work';
import { hoursFixture, savedProof } from './hours-fixture';

const cases: ReturnType<typeof hoursFixture>[] = [];
afterEach(() => cases.splice(0).forEach(x => x.store.close()));
function setup() {
    const x = hoursFixture(); cases.push(x); return x;
}

test('a saved proof survives another ordinary read and binds the exact field observation and source measurements', async () => {
    const x = setup();
    const before = JSON.stringify(x.store.state);
    const proof = savedProof(x);
    expect(proof).toMatchObject({
        projectId: x.store.project.id, repository: x.store.project.repository, key: 'GH-123', entryId: x.entryId, publicationId: 'retry',
        boardId: 'BOARD', itemId: 'ITEM', fieldId: 'FIELD', fieldUpdatedAt: x.board.updatedAt, previousValue: 0.25,
        attemptedValue: 0.5, intendedValue: 0.5, seconds: 1800, baseline: 0, sourceIds: ['original'],
        fingerprint: expect.stringMatching(/^[a-f0-9]{64}$/),
    });
    expect(JSON.stringify(x.store.state)).toEqual(before);
    x.retry.readbackAt = '2026-12-01T15:50:00Z';
    expect(savedProof(x)).toEqual(proof);
    expect(proofStillCurrent(x.store, JSON.parse(JSON.stringify(proof)))).toBe(true);
    expect(proofStillCurrent(x.store, { ...proof, intendedValue: 0.75 })).toBe(false);
    x.board.updatedAt = '2026-12-01T14:00:04Z';
    expect(savedProof(x).fingerprint).not.toEqual(proof.fingerprint);
    x.store.state.workLog![0].elapsedMs++;
    expect(proofStillCurrent(x.store, proof)).toBe(false);
    x.board.value = 0.5;
    expect(await readHoursBoard(x.store, proof, x.execute)).toEqual({ value: 0.5, updatedAt: x.board.updatedAt });
});

test('the prior verified write may dispatch within the same second as the provider timestamp', () => {
    const x = setup();
    x.previous.createdAt = '2026-12-01T14:00:00.700Z';
    x.board.updatedAt = '2026-12-01T14:00:00Z';
    expect(proofStillCurrent(x.store, savedProof(x))).toBe(true);
});

test('later misses require the exact provider revision of the preceding verified correction', () => {
    const x = setup(), { store, previous, entryId, board } = x;
    const ordinaryProof = savedProof(x);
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

    expect(hoursHistory(store, entryId)).toBeNull();
    store.putEffect(effect);
    expect(proofStillCurrent(store, savedProof(x))).toBe(true);
    board.updatedAt = '2026-12-01T14:00:04Z';
    expect(proofStillCurrent(store, savedProof(x))).toBe(false);
    board.updatedAt = '2026-12-01T14:00:03Z';
    store.putEffect({ ...effect, receipt: { value: 0.5, updatedAt: board.updatedAt } });
    expect(hoursHistory(store, entryId)).toBeNull();
});

test.each(['2026-12-01T13:59:00Z', '2026-12-01T14:03:00Z', '2026-12-01T14:31:00Z'])(
    'a prior timestamp outside the verified write window cannot settle a correction (%s)', stamp => {
        const x = setup();
        x.board.updatedAt = stamp;
        expect(proofStillCurrent(x.store, savedProof(x))).toBe(false);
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
    ['missing timestamp', data => { data.node.fieldValues.nodes[0].updatedAt = ''; }],
] as [string, (data: Data) => void][])('retains the hold for %s', async (_, change) => {
    const x = setup(), data = x.response();
    change(data);
    expect(await readHoursBoard(x.store, savedProof(x), async () => JSON.stringify({ data }))).toBeNull();
});

test('provider errors prevent a read-back even with a partial data object', async () => {
    const x = setup();
    await expect(readHoursBoard(x.store, savedProof(x), async () => JSON.stringify({ data: x.response(), errors: [{ message: 'denied' }] })))
        .rejects.toThrow('denied');
});
