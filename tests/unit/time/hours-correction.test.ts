import { afterEach, expect, test } from 'vitest';
import { bindGitHubIdentity } from '../../../server/github/identity/identity-runtime';
import { admissionsSince } from '../../../server/store/admission-journal';
import type { Store } from '../../../server/store/store';
import { captureTime } from '../../../server/time/time-accounting';
import { correctHours, type HoursGrant } from '../../../server/time/hours-correction';
import { assessHours } from '../../../server/time/hours-proof';
import type { command } from '../../../server/workers/process';
import { hoursFixture } from './hours-fixture';

const stores: Store[] = [];
afterEach(() => stores.splice(0).forEach(store => store.close()));

async function setup(growth = false) {
    const fixture = hoursFixture(), { store, entryId, board } = fixture;
    stores.push(store);
    bindGitHubIdentity(store, { config: () => undefined });
    if (growth) fixture.addWork();
    const { projectId, publicationId, fingerprint } = (await assessHours(store, entryId, fixture.execute))!;
    const grant: HoursGrant = { projectId, entryId, publicationId, fingerprint };
    const writes: unknown[] = [];
    const execute: typeof command = async (program, args, options) => {
        const { query, variables } = JSON.parse(options!.input!);
        if (!query.startsWith('mutation')) return fixture.execute(program, args, options);
        writes.push({ query, variables, readOnly: options?.readOnly });
        board.value = variables.hours;
        board.updatedAt = store.clock.now().toISOString();
        return JSON.stringify({ data: { updateProjectV2ItemFieldValue: { projectV2Item: { id: variables.item } } } });
    };
    return { ...fixture, writes, grant, execute };
}

test.each([true, false])('one claimed absolute correction posts the measured revision and preserves the misses (growth %s)', async growth => {
    const { store, ledger, retry, entryId, grant, execute, writes } = await setup(growth);
    const hours = growth ? 0.75 : 0.5, revision = growth ? 4 : 3;
    const covered = [{ id: entryId, revision, seconds: hours * 3600 }];
    const result = await correctHours(store, grant, () => true, execute);
    expect(result.status, JSON.stringify(store.getEffect(result.effectId))).toBe('verified');
    expect(store.getEffect(result.effectId)).toMatchObject({
        status: 'verified', operation: 'github-hours-correction', writer: { principal: 'operator', operation: 'board-field' },
        receipt: { value: hours }, payload: { fingerprint: grant.fingerprint, covered },
    });
    expect(retry).toMatchObject({ status: 'not-landed', intendedValue: 0.5, readbackNote: expect.stringContaining('second hours write') });
    expect(ledger.publications?.map(row => row.status)).toEqual(['verified', 'not-landed', 'not-landed', 'verified']);
    expect(ledger.publications?.at(-1)).toMatchObject({ id: result.effectId, intendedValue: hours, covered });
    expect(ledger.baselines![retry.key].lastWritten).toBe(hours);
    captureTime(store);
    expect(ledger.entries[0]).toMatchObject({ ...covered[0], status: 'posted', sourceIds: growth ? ['original', 'later'] : ['original'] });
    expect(await correctHours(store, grant, () => false, execute)).toEqual(result);
    expect(writes).toEqual([{ query: expect.stringContaining('updateProjectV2ItemFieldValue'), readOnly: false,
        variables: { project: 'BOARD', item: 'ITEM', field: 'FIELD', hours } }]);
    expect(admissionsSince(store.db, 0).filter(row => row.kind === 'effect')).toHaveLength(1);
    expect(store.state.events.filter(event => event.kind === 'time-reconciled')).toHaveLength(1);
});

test('another publication, project, entry or proof cannot use the grant', async () => {
    const { store, grant, execute, writes } = await setup();
    for (const key of Object.keys(grant)) {
        expect((await correctHours(store, { ...grant, [key]: 'changed' }, () => true, execute)).status).toBe('held');
    }
    expect((await correctHours(store, grant, () => false, execute)).status).toBe('held');
    expect(writes).toHaveLength(0);
    expect(admissionsSince(store.db, 0)).toHaveLength(0);
});

