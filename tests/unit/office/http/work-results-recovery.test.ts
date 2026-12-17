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

it.each(['blocked', 'interrupted'])('never promotes a pass from a %s retry across retention', async status => {
    const prior = { ...old, startedAt: iso(boundary - 3), endedAt: iso(boundary - 2) };
    for (const link of [{ checkpointId: prior.checkpointId }, { supersedes: [prior.id] }]) {
        const retry = { ...completed, ...link, status, startedAt: iso(boundary), steps: [passed] };
        const crossing = { ...retry, startedAt: expired };
        for (const reverse of [false, true]) {
            const read = (...runs: object[]) => project(reverse ? runs.reverse() : runs);
            const visible = await read(prior, retry);
            expect(visible.incidents[0].members).toMatchObject([
                { status, at: retry.endedAt }, { status: 'passed', at: passed.at },
            ]);
            const hidden = await read(prior, crossing);
            expect(hidden.incidents).toEqual([]);
            expect(hidden.coverage).toMatchObject({ incomplete: true, excluded: 2 });
            for (const state of ['working', 'completed']) {
                const valid = await read(prior, { ...retry, status: state, endedAt: state === 'working' ? '' : retry.endedAt });
                expect(valid.incidents[0].members[0]).toMatchObject({
                    status: 'repair', at: state === 'working' ? passed.at : retry.endedAt,
                });
            }
        }
    }
});

it('retains a stopped run’s dated pass and failure end for a later successful retry', async () => {
    const stopped = { ...old, endedAt: iso(-500), steps: [passed] };
    const later = { ...completed, startedAt: iso(-400), endedAt: iso(-100), supersedes: [stopped.id] };
    const data = await project([stopped, later]);
    expect(data.incidents[0].members).toMatchObject([
        { status: 'repair', at: later.endedAt }, { status: 'passed', at: passed.at },
    ]);
});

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
    expect(mixed.coverage).toMatchObject({ excluded: 2, incomplete: true, limited: false });
    // Without the contradictory step, both incidents tie at the original stop.
    const other = hash(1, 'demo', 'example/app', 'maintenance', 'checkpoint/independent');
    expect(mixed.incidents).toEqual([incidentId, other].sort().map(id => ({ ...data.incidents[0], incidentId: id })));
});

it.each([-2001, -2000, -1000])('requires an ordered retry interval for completion and every step (end %i)', async offset => {
    const retry = { ...completed, supersedes: [blocked.id], endedAt: iso(offset), steps: [{ result: passed.result }, passed] };
    const data = await project([blocked, retry]);
    const valid = offset >= -2000, dated = offset === -1000;
    expect(data.coverage).toMatchObject({ excluded: dated ? 0 : valid ? 1 : 3, incomplete: !dated });
    expect(data.incidents).toMatchObject([{ incidentId, members: [
        ...(dated ? [{ status: 'passed', at: passed.at, fallback: false }] : []),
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
    const crossing = { ...peer, startedAt: expired, steps: [{ at: expired, result: { outcome: 'blocked' } }, passed] };
    const single = await project([crossing]);
    expect(single.incidents).toEqual([]);
    expect(single.coverage.excluded).toBe(1);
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

it.each(['unknown', 'running', 'queued', 'working', 'reconciled'])('an ended %s retry cannot prove a recovery', async status => {
    const retry = { ...completed, supersedes: [old.id], status, steps: [passed] };
    const data = await project([old, retry]);
    expect(data.incidents.flatMap(i => i.members).some(m => m.status === 'repair')).toBe(false);
    expect(data.coverage.incomplete).toBe(true);
});
