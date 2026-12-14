import { expect, it } from 'vitest';
import { hash } from '../../../../server/office/work-results/contract';
import { at as now, projectHistory } from './work-results-fixture';

const iso = (offset: number) => new Date(now + offset).toISOString();
const boundary = -90 * 86400000;
const expired = iso(boundary - 1);
const blocked = { id: 'original', checkpointId: 'c1', startedAt: iso(-4000), endedAt: iso(-3000), status: 'blocked', steps: [] };
const old = { ...blocked, startedAt: expired, endedAt: expired };
const completed = { id: 'retry', checkpointId: 'c2', startedAt: iso(-2000), endedAt: iso(-500), status: 'completed', steps: [] };
const passed = { at: iso(-1000), result: { outcome: 'passed' } };
const incidentId = hash(1, 'demo', 'example/app', 'maintenance', 'checkpoint/c1');

const project = (runs: object[]) => projectHistory({ runs });

it.each([iso(1), '', undefined, 'malformed', iso(-2001)])('counts a linked completion with unusable end %s once', async endedAt => {
    const retry = { ...completed, endedAt, supersedes: [blocked.id] };
    const data = await project([blocked, retry]);
    expect(data.coverage).toMatchObject({ excluded: 1, incomplete: true, limited: false });
    expect(data.incidents).toHaveLength(1);
    expect(data.incidents[0].incidentId).toBe(incidentId);
    expect(data.incidents[0].members).toEqual([
        { source: 'maintenance', status: 'blocked', at: blocked.endedAt, findings: [], fallback: true },
    ]);

    const independent = { ...blocked, checkpointId: 'independent', id: 'independent' };
    const routine = { ...completed, id: 'routine', checkpointId: 'other', endedAt };
    const mixed = await project([{ ...retry, steps: [passed] }, independent, routine, blocked]);
    expect(mixed.coverage).toMatchObject({ excluded: 1, incomplete: true, limited: false });
    expect(mixed.incidents.map(row => row.incidentId)).toEqual([
        incidentId, hash(1, 'demo', 'example/app', 'maintenance', 'checkpoint/independent'),
    ]);
    expect(mixed.incidents[0].members).toEqual([
        { source: 'maintenance', status: 'passed', at: passed.at, findings: [], fallback: false },
        ...data.incidents[0].members,
    ]);
});

it.each([-2001, -2000])('requires an ordered retry interval for completion and undated steps (end %i)', async offset => {
    const retry = { ...completed, supersedes: [blocked.id], endedAt: iso(offset), steps: [{ result: passed.result }, passed] };
    const data = await project([blocked, retry]);
    const valid = offset === -2000;
    expect(data.coverage).toMatchObject({ excluded: valid ? 0 : 2, incomplete: !valid });
    expect(data.incidents).toMatchObject([{ incidentId, members: [
        { status: 'passed', at: passed.at, fallback: false },
        ...Array(valid ? 2 : 0).fill({ status: 'passed', at: retry.endedAt, fallback: true }),
        { status: 'blocked', at: blocked.endedAt, fallback: true },
    ] }]);
});

it.each([
    { endedAt: expired, valid: true }, { endedAt: iso(boundary), valid: true }, { endedAt: iso(boundary + 1), valid: true },
    { endedAt: 'malformed', valid: false }, { endedAt: iso(1), valid: false }, { endedAt: iso(boundary - 1001), valid: false },
])('resolves a failure starting before retention and ending at $endedAt in either order', async ({ endedAt, valid }) => {
    const ancestor = { ...blocked, startedAt: iso(boundary - 1000), endedAt };
    const retry = { ...completed, supersedes: [ancestor.id] };
    for (const runs of [[ancestor, retry], [retry, ancestor]]) {
        const data = await project(runs);
        expect(data.coverage).toMatchObject({ excluded: 1, incomplete: true, limited: false });
        expect(data.incidents).toEqual(valid ? [{
            source: 'maintenance', incidentId, at: retry.endedAt, checks: [],
            members: [{ source: 'maintenance', at: retry.endedAt, status: 'repair', fallback: true, findings: [] }],
        }] : []);
    }
});

it('keeps a checkpoint retry under its original root after both failures expire in either storage order', async () => {
    const replacement = { ...old, id: 'replacement', checkpointId: 'c2', supersedes: [old.id] };
    const routine = { ...completed, id: 'routine', checkpointId: 'other' };
    const runs = [old, replacement, completed, routine];
    for (const history of [runs, [...runs].reverse()]) {
        const data = await project(history);
        expect(data.coverage).toMatchObject({ excluded: 2, incomplete: true, limited: false });
        expect(data.incidents).toEqual([{
            source: 'maintenance', incidentId, at: completed.endedAt, checks: [],
            members: [{ source: 'maintenance', at: completed.endedAt, status: 'repair', fallback: true, findings: [] }],
        }]);
    }
});

it('distinguishes an expired failure on a shared checkpoint from a run’s own expired step', async () => {
    const peer = { ...completed, checkpointId: old.checkpointId };
    const retry = await project([old, peer]);
    expect(retry.incidents).toMatchObject([{ incidentId, members: [{ status: 'repair', at: peer.endedAt }] }]);
    expect(retry.coverage.excluded).toBe(1);
    const own = await project([{ ...peer, steps: [{ at: expired, result: { outcome: 'blocked' } }] }]);
    expect(own.incidents).toEqual([]);
    expect(own.coverage.excluded).toBe(1);
});

it('keeps only a dated step as recovery evidence when the superseding attempt is still working', async () => {
    const working = { ...completed, status: 'working', endedAt: '', steps: [passed] };
    const data = await project([old, { ...working, supersedes: [old.id] }]);
    expect(data.coverage).toMatchObject({ excluded: 1, incomplete: true, limited: false });
    expect(data.incidents).toEqual([{
        source: 'maintenance', incidentId, at: passed.at, checks: [],
        members: [{ source: 'maintenance', at: passed.at, status: 'repair', fallback: false, findings: [] }],
    }]);
    for (const supersedes of [[], ['unknown']]) {
        const control = await project([old, { ...working, supersedes }]);
        expect(control.incidents).toEqual([]);
        expect(control.coverage.excluded).toBe(1 + supersedes.length);
    }
});