test.each(['authority', 'drain', 'pause', 'ledger', 'measurement', 'field', 'permissions'])('rechecks %s before dispatch', async change => {
    const { store, board, ledger, grant, execute, writes, addWork } = await setup();
    let allowed = true, reads = 0;
    const race: typeof command = async (...args) => {
        if (++reads === 2) {
            if (change === 'field') board.updatedAt = '2026-12-01T14:00:05Z';
            if (change === 'permissions') board.canUpdate = false;
        }
        const response = await execute(...args);
        if (reads === 2) {
            if (change === 'authority') allowed = false;
            if (change === 'drain') store.state.draining = true;
            if (change === 'pause') store.state.paused = true;
            if (change === 'ledger') ledger.entries[0].revision = 4;
            if (change === 'measurement') addWork();
        }
        return response;
    };
    const result = await correctHours(store, grant, () => allowed, race);
    expect(result.status).toBe('held');
    expect(store.getEffect(result.effectId)).toMatchObject({ status: 'rejected', dispatchedAt: '' });
    expect(writes).toHaveLength(0);
    expect(ledger.entries[0].status).toBe('uncertain');
});

test('two concurrent commands share one durable dispatch', async () => {
    const { store, grant, execute, writes } = await setup();
    const run = () => correctHours(store, grant, () => true, execute);
    await Promise.all([run(), run()]);
    expect((await run()).status).toBe('verified');
    expect(writes).toHaveLength(1);
    expect(admissionsSince(store.db, 0)).toHaveLength(1);
});

async function laterDay(date = '2026-12-02') {
    const x = await setup();
    x.store.clock.now = () => new Date('2026-12-02T16:00:00Z');
    x.addWork('next', 900, date + 'T14:00:00Z');
    x.ledger.entries.push({ ...x.ledger.entries[0], id: x.retry.key + ':' + date, date, seconds: 900,
        status: 'pending', revision: 1, sourceIds: ['next'] });
    return { ...x, day: x.ledger.entries[1] };
}

test('a never-attempted pending day joins the exact approved absolute total only on verified read-back', async () => {
    const { store, grant, entryId, day, execute, writes, ledger, retry } = await laterDay();
    expect((await correctHours(store, grant, () => true, execute)).status).toBe('held');
    expect(writes).toHaveLength(0);
    const proof = (await assessHours(store, entryId, execute))!;
    expect(proof).toMatchObject({ seconds: 2700, intendedValue: 0.75, attemptedValue: 0.5 });
    expect(day.status).toBe('pending');
    const approved = { ...grant, fingerprint: proof.fingerprint };
    expect((await correctHours(store, approved, () => true, execute)).status).toBe('verified');
    expect(retry.covered).toHaveLength(1);
    expect(ledger.publications!.at(-1)?.covered).toEqual(proof.covered);
    captureTime(store);
    expect(ledger.entries.map(e => e.status)).toEqual(['posted', 'posted']);
    expect((await correctHours(store, approved, () => false, execute)).status).toBe('verified');
    expect(writes).toHaveLength(1);
});

test.each(['status', 'seconds', 'revision', 'sources', 'attempt', 'missing', 'earlier', 'url'] as const)('later days refuse %s drift', async change => {
    const { store, entryId, day, execute, ledger, addWork } = await laterDay(change === 'earlier' ? '2026-11-30' : undefined);
    if (change === 'status') day.status = 'posted';
    if (change === 'seconds') day.seconds--;
    if (change === 'revision') day.revision = 0;
    if (change === 'sources') day.sourceIds = ['other'];
    if (change === 'attempt') ledger.publications!.unshift({ ...ledger.publications![0], id: 'older', covered: [{ id: day.id, revision: 1, seconds: 900 }] });
    if (change === 'missing') addWork('overlap', 300, '2026-12-02T14:00:00Z');
    if (change === 'url') day.url = 'https://github.com/users/example/projects/3';
    expect(await assessHours(store, entryId, execute)).toBeNull();
});

test.each(['empty', 'blank', 'null', 'valid'] as const)('later days require identifiable older publication coverage (%s)', async coverage => {
    const { store, entryId, execute, ledger, previous } = await laterDay();
    const older = { ...previous, id: 'older', createdAt: '2026-12-01T13:59:00.000Z',
        covered: previous.covered.map(row => ({ ...row })) };
    if (coverage === 'empty') older.covered = [];
    if (coverage === 'blank') older.covered[0].id = '';
    if (coverage === 'null') older.covered = [null as unknown as typeof older.covered[number]];
    ledger.publications!.unshift(older);
    const proof = await assessHours(store, entryId, execute);
    if (coverage === 'valid') expect(proof).toMatchObject({ seconds: 2700, intendedValue: 0.75 });
    else expect(proof).toBeNull();
});
