import { expect, it } from 'vitest';
import { at, projectHistory } from './work-results-fixture';

const when = (offset: number) => new Date(at + offset).toISOString();
const original = { id: 'a', checkpointId: 'one', status: 'blocked', startedAt: when(-9000), endedAt: when(-8000), steps: [] };
const separate = { ...original, id: 'b', checkpointId: 'two', startedAt: when(-7000), endedAt: when(-6000) };
const retry = { ...separate, id: 'c', startedAt: when(-4000), endedAt: when(-3000), status: 'completed', supersedes: ['a', 'b'] };
const read = (...runs: object[]) => projectHistory({ runs });

it.each(['blocked', 'interrupted'])('keeps the visible incident intact after a retry crosses a separately hidden %s checkpoint', async status => {
    const other = { ...separate, status };
    const visible = await read(original);
    const first = await read(original, other);
    expect(first.incidents).toHaveLength(2);
    const hidden = first.incidents.find(i => i.incidentId !== visible.incidents[0].incidentId)!.incidentId;
    const last = { ...retry, id: 'd', checkpointId: 'three', supersedes: ['c'], startedAt: when(-2000), endedAt: when(-1000) };
    for (const runs of [[original, other, retry, last], [last, retry, other, original]]) {
        const result = await read(...runs);
        expect(result.incidents.filter(i => i.incidentId !== hidden)).toEqual(visible.incidents);
        expect(result.coverage.incomplete).toBe(true);
    }
});

it('keeps the original incident intact when a cross-checkpoint retry predates a failure it supersedes', async () => {
    const backdated = { ...retry, startedAt: when(-7500) };
    const last = { ...retry, id: 'd', checkpointId: 'three', supersedes: ['c'], startedAt: when(-2000), endedAt: when(-1000) };
    const visible = await read(original);
    for (const runs of [[original, separate, backdated, last], [last, backdated, separate, original]]) {
        const result = await read(...runs);
        expect(result.incidents).toEqual(visible.incidents);
        expect(result.coverage.incomplete).toBe(true);
    }
});

it('does not move an in-progress failure under a different incident when the link has no usable time', async () => {
    const active = { ...separate, status: 'working', endedAt: '', steps: [{ at: when(-6000), result: { outcome: 'blocked' } }] };
    const result = await read(original, active, { ...retry, startedAt: 'unknown' });
    expect(result.incidents).toEqual((await read(original)).incidents);
    expect(result.coverage.incomplete).toBe(true);
});

it.each([
    { endedAt: when(-6000), startedAt: when(-4000) },
    { endedAt: when(-7000), startedAt: when(-7000) },
])('keeps a legitimate retry attached when the next attempt starts at $startedAt', async ({ endedAt, startedAt }) => {
    const linked = { ...separate, status: 'interrupted', endedAt, supersedes: ['a'] };
    const later = { ...retry, status: 'blocked', startedAt, supersedes: ['b'] };
    const first = await read(original);
    for (const runs of [[original, linked, later], [later, linked, original]]) {
        const result = await read(...runs);
        expect(result.incidents).toHaveLength(1);
        expect(result.incidents[0].incidentId).toBe(first.incidents[0].incidentId);
        expect(result.incidents[0].members.map(member => member.status)).toEqual(['blocked', 'interrupted', 'blocked']);
        expect(result.coverage.incomplete).toBe(false);
    }
});

it('keeps an independent failure ambiguous when an unrelated link starts at the same time', async () => {
    const tied = { ...retry, startedAt: separate.startedAt, supersedes: ['a'] };
    const visible = await read(original);
    for (const runs of [[original, separate, tied], [tied, separate, original]]) {
        const result = await read(...runs);
        expect(result.incidents).toEqual(visible.incidents);
        expect(result.coverage.incomplete).toBe(true);
    }
});
