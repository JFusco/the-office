import { afterEach, expect, test } from 'vitest';
import { bindGitHubIdentity } from '../../../server/github/identity/identity-runtime';
import { enqueueRequest, executeRequest } from '../../../server/scheduling/requests';
import { hoursApprovalCommand, runHoursApproval } from '../../../server/time/hours-approval';
import type { command } from '../../../server/workers/process';
import { hoursFixture } from './hours-fixture';

const stores: ReturnType<typeof hoursFixture>['store'][] = [];
afterEach(() => stores.splice(0).forEach(store => store.close()));

async function setup() {
    const x = hoursFixture(), { store, entryId, retry: { key } } = x;
    stores.push(store);
    bindGitHubIdentity(store, { config: () => undefined });
    const writes: number[] = [];
    const execute: typeof command = async (program, args, options) => {
        const { query, variables } = JSON.parse(options!.input!);
        if (!query.startsWith('mutation')) return x.execute(program, args, options);
        writes.push(variables.hours);
        x.board.value = variables.hours;
        x.board.updatedAt = store.clock.now().toISOString();
        return JSON.stringify({ data: { updateProjectV2ItemFieldValue: { projectV2Item: { id: variables.item } } } });
    };
    const send = (input: unknown) => hoursApprovalCommand(store, input, enqueueRequest, execute);
    const result = await send({ action: 'inspect-hours-correction', key, entryId });
    if (!('grant' in result)) throw Error('No inspection');
    const approval = { approved: true, ...result.grant };
    const body = { action: 'approve-hours-correction', key, approval };
    return { ...x, execute, writes, send, body };
}

test('operator approval queues one bound reconciliation and dispatches once through the scheduler', async () => {
    const { store, send, body, execute, writes, ledger } = await setup();
    const first = await send(body);
    expect(await send(body)).toEqual(first);
    expect(writes).toEqual([]);
    const requests = store.state.coordination!.requests!;
    expect(requests).toHaveLength(1);
    const [request] = requests;
    expect(request).toMatchObject({ action: 'reconcile-time', hoursApproval: body.approval, lane: 'operations' });
    await executeRequest(store, {} as never, { execute } as never, request);
    expect(request.status, request.detail).toBe('completed');
    expect(writes).toEqual([0.5]);
    expect(ledger.entries[0].status).toBe('posted');
    await expect(send(body)).rejects.toThrow();
    expect(writes).toEqual([0.5]);
});

test.each(['absent', 'denied', 'amount', 'fingerprint', 'publication', 'entry', 'project', 'key', 'board', 'growth'])(
    'approval refuses %s before admission', async mode => {
        const { store, send, body, board, writes, addWork } = await setup();
        const changes: Record<string, unknown> = { absent: { approved: undefined }, denied: { approved: false },
            amount: { intendedValue: 4 }, fingerprint: { fingerprint: '0'.repeat(64) }, publication: { publicationId: 'other' },
            entry: { entryId: 'other' }, project: { projectId: 'other' } };
        if (mode === 'key') body.key = 'other';
        if (mode === 'board') board.value++;
        if (mode === 'growth') addWork();
        Object.assign(body.approval, changes[mode]);
        await expect(send(body)).rejects.toThrow();
        expect(store.state.coordination?.requests ?? []).toHaveLength(0);
        expect(writes).toHaveLength(0);
    });

test.each(['head', 'missing', 'key', 'withdrawn', 'field', 'growth'])('approval rechecks %s at execution', async mode => {
    const { store, send, body, board, execute, writes, addWork } = await setup();
    await send(body);
    const request = store.state.coordination!.requests![0];
    request.status = 'working';
    if (mode === 'head') request.head = 'other';
    if (mode === 'missing') delete request.hoursApproval;
    if (mode === 'key') request.key = 'other';
    if (mode === 'withdrawn') store.state.coordination!.requests = [];
    if (mode === 'field') board.updatedAt = '2026-12-01T14:00:04Z';
    if (mode === 'growth') addWork();
    await expect(runHoursApproval(store, request, execute)).rejects.toThrow();
    expect(writes).toHaveLength(0);
});

test('a lost response leaves an uncertain correction under read-back only', async () => {
    const { store, send, body, execute, writes, ledger } = await setup();
    await send(body);
    const request = store.state.coordination!.requests![0];
    request.status = 'working';
    const lost: typeof command = async (...args) => {
        const response = await execute(...args);
        if (!args[2]?.readOnly) throw Error('lost response');
        return response;
    };
    await expect(runHoursApproval(store, request, lost)).rejects.toThrow('read-back');
    expect(ledger.entries[0].status).toBe('uncertain');
    await expect(send(body)).rejects.toThrow();
    await runHoursApproval(store, request, execute);
    expect(writes).toEqual([0.5]);
    expect(ledger.entries[0].status).toBe('posted');
});
